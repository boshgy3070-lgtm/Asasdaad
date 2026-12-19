import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import {
  ClassSection,
  GameGroupRecord,
  StageAnswerRecord,
  StageId,
  StageSummary,
} from '../types/game';

const GROUPS_COL = 'game_groups';

function sanitizeIdPart(raw: string): string {
  const clean = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 16);
  return clean || 'grp';
}

export function generateGroupId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36);
  return `grp_${ts}_${rand}`;
}

export async function createOrLoadGroup(
  groupName: string,
  className: ClassSection,
  existingGroupId?: string
): Promise<GameGroupRecord> {
  const safeName = groupName.trim().slice(0, 60);
  if (safeName.length < 2) {
    throw new Error('يرجى كتابة اسم المجموعة (حرفين على الأقل).');
  }

  // Try resuming an existing group ID if provided
  if (existingGroupId && /^[a-zA-Z0-9_\-]+$/.test(existingGroupId)) {
    const existingRef = doc(db, GROUPS_COL, existingGroupId);
    try {
      const snap = await getDoc(existingRef);
      if (snap.exists()) {
        const data = snap.data() as Omit<GameGroupRecord, 'id'>;
        if (data.className === className) {
          if (data.groupName !== safeName) {
            await updateDoc(existingRef, {
              groupName: safeName,
              updatedAt: serverTimestamp(),
              lastActivityAtMs: Date.now(),
            });
          }
          return { ...data, id: snap.id, groupName: safeName };
        }
      }
    } catch {
      // Fall through to create a fresh doc
    }
  }

  const groupId = `${sanitizeIdPart('g')}_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
  const groupRef = doc(db, GROUPS_COL, groupId);
  const nowMs = Date.now();
  const payload = {
    groupName: safeName,
    className,
    totalScore: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    completedStages: [] as StageId[],
    stageSummaries: {} as Record<string, StageSummary>,
    currentStage: 1,
    ownerUid: auth.currentUser?.uid ?? '',
    lastActivityAtMs: nowMs,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(groupRef, payload);
    return {
      id: groupId,
      groupName: safeName,
      className,
      totalScore: 0,
      totalCorrect: 0,
      totalAnswered: 0,
      completedStages: [],
      stageSummaries: {},
      currentStage: 1,
      ownerUid: payload.ownerUid,
      lastActivityAtMs: nowMs,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${GROUPS_COL}/${groupId}`);
  }
}

export async function getGroupRecord(groupId: string): Promise<GameGroupRecord | null> {
  const path = `${GROUPS_COL}/${groupId}`;
  try {
    const snap = await getDoc(doc(db, GROUPS_COL, groupId));
    if (!snap.exists()) return null;
    return { ...(snap.data() as Omit<GameGroupRecord, 'id'>), id: snap.id };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveStageSubmission(params: {
  group: GameGroupRecord;
  stageId: StageId;
  stageNumber: number;
  score: number;
  correctCount: number;
  totalCount: number;
  answersMap: Record<string, string>;
  correctMap: Record<string, boolean>;
}): Promise<GameGroupRecord> {
  const {
    group,
    stageId,
    stageNumber,
    score,
    correctCount,
    totalCount,
    answersMap,
    correctMap,
  } = params;

  const groupPath = `${GROUPS_COL}/${group.id}`;
  const answerPath = `${groupPath}/stage_answers/${stageId}`;
  const nowMs = Date.now();

  const safeScore = Math.max(0, Math.min(300, Math.round(score)));
  const safeTotal = Math.max(1, Math.min(30, totalCount));
  const safeCorrect = Math.max(0, Math.min(safeTotal, correctCount));

  // Clamp maps to <= 30 entries with compact strings
  const cleanAnswers: Record<string, string> = {};
  const cleanCorrect: Record<string, boolean> = {};
  Object.entries(answersMap)
    .slice(0, 30)
    .forEach(([k, v]) => {
      cleanAnswers[k.slice(0, 40)] = String(v).slice(0, 60);
    });
  Object.entries(correctMap)
    .slice(0, 30)
    .forEach(([k, v]) => {
      cleanCorrect[k.slice(0, 40)] = Boolean(v);
    });

  // Compute updated summaries from latest group state
  const updatedSummaries: Record<string, StageSummary> = {
    ...(group.stageSummaries || {}),
    [stageId]: {
      score: safeScore,
      correct: safeCorrect,
      total: safeTotal,
      completedAtMs: nowMs,
    },
  };

  const completedSet = new Set<StageId>(group.completedStages || []);
  completedSet.add(stageId);
  const completedStages = Array.from(completedSet).slice(0, 8);

  let totalScore = 0;
  let totalCorrect = 0;
  let totalAnswered = 0;
  Object.values(updatedSummaries).forEach((s) => {
    totalScore += Math.max(0, Math.min(300, s.score || 0));
    totalCorrect += Math.max(0, Math.min(30, s.correct || 0));
    totalAnswered += Math.max(0, Math.min(30, s.total || 0));
  });
  totalScore = Math.min(2000, totalScore);
  totalCorrect = Math.min(120, totalCorrect);
  totalAnswered = Math.min(120, Math.max(totalCorrect, totalAnswered));

  const nextStage = Math.min(8, Math.max(group.currentStage || 1, stageNumber + 1));

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, GROUPS_COL, group.id, 'stage_answers', stageId), {
      groupId: group.id,
      stageId,
      stageNumber,
      className: group.className,
      score: safeScore,
      correctCount: safeCorrect,
      totalCount: safeTotal,
      answersMap: cleanAnswers,
      correctMap: cleanCorrect,
      updatedAt: serverTimestamp(),
    });

    batch.update(doc(db, GROUPS_COL, group.id), {
      totalScore,
      totalCorrect,
      totalAnswered,
      completedStages,
      stageSummaries: updatedSummaries,
      currentStage: nextStage,
      lastActivityAtMs: nowMs,
      updatedAt: serverTimestamp(),
    });

    await batch.commit();

    return {
      ...group,
      totalScore,
      totalCorrect,
      totalAnswered,
      completedStages,
      stageSummaries: updatedSummaries,
      currentStage: nextStage,
      lastActivityAtMs: nowMs,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, answerPath);
  }
}

export function subscribeToGroups(
  classFilter: ClassSection | 'all',
  onUpdate: (groups: GameGroupRecord[]) => void,
  onError: (err: unknown) => void
): () => void {
  const q =
    classFilter === 'all'
      ? query(
          collection(db, GROUPS_COL),
          where('className', 'in', ['2م / أ', '2م / ب', '2م / ج']),
          limit(100)
        )
      : query(
          collection(db, GROUPS_COL),
          where('className', '==', classFilter),
          limit(100)
        );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: GameGroupRecord[] = snapshot.docs.map((d) => ({
        ...(d.data() as Omit<GameGroupRecord, 'id'>),
        id: d.id,
      }));
      // Sort leaderboard: highest totalScore -> most completedStages -> highest totalCorrect -> earliest activity
      list.sort((a, b) => {
        if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
        const bc = b.completedStages?.length || 0;
        const ac = a.completedStages?.length || 0;
        if (bc !== ac) return bc - ac;
        if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
        return (a.lastActivityAtMs || 0) - (b.lastActivityAtMs || 0);
      });
      onUpdate(list);
    },
    (error) => {
      console.error('Snapshot error:', error);
      onError(error);
    }
  );
}

export async function fetchGroupStageAnswers(groupId: string): Promise<StageAnswerRecord[]> {
  const path = `${GROUPS_COL}/${groupId}/stage_answers`;
  try {
    const q = query(
      collection(db, GROUPS_COL, groupId, 'stage_answers'),
      where('groupId', '==', groupId),
      limit(10)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as StageAnswerRecord)
      .sort((a, b) => a.stageNumber - b.stageNumber);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteGroupAndAnswers(groupId: string): Promise<void> {
  const path = `${GROUPS_COL}/${groupId}`;
  try {
    const answersQ = query(
      collection(db, GROUPS_COL, groupId, 'stage_answers'),
      where('groupId', '==', groupId),
      limit(10)
    );
    const snap = await getDocs(answersQ);
    const batch = writeBatch(db);
    snap.docs.forEach((d) => batch.delete(d.ref));
    batch.delete(doc(db, GROUPS_COL, groupId));
    await batch.commit();
  } catch (error) {
    // Fallback single delete if subcollection empty
    try {
      await deleteDoc(doc(db, GROUPS_COL, groupId));
    } catch {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }
}

export function normalizeGroupName(name: string): string {
  return name
    .trim()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // remove Arabic diacritics & tatweel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export interface DuplicateCluster {
  key: string;
  groupName: string;
  className: ClassSection;
  keep: GameGroupRecord;
  duplicates: GameGroupRecord[];
}

export function findDuplicateGroups(groups: GameGroupRecord[]): {
  duplicateIds: Set<string>;
  clusters: DuplicateCluster[];
} {
  const buckets = new Map<string, GameGroupRecord[]>();
  groups.forEach((g) => {
    const key = `${g.className}|${normalizeGroupName(g.groupName)}`;
    const list = buckets.get(key) || [];
    list.push(g);
    buckets.set(key, list);
  });

  const duplicateIds = new Set<string>();
  const clusters: DuplicateCluster[] = [];

  buckets.forEach((list, key) => {
    if (list.length < 2) return;
    // Sort to pick best record to keep: highest score -> most completed stages -> highest correct -> latest activity
    const sorted = [...list].sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      const bc = b.completedStages?.length || 0;
      const ac = a.completedStages?.length || 0;
      if (bc !== ac) return bc - ac;
      if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
      return (b.lastActivityAtMs || 0) - (a.lastActivityAtMs || 0);
    });

    const keep = sorted[0];
    const duplicates = sorted.slice(1);
    duplicates.forEach((d) => duplicateIds.add(d.id));
    clusters.push({
      key,
      groupName: keep.groupName,
      className: keep.className,
      keep,
      duplicates,
    });
  });

  return { duplicateIds, clusters };
}

export async function findExistingGroupByName(
  groupName: string,
  className: ClassSection
): Promise<GameGroupRecord | null> {
  const target = normalizeGroupName(groupName);
  if (!target) return null;
  try {
    const q = query(
      collection(db, GROUPS_COL),
      where('className', '==', className),
      limit(100)
    );
    const snap = await getDocs(q);
    const matches = snap.docs
      .map((d) => ({ ...(d.data() as Omit<GameGroupRecord, 'id'>), id: d.id }))
      .filter((g) => normalizeGroupName(g.groupName) === target);

    if (matches.length === 0) return null;
    matches.sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      return (b.completedStages?.length || 0) - (a.completedStages?.length || 0);
    });
    return matches[0];
  } catch {
    return null;
  }
}

export async function deleteMultipleGroups(groupIds: string[]): Promise<number> {
  let deleted = 0;
  for (const id of groupIds) {
    await deleteGroupAndAnswers(id);
    deleted++;
  }
  return deleted;
}

export function exportGroupsToCsv(groups: GameGroupRecord[], classLabel: string): void {
  const headers = [
    'الترتيب',
    'اسم المجموعة',
    'الفصل',
    'النقاط الكلية',
    'المراحل المكتملة',
    'الإجابات الصحيحة',
    'إجمالي الأسئلة المجاب عنها',
    'نسبة الدقة %',
    ...Array.from({ length: 8 }, (_, i) => `المرحلة ${i + 1}`),
  ];

  const rows = groups.map((g, idx) => {
    const accuracy =
      g.totalAnswered > 0 ? Math.round((g.totalCorrect / g.totalAnswered) * 100) : 0;
    const stageCols = Array.from({ length: 8 }, (_, i) => {
      const s = g.stageSummaries?.[`stage-${i + 1}`];
      return s ? `${s.score} (${s.correct}/${s.total})` : 'لم تبدأ';
    });
    return [
      idx + 1,
      `"${(g.groupName || '').replace(/"/g, '""')}"`,
      `"${g.className}"`,
      g.totalScore,
      `${g.completedStages?.length || 0}/8`,
      g.totalCorrect,
      g.totalAnswered,
      `${accuracy}%`,
      ...stageCols,
    ].join(',');
  });

  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `نتائج_المهارات_الرقمية_${classLabel.replace(/[\/\s]/g, '_')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
