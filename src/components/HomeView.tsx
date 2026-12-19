import { useState } from 'react';
import { ArrowLeft, BookOpen, GraduationCap, Trophy, Users } from 'lucide-react';
import {
  ActiveGroupSession,
  AppRoute,
  CLASS_SECTIONS,
  ClassSection,
  GameGroupRecord,
} from '../types/game';
import { MAX_POSSIBLE_SCORE, STAGES } from '../data/stages';
import { findExistingGroupByName } from '../lib/gameService';

interface HomeViewProps {
  activeGroup: ActiveGroupSession | null;
  onRegisterGroup: (
    groupName: string,
    className: ClassSection,
    existingGroupId?: string
  ) => Promise<void>;
  onContinueGroup: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenPdf: () => void;
}

export function HomeView({
  activeGroup,
  onRegisterGroup,
  onContinueGroup,
  onNavigate,
  onOpenPdf,
}: HomeViewProps) {
  const [groupName, setGroupName] = useState(activeGroup?.groupName || '');
  const [selectedClass, setSelectedClass] = useState<ClassSection>(
    activeGroup?.className || '2م / أ'
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [matchedExisting, setMatchedExisting] = useState<GameGroupRecord | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = groupName.trim();
    if (trimmed.length < 2) {
      setError('يرجى كتابة اسم المجموعة (حرفين على الأقل).');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      // Check if another group with the same name already exists in this class
      if (!matchedExisting) {
        const existing = await findExistingGroupByName(trimmed, selectedClass);
        if (existing && existing.id !== activeGroup?.id) {
          setMatchedExisting(existing);
          setSubmitting(false);
          return;
        }
      }
      await onRegisterGroup(trimmed, selectedClass, matchedExisting?.id);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'تعذر تسجيل المجموعة حالياً، يرجى المحاولة مرة أخرى.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-canvas-grid min-h-[calc(100vh-4rem)]">
      {/* Main Hero Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Right Column (RTL Primary): Editorial Intro */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#0F766E] mb-3">
              مقرر المهارات الرقمية · الصف الثاني المتوسط · اختبر نفسك
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 leading-[1.2] mb-5">
              تحدي المجموعات التفاعلي في المهارات الرقمية
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-4">
              رحلة تعليمية من ثماني مراحل تشمل الوسائط المتعددة، مخططات المعلومات
              البيانية وكانفا، تتبع مقاطع بايثون، والمخططات الانسيابية. تُرسل إجابات
              كل مجموعة وتقدمها مباشرة إلى لوحة المعلمة ولوحة الصدارة.
            </p>
            <p className="text-sm font-semibold text-slate-800 mb-8">
              إعداد معلمة المهارات الرقمية بمتوسطة ديجمة · أ. أسماء قيسي
            </p>

            {/* Clean secondary actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('teacher')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <GraduationCap className="w-4 h-4" />
                دخول المعلمة
              </button>
              <button
                onClick={() => onNavigate('leaderboard')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-amber-600" />
                لوحة الصدارة
              </button>
              <button
                onClick={onOpenPdf}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-[#0F766E] transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                استعراض ملف الأسئلة
              </button>
            </div>
          </div>

          {/* Left Column (RTL Secondary): Group Entry Card */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    تسجيل مجموعة الطالبات
                  </h2>
                  <p className="text-xs text-slate-500">
                    اكتبي اسم المجموعة واختاري الفصل لبدء الحل
                  </p>
                </div>
              </div>

              {activeGroup && (
                <div className="mb-5 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200/80 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-[#0F766E] font-medium">
                      مجموعة مسجلة حالياً
                    </p>
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {activeGroup.groupName} · {activeGroup.className}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onContinueGroup}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-medium hover:bg-[#0D625B] transition-colors shrink-0 cursor-pointer"
                  >
                    متابعة
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="group-name-input"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    اسم المجموعة
                  </label>
                  <input
                    id="group-name-input"
                    type="text"
                    maxLength={60}
                    value={groupName}
                    onChange={(e) => {
                      setGroupName(e.target.value);
                      setMatchedExisting(null);
                    }}
                    placeholder="مثال: نجمات البرمجة"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 focus:border-[#0F766E] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="class-select"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    اختيار الفصل
                  </label>
                  <select
                    id="class-select"
                    value={selectedClass}
                    onChange={(e) => {
                      setSelectedClass(e.target.value as ClassSection);
                      setMatchedExisting(null);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 focus:border-[#0F766E] transition-colors cursor-pointer"
                  >
                    {CLASS_SECTIONS.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                {matchedExisting && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
                    <p className="font-semibold">
                      توجد مجموعة مسجلة مسبقاً بنفس الاسم ({matchedExisting.groupName}) في {matchedExisting.className}.
                    </p>
                    <p className="tabular-nums text-amber-800">
                      التقدم الحالي: {matchedExisting.completedStages?.length || 0}/8 مراحل · {matchedExisting.totalScore} نقطة
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={async () => {
                          setSubmitting(true);
                          try {
                            await onRegisterGroup(
                              matchedExisting.groupName,
                              matchedExisting.className,
                              matchedExisting.id
                            );
                          } finally {
                            setSubmitting(false);
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white font-semibold hover:bg-[#0D625B] cursor-pointer"
                      >
                        متابعة المجموعة السابقة
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMatchedExisting(null);
                          document.getElementById('group-name-input')?.focus();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-900 font-medium hover:bg-amber-100/50 cursor-pointer"
                      >
                        تغيير الاسم
                      </button>
                    </div>
                  </div>
                )}

                {error && (
                  <p className="text-xs font-medium text-red-600" role="alert">
                    {error}
                  </p>
                )}

                {!matchedExisting && (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 px-5 rounded-lg bg-[#0F766E] text-white text-sm font-bold hover:bg-[#0D625B] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting ? 'جاري تسجيل المجموعة...' : 'دخول وبدء المراحل'}
                    {!submitting && <ArrowLeft className="w-4 h-4" />}
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 bg-white/80 rounded-xl overflow-hidden divide-x divide-x-reverse divide-slate-200">
          <div className="p-5 sm:p-6">
            <p className="text-xs text-slate-500 mb-1">عدد المراحل</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
              {STAGES.length}
            </p>
            <p className="text-xs text-slate-500 mt-1">صفحات 186 – 193</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-slate-500 mb-1">الفصول المشاركة</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              3 فصول
            </p>
            <p className="text-xs text-slate-500 mt-1">2م / أ · 2م / ب · 2م / ج</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-slate-500 mb-1">مجموع النقاط المتاح</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
              {MAX_POSSIBLE_SCORE}
            </p>
            <p className="text-xs text-slate-500 mt-1">تشمل مكافآت الإتمام</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-slate-500 mb-1">المتابعة المباشرة</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F766E]">
              لحظية
            </p>
            <p className="text-xs text-slate-500 mt-1">تصل للمعلمة فور الحل</p>
          </div>
        </div>
      </section>

      {/* Curriculum Overview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              محتوى المراحل الثمانية
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              مبنية بدقة على أسئلة «اختبر نفسك» في كتاب المهارات الرقمية للصف الثاني المتوسط
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              onClick={() => (activeGroup ? onNavigate('map') : document.getElementById('group-name-input')?.focus())}
              className="text-right bg-white border border-slate-200 rounded-xl p-5 hover:border-[#0F766E]/50 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-slate-500 mb-2 tabular-nums">
                  المرحلة {stage.stageNumber} · {stage.textbookPage}
                </p>
                <h3 className="font-display text-base font-bold text-slate-900 mb-1.5">
                  {stage.shortTitle}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {stage.description}
                </p>
              </div>
              <p className="text-xs font-medium text-[#0F766E] mt-4 tabular-nums">
                {stage.totalItems} فقرة · {stage.totalItems * stage.pointsPerItem + stage.completionBonus} نقطة
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
