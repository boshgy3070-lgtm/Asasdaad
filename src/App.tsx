/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { StageMapView } from './components/StageMapView';
import { StagePlayerView } from './components/StagePlayerView';
import { LeaderboardView } from './components/LeaderboardView';
import { TeacherDashboardView } from './components/TeacherDashboardView';
import { PdfViewerModal } from './components/PdfViewerModal';
import {
  ActiveGroupSession,
  ActiveTeacherSession,
  AppRoute,
  ClassSection,
  GameGroupRecord,
  StageAnswerRecord,
  StageId,
} from './types/game';
import { STAGE_MAP } from './data/stages';
import { testFirestoreConnection } from './lib/firebase';
import {
  createOrLoadGroup,
  fetchGroupStageAnswers,
  getGroupRecord,
  saveStageSubmission,
} from './lib/gameService';

const GROUP_STORAGE_KEY = 'ds_game_active_group_v1';
const TEACHER_STORAGE_KEY = 'ds_game_teacher_session_v1';

function readStored<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [activeGroupSession, setActiveGroupSession] = useState<ActiveGroupSession | null>(
    () => readStored<ActiveGroupSession>(GROUP_STORAGE_KEY)
  );
  const [groupRecord, setGroupRecord] = useState<GameGroupRecord | null>(null);
  const [groupAnswersByStage, setGroupAnswersByStage] = useState<
    Record<string, StageAnswerRecord>
  >({});
  const [activeStageId, setActiveStageId] = useState<StageId>('stage-1');

  const [teacherSession, setTeacherSession] = useState<ActiveTeacherSession | null>(
    () => readStored<ActiveTeacherSession>(TEACHER_STORAGE_KEY)
  );
  const [pdfOpen, setPdfOpen] = useState(false);
  const [pdfPageLabel, setPdfPageLabel] = useState<string | undefined>(undefined);

  // Startup connection validation
  useEffect(() => {
    testFirestoreConnection();
  }, []);

  // Load saved group record on mount or session change
  useEffect(() => {
    if (!activeGroupSession?.id) {
      setGroupRecord(null);
      setGroupAnswersByStage({});
      return;
    }
    let cancelled = false;
    getGroupRecord(activeGroupSession.id)
      .then((rec) => {
        if (cancelled) return;
        if (rec) {
          setGroupRecord(rec);
          fetchGroupStageAnswers(rec.id)
            .then((list) => {
              if (cancelled) return;
              const map: Record<string, StageAnswerRecord> = {};
              list.forEach((a) => {
                map[a.stageId] = a;
              });
              setGroupAnswersByStage(map);
            })
            .catch(() => {});
        } else {
          // Saved ID was deleted from Firestore
          localStorage.removeItem(GROUP_STORAGE_KEY);
          setActiveGroupSession(null);
          setGroupRecord(null);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [activeGroupSession?.id]);

  const handleRegisterGroup = async (
    groupName: string,
    className: ClassSection,
    existingGroupId?: string
  ) => {
    const resumeId =
      existingGroupId ||
      (activeGroupSession && activeGroupSession.className === className
        ? activeGroupSession.id
        : undefined);
    const record = await createOrLoadGroup(groupName, className, resumeId);
    const sessionObj: ActiveGroupSession = {
      id: record.id,
      groupName: record.groupName,
      className: record.className,
    };
    localStorage.setItem(GROUP_STORAGE_KEY, JSON.stringify(sessionObj));
    setActiveGroupSession(sessionObj);
    setGroupRecord(record);
    setRoute('map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchGroup = () => {
    localStorage.removeItem(GROUP_STORAGE_KEY);
    setActiveGroupSession(null);
    setGroupRecord(null);
    setGroupAnswersByStage({});
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStage = (stageId: StageId) => {
    setActiveStageId(stageId);
    setRoute('stage');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitStage = async (payload: {
    stageId: StageId;
    stageNumber: number;
    score: number;
    correctCount: number;
    totalCount: number;
    answersMap: Record<string, string>;
    correctMap: Record<string, boolean>;
  }) => {
    if (!groupRecord) return;
    const updatedGroup = await saveStageSubmission({
      group: groupRecord,
      ...payload,
    });
    setGroupRecord(updatedGroup);
    setGroupAnswersByStage((prev) => ({
      ...prev,
      [payload.stageId]: {
        groupId: updatedGroup.id,
        stageId: payload.stageId,
        stageNumber: payload.stageNumber,
        className: updatedGroup.className,
        score: payload.score,
        correctCount: payload.correctCount,
        totalCount: payload.totalCount,
        answersMap: payload.answersMap,
        correctMap: payload.correctMap,
      },
    }));
  };

  const handleSaveTeacherSession = (session: ActiveTeacherSession) => {
    localStorage.setItem(TEACHER_STORAGE_KEY, JSON.stringify(session));
    setTeacherSession(session);
  };

  const handleClearTeacherSession = () => {
    localStorage.removeItem(TEACHER_STORAGE_KEY);
    setTeacherSession(null);
  };

  const handleOpenPdf = (label?: string) => {
    setPdfPageLabel(label);
    setPdfOpen(true);
  };

  const handleNavigate = (target: AppRoute) => {
    if (target === 'map' && !groupRecord && !activeGroupSession) {
      setRoute('home');
    } else {
      setRoute(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeStage = STAGE_MAP[activeStageId] || STAGE_MAP['stage-1'];

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F172A]">
        <Header
          route={route}
          activeGroup={activeGroupSession}
          onNavigate={handleNavigate}
          onStartOrSwitch={() => {
            if (groupRecord) {
              setRoute('map');
            } else {
              setRoute('home');
              setTimeout(() => document.getElementById('group-name-input')?.focus(), 80);
            }
          }}
        />

        <main className="flex-1">
          {route === 'home' && (
            <HomeView
              activeGroup={activeGroupSession}
              onRegisterGroup={handleRegisterGroup}
              onContinueGroup={() => setRoute('map')}
              onNavigate={handleNavigate}
              onOpenPdf={() => handleOpenPdf('ص 186 – 193')}
            />
          )}

          {route === 'map' && groupRecord && (
            <StageMapView
              group={groupRecord}
              onSelectStage={handleSelectStage}
              onOpenLeaderboard={() => handleNavigate('leaderboard')}
              onSwitchGroup={handleSwitchGroup}
              onOpenPdf={() => handleOpenPdf('ص 186 – 193')}
            />
          )}

          {route === 'map' && !groupRecord && (
            <HomeView
              activeGroup={activeGroupSession}
              onRegisterGroup={handleRegisterGroup}
              onContinueGroup={() => setRoute('map')}
              onNavigate={handleNavigate}
              onOpenPdf={() => handleOpenPdf('ص 186 – 193')}
            />
          )}

          {route === 'stage' && groupRecord && (
            <StagePlayerView
              stage={activeStage}
              group={groupRecord}
              existingAnswer={groupAnswersByStage[activeStage.id] || null}
              onSubmitStage={handleSubmitStage}
              onBackToMap={() => handleNavigate('map')}
              onNextStage={(nextId) => handleSelectStage(nextId)}
              onOpenPdf={() => handleOpenPdf(activeStage.textbookPage)}
            />
          )}

          {route === 'leaderboard' && (
            <LeaderboardView
              initialFilter={activeGroupSession?.className || 'all'}
            />
          )}

          {route === 'teacher' && (
            <TeacherDashboardView
              session={teacherSession}
              onSaveSession={handleSaveTeacherSession}
              onClearSession={handleClearTeacherSession}
            />
          )}
        </main>

        <footer className="bg-white border-t border-slate-200 py-5 px-4 text-center text-xs text-slate-600 space-y-1">
          <p className="font-semibold text-slate-800">
            إعداد معلمة المهارات الرقمية بمتوسطة ديجمة / أ. أسماء قيسي
          </p>
          <p className="text-slate-500">
            رحلة المهارات الرقمية · الصف الثاني المتوسط (2م / أ · 2م / ب · 2م / ج) · مراجعة «اختبر نفسك»
          </p>
        </footer>

        <PdfViewerModal
          open={pdfOpen}
          pageLabel={pdfPageLabel}
          onClose={() => setPdfOpen(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
