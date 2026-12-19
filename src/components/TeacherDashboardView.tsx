import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  GraduationCap,
  LogOut,
  ShieldCheck,
  Trash2,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  ActiveTeacherSession,
  CLASS_SECTIONS,
  ClassSection,
  GameGroupRecord,
  StageAnswerRecord,
} from '../types/game';
import {
  deleteGroupAndAnswers,
  deleteMultipleGroups,
  exportGroupsToCsv,
  fetchGroupStageAnswers,
  findDuplicateGroups,
  subscribeToGroups,
} from '../lib/gameService';
import { ADMIN_EMAIL, auth, googleProvider } from '../lib/firebase';
import {
  formatStudentAnswerDisplay,
  getCorrectAnswerDisplay,
  getQuestionLabel,
  STAGE_MAP,
  STAGES,
} from '../data/stages';

interface TeacherDashboardViewProps {
  session: ActiveTeacherSession | null;
  onSaveSession: (session: ActiveTeacherSession) => void;
  onClearSession: () => void;
}

type TeacherTab = 'leaderboard' | 'progress' | 'answers';

export function TeacherDashboardView({
  session,
  onSaveSession,
  onClearSession,
}: TeacherDashboardViewProps) {
  const [teacherNameInput, setTeacherNameInput] = useState(
    session?.teacherName || 'أسماء قيسي'
  );
  const [classInput, setClassInput] = useState<ClassSection | 'all'>(
    session?.className || '2م / أ'
  );
  const [formError, setFormError] = useState('');

  const [activeTab, setActiveTab] = useState<TeacherTab>('leaderboard');
  const [groups, setGroups] = useState<GameGroupRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [groupAnswers, setGroupAnswers] = useState<StageAnswerRecord[]>([]);
  const [answersLoading, setAnswersLoading] = useState(false);

  const [firebaseUser, setFirebaseUser] = useState<User | null>(auth.currentUser);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [cleaningDuplicates, setCleaningDuplicates] = useState(false);
  const [confirmCleanDuplicates, setConfirmCleanDuplicates] = useState(false);
  const [showDuplicatesDetail, setShowDuplicatesDetail] = useState(false);
  const [actionNotice, setActionNotice] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setFirebaseUser(u));
    return () => unsub();
  }, []);

  const isVerifiedAdmin = Boolean(
    firebaseUser?.emailVerified && firebaseUser.email === ADMIN_EMAIL
  );

  // Subscribe live to class groups
  useEffect(() => {
    if (!session) return;
    setLoading(true);
    setLoadError('');
    const unsub = subscribeToGroups(
      session.className,
      (list) => {
        setGroups(list);
        setLoading(false);
        setSelectedGroupId((prev) => {
          if (prev && list.some((g) => g.id === prev)) return prev;
          return list[0]?.id || null;
        });
      },
      () => {
        setLoadError('تعذر مزامنة بيانات المجموعات حالياً.');
        setLoading(false);
      }
    );
    return () => unsub();
  }, [session?.className, session]);

  // Fetch detailed answers for inspected group when Answers tab is open
  useEffect(() => {
    if (!session || activeTab !== 'answers' || !selectedGroupId) {
      setGroupAnswers([]);
      return;
    }
    let cancelled = false;
    setAnswersLoading(true);
    fetchGroupStageAnswers(selectedGroupId)
      .then((records) => {
        if (!cancelled) {
          setGroupAnswers(records);
          setAnswersLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setGroupAnswers([]);
          setAnswersLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [session, activeTab, selectedGroupId]);

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const safeName = teacherNameInput.trim();
    if (safeName.length < 2) {
      setFormError('يرجى كتابة اسم المعلمة للمتابعة.');
      return;
    }
    setFormError('');
    onSaveSession({ teacherName: safeName, className: classInput });
  };

  const handleAdminSignIn = async () => {
    setActionNotice('');
    try {
      await signInWithPopup(auth, googleProvider);
      setActionNotice('تم تفعيل صلاحية الإدارة — يمكنك الآن حذف المجموعات المكررة.');
    } catch {
      setActionNotice('لم يكتمل تسجيل الدخول عبر Google.');
    }
  };

  const handleDeleteGroup = async (groupId: string) => {
    setDeletingId(groupId);
    setActionNotice('');
    try {
      await deleteGroupAndAnswers(groupId);
      setConfirmDeleteId(null);
      setActionNotice('تم حذف سجل المجموعة بنجاح.');
    } catch {
      setActionNotice('لا توجد صلاحية كافية لحذف هذه المجموعة.');
    } finally {
      setDeletingId(null);
    }
  };

  const { duplicateIds, clusters: duplicateClusters } = findDuplicateGroups(groups);
  const totalDuplicatesCount = duplicateIds.size;

  const handleDeleteAllDuplicates = async () => {
    if (totalDuplicatesCount === 0) return;
    setCleaningDuplicates(true);
    setActionNotice('');
    try {
      const count = await deleteMultipleGroups(Array.from(duplicateIds));
      setConfirmCleanDuplicates(false);
      setShowDuplicatesDetail(false);
      setActionNotice(`تم حذف ${count} من السجلات المكررة مع الاحتفاظ بالنسخة الأعلى نقاطاً وإنجازاً.`);
    } catch {
      setActionNotice('تعذر حذف السجلات المكررة، تأكدي من تفعيل صلاحية الإدارة بحسابك.');
    } finally {
      setCleaningDuplicates(false);
    }
  };

  // Teacher Entry Screen (name + class selection)
  if (!session) {
    return (
      <div className="bg-canvas-grid min-h-[calc(100vh-4rem)] py-12 sm:py-16 px-4">
        <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-2xl p-7 sm:p-9 shadow-sm animate-stage-in">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-slate-900">
                دخول بوابة المعلمة
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                متوسطة ديجمة · المهارات الرقمية · أ. أسماء قيسي
              </p>
            </div>
          </div>

          <form onSubmit={handleTeacherLogin} className="space-y-4">
            <div>
              <label
                htmlFor="teacher-name"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                اسم المعلمة
              </label>
              <input
                id="teacher-name"
                type="text"
                maxLength={60}
                value={teacherNameInput}
                onChange={(e) => setTeacherNameInput(e.target.value)}
                placeholder="أسماء قيسي"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 focus:border-[#0F766E]"
              />
            </div>

            <div>
              <label
                htmlFor="teacher-class"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                اختيار الفصل للمتابعة
              </label>
              <select
                id="teacher-class"
                value={classInput}
                onChange={(e) => setClassInput(e.target.value as ClassSection | 'all')}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 focus:border-[#0F766E] cursor-pointer"
              >
                {CLASS_SECTIONS.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
                <option value="all">جميع الفصول (2م / أ - ب - ج)</option>
              </select>
            </div>

            {formError && (
              <p className="text-xs font-medium text-red-600" role="alert">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-lg bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              فتح لوحة متابعة الفصل
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Compute Dashboard KPIs
  const totalGroups = groups.length;
  const avgProgress =
    totalGroups > 0
      ? Math.round(
          groups.reduce(
            (sum, g) => sum + ((g.completedStages?.length || 0) / STAGES.length) * 100,
            0
          ) / totalGroups
        )
      : 0;
  const totalCorrectAll = groups.reduce((s, g) => s + (g.totalCorrect || 0), 0);
  const totalAnsweredAll = groups.reduce((s, g) => s + (g.totalAnswered || 0), 0);
  const avgAccuracy =
    totalAnsweredAll > 0 ? Math.round((totalCorrectAll / totalAnsweredAll) * 100) : 0;
  const highestScore = groups[0]?.totalScore || 0;

  const selectedGroup = groups.find((g) => g.id === selectedGroupId) || null;
  const classLabel = session.className === 'all' ? 'جميع الفصول' : session.className;

  return (
    <div className="bg-canvas-grid min-h-[calc(100vh-4rem)] py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-stage-in">
        {/* Top Teacher Bar */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-medium text-[#0F766E] mb-1">
                بوابة المعلمة · متوسطة ديجمة · {classLabel}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                أهلاً أ. {session.teacherName}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Quick Class Switcher */}
              <select
                aria-label="تغيير الفصل"
                value={session.className}
                onChange={(e) =>
                  onSaveSession({
                    ...session,
                    className: e.target.value as ClassSection | 'all',
                  })
                }
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 cursor-pointer"
              >
                {CLASS_SECTIONS.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
                <option value="all">جميع الفصول</option>
              </select>

              <button
                onClick={() => exportGroupsToCsv(groups, classLabel)}
                disabled={groups.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F766E] text-white text-xs sm:text-sm font-medium hover:bg-[#0D625B] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                تصدير CSV
              </button>

              {isVerifiedAdmin ? (
                <button
                  onClick={() => signOut(auth)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-medium cursor-pointer"
                  title="تم تفعيل صلاحية الإدارة"
                >
                  <ShieldCheck className="w-4 h-4" />
                  وضع الإدارة مفعل
                </button>
              ) : (
                <button
                  onClick={handleAdminSignIn}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  صلاحية الإدارة
                </button>
              )}

              <button
                onClick={onClearSession}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                خروج
              </button>
            </div>
          </div>

          {actionNotice && (
            <p className="mt-3 text-xs font-medium text-[#0F766E]">{actionNotice}</p>
          )}
        </section>

        {/* Duplicate Group Detection & Cleanup Banner */}
        {totalDuplicatesCount > 0 && (
          <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-base font-bold text-amber-950">
                    تم رصد {totalDuplicatesCount} اسم مجموعة مكرر في {classLabel}
                  </h2>
                  <p className="text-xs text-amber-800 mt-0.5">
                    يمكنك حذف النسخ المكررة مع الاحتفاظ تلقائياً بالسجل الأعلى نقاطاً وإنجازاً لكل مجموعة.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowDuplicatesDetail((v) => !v)}
                  className="px-3.5 py-2 rounded-lg bg-white border border-amber-300 text-amber-900 text-xs font-semibold hover:bg-amber-100/60 transition-colors cursor-pointer"
                >
                  {showDuplicatesDetail ? 'إخفاء التفاصيل' : 'مراجعة المكررات'}
                </button>

                {isVerifiedAdmin ? (
                  confirmCleanDuplicates ? (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={cleaningDuplicates}
                        onClick={handleDeleteAllDuplicates}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {cleaningDuplicates ? 'جاري الحذف...' : 'تأكيد حذف الكل'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmCleanDuplicates(false)}
                        className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-medium cursor-pointer"
                      >
                        إلغاء
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmCleanDuplicates(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      حذف جميع المكررات ({totalDuplicatesCount})
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={handleAdminSignIn}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    تفعيل صلاحية الإدارة للحذف
                  </button>
                )}
              </div>
            </div>

            {showDuplicatesDetail && (
              <div className="pt-3 border-t border-amber-200/80 space-y-3">
                {duplicateClusters.map((cluster) => (
                  <div
                    key={cluster.key}
                    className="bg-white border border-amber-200 rounded-xl p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-900 text-sm">
                        {cluster.groupName} · {cluster.className}
                      </span>
                      <span className="text-emerald-700 font-medium tabular-nums">
                        النسخة المعتمدة للإبقاء: {cluster.keep.totalScore} نقطة ({cluster.keep.completedStages?.length || 0}/8 مراحل)
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {cluster.duplicates.map((dup) => (
                        <div
                          key={dup.id}
                          className="py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <span className="text-slate-600 tabular-nums">
                            نسخة مكررة: <strong>{dup.groupName}</strong> · {dup.totalScore} نقطة · {dup.completedStages?.length || 0}/8 مراحل
                          </span>
                          {isVerifiedAdmin && (
                            confirmDeleteId === dup.id ? (
                              <button
                                disabled={deletingId === dup.id}
                                onClick={() => handleDeleteGroup(dup.id)}
                                className="px-2.5 py-1 rounded bg-red-600 text-white font-semibold hover:bg-red-700 cursor-pointer"
                              >
                                تأكيد الحذف
                              </button>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteId(dup.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-red-200 text-red-700 font-medium hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                حذف هذه النسخة
                              </button>
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* KPI Summary Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-x divide-x-reverse divide-slate-200">
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">المجموعات المشاركة</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
              {totalGroups}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">متوسط الإنجاز</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
              {avgProgress}%
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">متوسط دقة الإجابات</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F766E] tabular-nums">
              {avgAccuracy}%
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">أعلى نتيجة</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-amber-700 tabular-nums">
              {highestScore}
            </p>
          </div>
        </section>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="أقسام لوحة المعلمة"
          className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto max-w-full"
        >
          {[
            { id: 'leaderboard', label: 'لوحة الصدارة' },
            { id: 'progress', label: 'مراحل تقدم الطالبات' },
            { id: 'answers', label: 'تفاصيل إجابات المجموعات' },
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as TeacherTab)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-[#0F766E] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loadError && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
            {loadError}
          </div>
        )}

        {loading ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-sm text-slate-500">
            جاري تحديث بيانات الفصل...
          </div>
        ) : groups.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
            <Trophy className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
              لا توجد مجموعات مسجلة في ({classLabel}) حتى الآن
            </h2>
            <p className="text-sm text-slate-500">
              بمجرد أن تكتب إحدى المجموعات اسمها وتختار هذا الفصل، ستظهر هنا مباشرة.
            </p>
          </div>
        ) : (
          <>
            {/* TAB 1: Leaderboard */}
            {activeTab === 'leaderboard' && (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-sm border-collapse min-w-[660px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-4 text-center w-14">#</th>
                      <th className="py-3.5 px-4 text-right">اسم المجموعة</th>
                      <th className="py-3.5 px-4 text-center">الفصل</th>
                      <th className="py-3.5 px-4 text-center">المراحل المكتملة</th>
                      <th className="py-3.5 px-4 text-center">الصحيح / الكل</th>
                      <th className="py-3.5 px-4 text-center">الدقة</th>
                      <th className="py-3.5 px-4 text-center">النقاط</th>
                      <th className="py-3.5 px-4 text-center">إجراء</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {groups.map((g, idx) => {
                      const completed = g.completedStages?.length || 0;
                      const accuracy =
                        g.totalAnswered > 0
                          ? Math.round((g.totalCorrect / g.totalAnswered) * 100)
                          : 0;
                      const isDup = duplicateIds.has(g.id);
                      return (
                        <tr
                          key={g.id}
                          className={isDup ? 'bg-amber-50/40 hover:bg-amber-50/70' : 'hover:bg-slate-50/60'}
                        >
                          <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-700 tabular-nums">
                            {idx + 1}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            <span>{g.groupName}</span>
                            {isDup && (
                              <span className="mr-2 text-xs font-semibold text-amber-700">
                                · مكرر
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-center text-xs text-slate-600">
                            {g.className}
                          </td>
                          <td className="py-3.5 px-4 text-center font-mono text-xs tabular-nums">
                            {completed} / {STAGES.length}
                          </td>
                          <td className="py-3.5 px-4 text-center font-mono text-xs tabular-nums">
                            {g.totalCorrect} / {g.totalAnswered}
                          </td>
                          <td className="py-3.5 px-4 text-center font-mono text-xs font-semibold tabular-nums">
                            {accuracy}%
                          </td>
                          <td className="py-3.5 px-4 text-center font-mono font-extrabold text-[#0F766E] tabular-nums">
                            {g.totalScore}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                onClick={() => {
                                  setSelectedGroupId(g.id);
                                  setActiveTab('answers');
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                الإجابات
                              </button>
                              {isVerifiedAdmin && (
                                confirmDeleteId === g.id ? (
                                  <button
                                    disabled={deletingId === g.id}
                                    onClick={() => handleDeleteGroup(g.id)}
                                    className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-medium hover:bg-red-700 cursor-pointer"
                                  >
                                    تأكيد
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => setConfirmDeleteId(g.id)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                                    aria-label={`حذف ${g.groupName}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 2: Stages Progress Matrix */}
            {activeTab === 'progress' && (
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                  <table className="w-full text-xs border-collapse min-w-[780px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-700">
                        <th className="py-3.5 px-4 text-right sticky right-0 bg-slate-50 min-w-[150px]">
                          المجموعة
                        </th>
                        {STAGES.map((st) => (
                          <th key={st.id} className="py-3.5 px-2 text-center">
                            <span className="block font-bold">م {st.stageNumber}</span>
                            <span className="block font-normal text-slate-400">
                              {st.textbookPage}
                            </span>
                          </th>
                        ))}
                        <th className="py-3.5 px-4 text-center">الإجمالي</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {groups.map((g) => (
                        <tr key={g.id} className="hover:bg-slate-50/60">
                          <td className="py-3 px-4 sticky right-0 bg-white font-bold text-slate-900 text-sm">
                            {g.groupName}
                            <span className="block text-[11px] font-normal text-slate-400">
                              {g.className}
                            </span>
                          </td>
                          {STAGES.map((st) => {
                            const sum = g.stageSummaries?.[st.id];
                            if (!sum) {
                              return (
                                <td key={st.id} className="py-3 px-2 text-center text-slate-300">
                                  —
                                </td>
                              );
                            }
                            const pct = Math.round((sum.correct / sum.total) * 100);
                            const color =
                              pct >= 80
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : pct >= 50
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-red-50 text-red-800 border-red-200';
                            return (
                              <td key={st.id} className="py-3 px-2 text-center">
                                <div
                                  className={`inline-block border rounded-lg px-2 py-1 font-mono tabular-nums ${color}`}
                                >
                                  <div className="font-bold">{sum.correct}/{sum.total}</div>
                                  <div className="text-[10px]">{sum.score} ن</div>
                                </div>
                              </td>
                            );
                          })}
                          <td className="py-3 px-4 text-center font-mono font-extrabold text-[#0F766E] tabular-nums">
                            {g.totalScore}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Stage Mastery Analytics */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6">
                  <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
                    مؤشر إتقان الطالبات لكل مرحلة
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {STAGES.map((st) => {
                      const attempted = groups
                        .map((g) => g.stageSummaries?.[st.id])
                        .filter(Boolean);
                      const sumCorrect = attempted.reduce(
                        (s, a) => s + (a?.correct || 0),
                        0
                      );
                      const sumTotal = attempted.reduce(
                        (s, a) => s + (a?.total || 0),
                        0
                      );
                      const avgPct =
                        sumTotal > 0 ? Math.round((sumCorrect / sumTotal) * 100) : 0;

                      return (
                        <div key={st.id} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-800">
                              المرحلة {st.stageNumber}: {st.shortTitle}
                            </span>
                            <span className="font-mono tabular-nums text-slate-600">
                              {attempted.length > 0 ? `${avgPct}% (${attempted.length} مجموعة)` : 'لا توجد محاولات'}
                            </span>
                          </div>
                          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                avgPct >= 80
                                  ? 'bg-emerald-600'
                                  : avgPct >= 50
                                  ? 'bg-amber-500'
                                  : 'bg-red-500'
                              }`}
                              style={{ width: `${avgPct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Detailed Group Answers */}
            {activeTab === 'answers' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Group Picker Sidebar */}
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 h-fit">
                  <h2 className="font-display text-sm font-bold text-slate-900 px-2 mb-3">
                    اختاري مجموعة لعرض إجاباتها
                  </h2>
                  <div className="space-y-1.5">
                    {groups.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => setSelectedGroupId(g.id)}
                        className={`w-full text-right px-3.5 py-2.5 rounded-xl transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          selectedGroupId === g.id
                            ? 'bg-[#0F766E] text-white'
                            : 'hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate">{g.groupName}</p>
                          <p
                            className={`text-xs ${
                              selectedGroupId === g.id
                                ? 'text-teal-100'
                                : 'text-slate-500'
                            }`}
                          >
                            {g.className} · {g.completedStages?.length || 0}/8 مراحل
                          </p>
                        </div>
                        <span className="font-mono text-xs font-bold tabular-nums shrink-0">
                          {g.totalScore} ن
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Detailed Responses Panel */}
                <div className="lg:col-span-8 space-y-4">
                  {selectedGroup && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-slate-900">
                          إجابات مجموعة {selectedGroup.groupName}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          {selectedGroup.className} · الصحيح: {selectedGroup.totalCorrect} من{' '}
                          {selectedGroup.totalAnswered} · النقاط: {selectedGroup.totalScore}
                        </p>
                      </div>
                    </div>
                  )}

                  {answersLoading ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
                      جاري تحميل إجابات المجموعة...
                    </div>
                  ) : groupAnswers.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
                      لم ترسل هذه المجموعة إجابات أي مرحلة بعد.
                    </div>
                  ) : (
                    groupAnswers.map((record) => {
                      const stageDef = STAGE_MAP[record.stageId];
                      return (
                        <article
                          key={record.stageId}
                          className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                        >
                          <div className="bg-slate-50 px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3">
                            <h4 className="font-display text-sm sm:text-base font-bold text-slate-900">
                              المرحلة {record.stageNumber}: {stageDef?.shortTitle || record.stageId}
                            </h4>
                            <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                              {record.correctCount}/{record.totalCount} · {record.score} نقطة
                            </span>
                          </div>

                          <div className="divide-y divide-slate-100">
                            {Object.entries(record.answersMap || {}).map(([key, val]) => {
                              const ok = Boolean(record.correctMap?.[key]);
                              return (
                                <div
                                  key={key}
                                  className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                                >
                                  <p className="text-slate-800 font-medium flex-1 leading-relaxed">
                                    {getQuestionLabel(record.stageId, key)}
                                  </p>
                                  <div className="flex items-center gap-3 shrink-0">
                                    <span
                                      className={`inline-flex items-center gap-1 font-semibold ${
                                        ok ? 'text-emerald-700' : 'text-red-700'
                                      }`}
                                    >
                                      {ok ? (
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                      ) : (
                                        <XCircle className="w-3.5 h-3.5" />
                                      )}
                                      إجابتهن: {formatStudentAnswerDisplay(record.stageId, key, val)}
                                    </span>
                                    {!ok && (
                                      <span className="text-slate-500">
                                        (الصحيح: {getCorrectAnswerDisplay(record.stageId, key)})
                                      </span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </article>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
