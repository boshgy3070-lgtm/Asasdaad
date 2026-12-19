import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  LogOut,
  Play,
  Trophy,
} from 'lucide-react';
import { GameGroupRecord, StageId } from '../types/game';
import { MAX_POSSIBLE_SCORE, STAGES } from '../data/stages';

interface StageMapViewProps {
  group: GameGroupRecord;
  onSelectStage: (stageId: StageId) => void;
  onOpenLeaderboard: () => void;
  onSwitchGroup: () => void;
  onOpenPdf: () => void;
}

export function StageMapView({
  group,
  onSelectStage,
  onOpenLeaderboard,
  onSwitchGroup,
  onOpenPdf,
}: StageMapViewProps) {
  const completedCount = group.completedStages?.length || 0;
  const progressPct = Math.round((completedCount / STAGES.length) * 100);
  const accuracyPct =
    group.totalAnswered > 0
      ? Math.round((group.totalCorrect / group.totalAnswered) * 100)
      : 0;

  const badges = [
    {
      label: 'انطلاقة متقنة',
      unlocked: completedCount >= 1,
    },
    {
      label: 'بطلة الوسائط وكانفا',
      unlocked:
        group.completedStages?.includes('stage-1') &&
        group.completedStages?.includes('stage-2') &&
        group.completedStages?.includes('stage-3') &&
        group.completedStages?.includes('stage-4'),
    },
    {
      label: 'مبرمجة بايثون',
      unlocked:
        group.completedStages?.includes('stage-5') &&
        group.completedStages?.includes('stage-7'),
    },
    {
      label: 'خبيرة المخططات',
      unlocked:
        group.completedStages?.includes('stage-6') &&
        group.completedStages?.includes('stage-8'),
    },
    {
      label: 'وسام الإنجاز الكامل',
      unlocked: completedCount === STAGES.length,
    },
  ];

  const unlockedBadges = badges.filter((b) => b.unlocked);

  return (
    <div className="bg-canvas-grid min-h-[calc(100vh-4rem)] py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-stage-in">
        {/* Group Header Summary */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <p className="text-xs text-[#0F766E] font-medium mb-1">
                خريطة المراحل · {group.className}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                أهلاً بمجموعة {group.groupName}
              </h1>
              <p className="text-sm text-slate-600 mt-1.5">
                تُحفظ إجابات كل مرحلة وتصل مباشرة إلى لوحة المعلمة فور إرسالها.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={onOpenPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                مرجع الكتاب
              </button>
              <button
                onClick={onOpenLeaderboard}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-amber-600" />
                لوحة الصدارة
              </button>
              <button
                onClick={onSwitchGroup}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                تغيير المجموعة
              </button>
            </div>
          </div>

          {/* Progress Bar + Stats */}
          <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-6">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-slate-700">تقدم الإنجاز العام</span>
                <span className="font-mono tabular-nums font-semibold text-[#0F766E]">
                  {completedCount} / {STAGES.length} ({progressPct}%)
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0F766E] rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="md:col-span-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-slate-500">النقاط</p>
                <p className="font-display text-xl font-extrabold text-slate-900 tabular-nums">
                  {group.totalScore}
                  <span className="text-xs font-normal text-slate-400"> / {MAX_POSSIBLE_SCORE}</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">الدقة</p>
                <p className="font-display text-xl font-extrabold text-slate-900 tabular-nums">
                  {accuracyPct}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">الإجابات الصحيحة</p>
                <p className="font-display text-xl font-extrabold text-slate-900 tabular-nums">
                  {group.totalCorrect}
                  <span className="text-xs font-normal text-slate-400"> / {group.totalAnswered}</span>
                </p>
              </div>
            </div>
          </div>

          {unlockedBadges.length > 0 && (
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700">
                <Award className="w-4 h-4" />
                الأوسمة المكتسبة:
              </span>
              {unlockedBadges.map((b, i) => (
                <span key={b.label} className="inline-flex items-center gap-1.5">
                  {i > 0 && <span className="text-slate-300">·</span>}
                  <span className="text-slate-800 font-medium">{b.label}</span>
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Interactive Stage Journey Grid */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {STAGES.map((stage) => {
              const summary = group.stageSummaries?.[stage.id];
              const isCompleted = Boolean(group.completedStages?.includes(stage.id));
              const isRecommended =
                !isCompleted &&
                stage.stageNumber === (group.currentStage || 1);
              const maxStageScore =
                stage.totalItems * stage.pointsPerItem + stage.completionBonus;
              const stageAccuracy =
                summary && summary.total > 0
                  ? Math.round((summary.correct / summary.total) * 100)
                  : 0;

              return (
                <article
                  key={stage.id}
                  className={`bg-white rounded-2xl p-6 flex flex-col justify-between transition-all ${
                    isCompleted
                      ? 'border border-emerald-200'
                      : isRecommended
                      ? 'border-2 border-[#0F766E] shadow-sm'
                      : 'border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        المرحلة {stage.stageNumber} · {stage.textbookPage}
                      </span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          مكتملة
                        </span>
                      ) : isRecommended ? (
                        <span className="text-xs font-semibold text-[#0F766E]">
                          المرحلة الحالية
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">متاحة</span>
                      )}
                    </div>

                    <h2 className="font-display text-lg font-bold text-slate-900 mb-2">
                      {stage.shortTitle}
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed mb-5">
                      {stage.description}
                    </p>
                  </div>

                  <div>
                    {summary ? (
                      <div className="mb-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs tabular-nums">
                        <span className="text-slate-600">
                          الصحيح: <strong className="text-slate-900">{summary.correct}/{summary.total}</strong> ({stageAccuracy}%)
                        </span>
                        <span className="font-bold text-[#0F766E]">
                          {summary.score} نقطة
                        </span>
                      </div>
                    ) : (
                      <div className="mb-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                        <span>{stage.totalItems} فقرة</span>
                        <span>حتى {maxStageScore} نقطة</span>
                      </div>
                    )}

                    <button
                      onClick={() => onSelectStage(stage.id)}
                      className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        isCompleted
                          ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                          : 'bg-[#0F766E] text-white hover:bg-[#0D625B]'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          مراجعة / إعادة الحل
                          <ArrowLeft className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          ابدئي المرحلة
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
