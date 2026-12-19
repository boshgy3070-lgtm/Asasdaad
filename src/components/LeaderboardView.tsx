import { useEffect, useState } from 'react';
import { Award, Medal, Trophy } from 'lucide-react';
import {
  CLASS_SECTIONS,
  ClassSection,
  GameGroupRecord,
} from '../types/game';
import { subscribeToGroups } from '../lib/gameService';
import { MAX_POSSIBLE_SCORE, STAGES } from '../data/stages';

interface LeaderboardViewProps {
  initialFilter?: ClassSection | 'all';
}

export function LeaderboardView({ initialFilter = 'all' }: LeaderboardViewProps) {
  const [filter, setFilter] = useState<ClassSection | 'all'>(initialFilter);
  const [groups, setGroups] = useState<GameGroupRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    const unsub = subscribeToGroups(
      filter,
      (list) => {
        setGroups(list);
        setLoading(false);
      },
      () => {
        setError('تعذر الاتصال بلوحة الصدارة المباشرة.');
        setLoading(false);
      }
    );
    return () => unsub();
  }, [filter]);

  const topThree = groups.slice(0, 3);
  const filterTabs: { id: ClassSection | 'all'; label: string }[] = [
    { id: 'all', label: 'جميع الفصول' },
    ...CLASS_SECTIONS.map((c) => ({ id: c, label: c })),
  ];

  return (
    <div className="bg-canvas-grid min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-stage-in">
        {/* Header & Class Filter Segmented Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-medium text-[#0F766E] mb-1">
              ترتيب مباشر حسب الإنجاز والدقة والنقاط
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              لوحة الصدارة
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="تصفية حسب الفصل"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto max-w-full"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-[#0F766E] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-sm text-slate-500">
            جاري تحميل الترتيب المباشر...
          </div>
        ) : groups.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
            <Trophy className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
              لا توجد مجموعات مسجلة في هذا الفصل بعد
            </h2>
            <p className="text-sm text-slate-500">
              ستظهر نتائج المجموعات وترتيبها تلقائياً فور بدء حل المراحل.
            </p>
          </div>
        ) : (
          <>
            {/* Top 3 Podium Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topThree.map((g, idx) => {
                const completed = g.completedStages?.length || 0;
                const accuracy =
                  g.totalAnswered > 0
                    ? Math.round((g.totalCorrect / g.totalAnswered) * 100)
                    : 0;
                const styles = [
                  {
                    border: 'border-amber-300',
                    icon: <Trophy className="w-6 h-6 text-amber-600" />,
                    rankLabel: 'المركز الأول',
                    rankColor: 'text-amber-700',
                  },
                  {
                    border: 'border-slate-300',
                    icon: <Medal className="w-6 h-6 text-slate-500" />,
                    rankLabel: 'المركز الثاني',
                    rankColor: 'text-slate-600',
                  },
                  {
                    border: 'border-orange-200',
                    icon: <Award className="w-6 h-6 text-orange-600" />,
                    rankLabel: 'المركز الثالث',
                    rankColor: 'text-orange-700',
                  },
                ][idx];

                return (
                  <article
                    key={g.id}
                    className={`bg-white border-2 ${styles.border} rounded-2xl p-6 flex flex-col justify-between`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <p className={`text-xs font-bold mb-1 ${styles.rankColor}`}>
                          {styles.rankLabel}
                        </p>
                        <h2 className="font-display text-xl font-extrabold text-slate-900">
                          {g.groupName}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">{g.className}</p>
                      </div>
                      <div className="shrink-0">{styles.icon}</div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-end justify-between gap-4 tabular-nums">
                      <div>
                        <p className="text-xs text-slate-500">النقاط</p>
                        <p className="font-display text-3xl font-extrabold text-[#0F766E]">
                          {g.totalScore}
                        </p>
                      </div>
                      <div className="text-left text-xs text-slate-600 space-y-0.5">
                        <p>
                          الإنجاز: <strong className="text-slate-900">{completed}/{STAGES.length}</strong>
                        </p>
                        <p>
                          الدقة: <strong className="text-slate-900">{accuracy}%</strong>
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Full Rankings Table */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-4 text-center w-16">#</th>
                    <th className="py-3.5 px-4 text-right">المجموعة</th>
                    <th className="py-3.5 px-4 text-center">الفصل</th>
                    <th className="py-3.5 px-4 text-center">المراحل المكتملة</th>
                    <th className="py-3.5 px-4 text-center">الإجابات الصحيحة</th>
                    <th className="py-3.5 px-4 text-center">الدقة</th>
                    <th className="py-3.5 px-4 text-left">النقاط</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {groups.map((g, idx) => {
                    const completed = g.completedStages?.length || 0;
                    const progressPct = Math.round((completed / STAGES.length) * 100);
                    const accuracy =
                      g.totalAnswered > 0
                        ? Math.round((g.totalCorrect / g.totalAnswered) * 100)
                        : 0;
                    return (
                      <tr key={g.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-700 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          {g.groupName}
                        </td>
                        <td className="py-3.5 px-4 text-center text-slate-600 text-xs">
                          {g.className}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#0F766E] rounded-full"
                                style={{ width: `${progressPct}%` }}
                              />
                            </div>
                            <span className="font-mono text-xs text-slate-700 tabular-nums">
                              {completed}/{STAGES.length}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-center font-mono text-xs text-slate-700 tabular-nums">
                          {g.totalCorrect} / {g.totalAnswered}
                        </td>
                        <td className="py-3.5 px-4 text-center font-mono text-xs font-semibold text-slate-800 tabular-nums">
                          {accuracy}%
                        </td>
                        <td className="py-3.5 px-4 text-left font-mono font-extrabold text-[#0F766E] tabular-nums">
                          {g.totalScore}
                          <span className="text-[11px] font-normal text-slate-400">
                            {' '}/ {MAX_POSSIBLE_SCORE}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
