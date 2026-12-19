import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  Send,
  XCircle,
} from 'lucide-react';
import {
  GameGroupRecord,
  StageAnswerRecord,
  StageDefinition,
  StageId,
} from '../types/game';
import { STAGES } from '../data/stages';
import { FlowchartDiagram } from './FlowchartDiagram';

interface StagePlayerViewProps {
  stage: StageDefinition;
  group: GameGroupRecord;
  existingAnswer?: StageAnswerRecord | null;
  onSubmitStage: (payload: {
    stageId: StageId;
    stageNumber: number;
    score: number;
    correctCount: number;
    totalCount: number;
    answersMap: Record<string, string>;
    correctMap: Record<string, boolean>;
  }) => Promise<void>;
  onBackToMap: () => void;
  onNextStage: (nextStageId: StageId) => void;
  onOpenPdf: () => void;
}

export function StagePlayerView({
  stage,
  existingAnswer,
  onSubmitStage,
  onBackToMap,
  onNextStage,
  onOpenPdf,
}: StagePlayerViewProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [result, setResult] = useState<{
    score: number;
    correctCount: number;
    totalCount: number;
    correctMap: Record<string, boolean>;
  } | null>(null);
  const [highlightBranch, setHighlightBranch] = useState<'none' | 'a' | 'b'>('none');

  // Reset form cleanly when stage changes
  useEffect(() => {
    if (existingAnswer) {
      setAnswers(existingAnswer.answersMap || {});
      setSubmitted(true);
      setResult({
        score: existingAnswer.score,
        correctCount: existingAnswer.correctCount,
        totalCount: existingAnswer.totalCount,
        correctMap: existingAnswer.correctMap || {},
      });
    } else {
      setAnswers({});
      setSubmitted(false);
      setResult(null);
    }
    setSaveError('');
    setHighlightBranch('none');
  }, [stage.id, existingAnswer]);

  const setAnswerValue = (key: string, value: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  // Count how many items are filled
  const getExpectedKeys = (): string[] => {
    if (stage.trueFalseItems) return stage.trueFalseItems.map((i) => i.id);
    if (stage.mcqItems) return stage.mcqItems.map((i) => i.id);
    if (stage.pythonBlanks) return stage.pythonBlanks.map((i) => i.id);
    if (stage.flowchartCases) {
      return stage.flowchartCases.flatMap((c) => c.inputFields.map((f) => f.key));
    }
    if (stage.loopRows) {
      return stage.loopRows.flatMap((r) => [
        `loop_${r.iValue}_a`,
        `loop_${r.iValue}_y`,
        `loop_${r.iValue}_out`,
      ]);
    }
    return [];
  };

  const expectedKeys = getExpectedKeys();
  const answeredCount = expectedKeys.filter((k) => {
    const v = answers[k];
    return v !== undefined && v.trim() !== '';
  }).length;
  const allAnswered = answeredCount === expectedKeys.length && expectedKeys.length > 0;

  const normalizeNumericText = (val: string) =>
    val
      .trim()
      .replace(/[،,]+/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\.0$/, '');

  const evaluateStage = () => {
    const correctMap: Record<string, boolean> = {};
    const cleanedAnswers: Record<string, string> = {};
    let correctCount = 0;

    if (stage.trueFalseItems) {
      stage.trueFalseItems.forEach((item) => {
        const val = answers[item.id] ?? '';
        cleanedAnswers[item.id] = val;
        const ok = val === String(item.correct);
        correctMap[item.id] = ok;
        if (ok) correctCount++;
      });
    } else if (stage.mcqItems) {
      stage.mcqItems.forEach((item) => {
        const val = answers[item.id] ?? '';
        cleanedAnswers[item.id] = val;
        const ok = val === item.correctOptionId;
        correctMap[item.id] = ok;
        if (ok) correctCount++;
      });
    } else if (stage.pythonBlanks) {
      stage.pythonBlanks.forEach((item) => {
        const val = (answers[item.id] ?? '').trim();
        cleanedAnswers[item.id] = val;
        const ok = val === item.correctValue;
        correctMap[item.id] = ok;
        if (ok) correctCount++;
      });
    } else if (stage.flowchartCases) {
      stage.flowchartCases.forEach((fc) => {
        fc.inputFields.forEach((field) => {
          const raw = answers[field.key] ?? '';
          cleanedAnswers[field.key] = raw.trim();
          const ok = normalizeNumericText(raw) === normalizeNumericText(field.expected);
          correctMap[field.key] = ok;
          if (ok) correctCount++;
        });
      });
    } else if (stage.loopRows) {
      stage.loopRows.forEach((row) => {
        const kA = `loop_${row.iValue}_a`;
        const kY = `loop_${row.iValue}_y`;
        const kOut = `loop_${row.iValue}_out`;

        const vA = (answers[kA] ?? '').trim();
        const vY = (answers[kY] ?? '').trim();
        const vOut = (answers[kOut] ?? '').trim();

        cleanedAnswers[kA] = vA;
        cleanedAnswers[kY] = vY;
        cleanedAnswers[kOut] = vOut;

        const okA = normalizeNumericText(vA) === row.expectedA;
        const okY =
          row.expectedY === '-'
            ? vY === '-' || vY === '—' || vY === ''
            : normalizeNumericText(vY) === '15';
        const okOut =
          row.expectedOutput === '-'
            ? vOut === '-' || vOut === '—' || vOut === ''
            : normalizeNumericText(vOut) === '75 15 15';

        correctMap[kA] = okA;
        correctMap[kY] = okY;
        correctMap[kOut] = okOut;
        if (okA) correctCount++;
        if (okY) correctCount++;
        if (okOut) correctCount++;
      });
    }

    const totalCount = expectedKeys.length;
    const score = correctCount * stage.pointsPerItem + stage.completionBonus;
    return { score, correctCount, totalCount, correctMap, cleanedAnswers };
  };

  const handleSubmit = async () => {
    setSaveError('');
    setSaving(true);
    const evaluated = evaluateStage();
    try {
      await onSubmitStage({
        stageId: stage.id,
        stageNumber: stage.stageNumber,
        score: evaluated.score,
        correctCount: evaluated.correctCount,
        totalCount: evaluated.totalCount,
        answersMap: evaluated.cleanedAnswers,
        correctMap: evaluated.correctMap,
      });
      setResult({
        score: evaluated.score,
        correctCount: evaluated.correctCount,
        totalCount: evaluated.totalCount,
        correctMap: evaluated.correctMap,
      });
      setSubmitted(true);

      // Trigger subtle joyful celebration if >= 60% correct
      if (evaluated.correctCount / evaluated.totalCount >= 0.6) {
        confetti({
          particleCount: 55,
          spread: 60,
          origin: { y: 0.72 },
          colors: ['#0F766E', '#0D9488', '#D97706', '#0284C7'],
        });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSaveError(
        err instanceof Error
          ? err.message
          : 'تعذر إرسال الإجابات للمعلمة حالياً. يرجى المحاولة مرة أخرى.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRetry = () => {
    setSubmitted(false);
    setResult(null);
    setHighlightBranch('none');
  };

  const nextStage = STAGES.find((s) => s.stageNumber === stage.stageNumber + 1);
  const maxStageScore =
    stage.totalItems * stage.pointsPerItem + stage.completionBonus;

  return (
    <div className="bg-canvas-grid min-h-[calc(100vh-4rem)] py-6 sm:py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-stage-in">
        {/* Stage Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            العودة إلى خريطة المراحل
          </button>

          <button
            onClick={onOpenPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            عرض الصفحة في الملف ({stage.textbookPage})
          </button>
        </div>

        {/* Stage Title Card */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
          <p className="text-xs font-medium text-[#0F766E] mb-1.5 tabular-nums">
            المرحلة {stage.stageNumber} من {STAGES.length} · {stage.textbookPage} · حتى {maxStageScore} نقطة
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
            {stage.questionTitle}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {stage.description}
          </p>

          {!submitted && (
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4 text-xs">
              <span className="text-slate-600 tabular-nums">
                تمت الإجابة على <strong className="text-slate-900">{answeredCount}</strong> من{' '}
                <strong className="text-slate-900">{expectedKeys.length}</strong> فقرة
              </span>
              <div className="w-36 sm:w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0F766E] rounded-full transition-all duration-200"
                  style={{
                    width: `${expectedKeys.length ? Math.round((answeredCount / expectedKeys.length) * 100) : 0}%`,
                  }}
                />
              </div>
            </div>
          )}
        </section>

        {/* Result Banner (after submit) */}
        {submitted && result && (
          <section className="bg-white border border-emerald-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  تم إرسال إجاباتكم وحفظها بنجاح للمعلمة
                </h2>
                <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
                  الإجابات الصحيحة:{' '}
                  <strong className="text-emerald-700">
                    {result.correctCount} / {result.totalCount}
                  </strong>{' '}
                  · النقاط المكتسبة:{' '}
                  <strong className="text-[#0F766E]">{result.score} نقطة</strong>{' '}
                  (تشمل مكافأة إتمام {stage.completionBonus} نقطة)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={handleRetry}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                إعادة المحاولة
              </button>
              {nextStage ? (
                <button
                  onClick={() => onNextStage(nextStage.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0D625B] transition-colors cursor-pointer"
                >
                  المرحلة التالية
                  <ArrowLeft className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={onBackToMap}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0D625B] transition-colors cursor-pointer"
                >
                  العودة للخريطة
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>
        )}

        {/* STAGE KIND 1: TRUE / FALSE */}
        {stage.kind === 'true-false' && stage.trueFalseItems && (
          <section className="space-y-3">
            {stage.trueFalseItems.map((item) => {
              const chosen = answers[item.id];
              const isCorrect = result?.correctMap[item.id];

              return (
                <article
                  key={item.id}
                  className={`bg-white border rounded-xl p-5 transition-colors ${
                    submitted
                      ? isCorrect
                        ? 'border-emerald-200'
                        : 'border-red-200'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <span className="font-mono text-xs font-semibold text-slate-400 pt-1 tabular-nums shrink-0">
                        {String(item.number).padStart(2, '0')}
                      </span>
                      <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                        {item.statement}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswerValue(item.id, 'true')}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors min-w-[92px] cursor-pointer disabled:cursor-default ${
                          chosen === 'true'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-emerald-50 hover:border-emerald-300'
                        }`}
                      >
                        صحيحة
                      </button>
                      <button
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswerValue(item.id, 'false')}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors min-w-[92px] cursor-pointer disabled:cursor-default ${
                          chosen === 'false'
                            ? 'bg-red-600 text-white border-red-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-red-50 hover:border-red-300'
                        }`}
                      >
                        خطأ
                      </button>
                    </div>
                  </div>

                  {submitted && (
                    <div
                      className={`mt-3 pt-3 border-t text-xs flex items-start gap-2 ${
                        isCorrect
                          ? 'border-emerald-100 text-emerald-800'
                          : 'border-red-100 text-red-800'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      )}
                      <span>
                        <strong>{isCorrect ? 'إجابة صحيحة.' : 'إجابة غير صحيحة.'}</strong>{' '}
                        {item.explanation}
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        )}

        {/* STAGE KIND 2: MULTIPLE CHOICE */}
        {stage.kind === 'mcq' && stage.mcqItems && (
          <section className="space-y-4">
            {stage.mcqItems.map((item) => {
              const chosen = answers[item.id];
              const isCorrect = result?.correctMap[item.id];

              return (
                <article
                  key={item.id}
                  className={`bg-white border rounded-2xl p-6 ${
                    submitted
                      ? isCorrect
                        ? 'border-emerald-200'
                        : 'border-red-200'
                      : 'border-slate-200'
                  }`}
                >
                  <p className="font-display text-base sm:text-lg font-bold text-slate-900 mb-4">
                    <span className="text-[#0F766E] ml-2 tabular-nums">{item.number}.</span>
                    {item.question}
                  </p>

                  <div className="grid grid-cols-1 gap-2.5">
                    {item.options.map((opt) => {
                      const isSelected = chosen === opt.id;
                      const isAnswer = opt.id === item.correctOptionId;
                      let stateClass =
                        'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                      if (submitted) {
                        if (isAnswer) {
                          stateClass = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                        } else if (isSelected && !isAnswer) {
                          stateClass = 'border-red-400 bg-red-50 text-red-900';
                        }
                      } else if (isSelected) {
                        stateClass = 'border-[#0F766E] bg-teal-50 text-slate-900';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswerValue(item.id, opt.id)}
                          className={`text-right px-4 py-3.5 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${stateClass}`}
                        >
                          <span>{opt.label}</span>
                          {submitted && isAnswer && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {submitted && isSelected && !isAnswer && (
                            <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <p
                      className={`mt-4 pt-3 border-t text-xs ${
                        isCorrect
                          ? 'border-emerald-100 text-emerald-800'
                          : 'border-red-100 text-red-800'
                      }`}
                    >
                      <strong>{isCorrect ? 'أحسنتِ!' : 'التوضيح:'}</strong> {item.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </section>
        )}

        {/* STAGE KIND 3: PYTHON BLANKS (Stage 5) */}
        {stage.kind === 'python-blanks' && stage.pythonBlanks && (
          <section className="space-y-5">
            {/* Reference Output Console from Textbook */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900 text-slate-100 rounded-xl p-5 font-mono text-xs sm:text-sm leading-relaxed" dir="ltr">
                <p className="text-slate-400 text-xs mb-2 font-sans text-right" dir="rtl">
                  الكود المرجعي (المدخلات: x = 6 , y = 3)
                </p>
                <pre className="whitespace-pre-wrap">{`x = int(input("من فضلك أدخل قيمة المتغير x:"))
y = int(input("من فضلك أدخل قيمة المتغير y:"))
___ = 0
if x ___ y:
    ___ = x ___ y
    print(___, ___, ___)
if x != ___ and y != ___:
    ___ = x ___ y
    y = x ___ y
    z = ___ + y
    print(___, ___, ___)`}</pre>
              </div>

              <div className="bg-sky-50 border border-sky-200 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-sky-800 mb-2">
                    نافذة المخرجات المتوقعة (كما في الكتاب ص 190)
                  </p>
                  <div className="bg-white border border-sky-200 rounded-lg p-4 text-sm font-medium text-slate-800 space-y-1">
                    <p>من فضلك أدخل قيمة المتغير x:</p>
                    <p className="font-mono text-sky-700 font-bold" dir="ltr">6</p>
                    <p>من فضلك أدخل قيمة المتغير y:</p>
                    <p className="font-mono text-sky-700 font-bold" dir="ltr">3</p>
                    <p className="font-mono text-slate-900 font-bold pt-1" dir="ltr">9 3 6</p>
                    <p className="font-mono text-slate-900 font-bold" dir="ltr">3 0 3</p>
                  </div>
                </div>
                <p className="text-xs text-sky-800 mt-3">
                  ملاحظة: في جدول التتبع تتغير القيم إلى (z=0) ثم (z=9) ثم (x=3، y=0، z=3).
                </p>
              </div>
            </div>

            {/* Interactive Blank Rows */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100">
              {stage.pythonBlanks.map((blank, index) => {
                const chosen = answers[blank.id] ?? '';
                const isCorrect = result?.correctMap[blank.id];
                return (
                  <div
                    key={blank.id}
                    className={`p-4 sm:p-5 ${
                      submitted
                        ? isCorrect
                          ? 'bg-emerald-50/40'
                          : 'bg-red-50/40'
                        : ''
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs text-slate-500">
                          فراغ {index + 1} · {blank.rowLabel}
                        </p>
                        <p
                          className="font-mono text-sm font-semibold text-slate-900"
                          dir="ltr"
                        >
                          {blank.codeTemplate}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {blank.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            disabled={submitted}
                            onClick={() => setAnswerValue(blank.id, opt)}
                            dir="ltr"
                            className={`px-3.5 py-1.5 rounded-lg font-mono text-sm font-semibold border transition-colors min-w-[44px] cursor-pointer disabled:cursor-default ${
                              chosen === opt
                                ? 'bg-[#0F766E] text-white border-[#0F766E]'
                                : 'bg-white text-slate-800 border-slate-300 hover:border-[#0F766E]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {submitted && (
                      <p
                        className={`mt-2.5 text-xs ${
                          isCorrect ? 'text-emerald-800' : 'text-red-800'
                        }`}
                      >
                        <strong>
                          {isCorrect
                            ? 'صحيح!'
                            : `الصحيح: (${blank.correctValue}).`}
                        </strong>{' '}
                        {blank.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* STAGE KIND 4: FLOWCHART (Stages 6 & 8) */}
        {stage.kind === 'flowchart' && stage.flowchartVariant && stage.flowchartCases && (
          <section className="space-y-6">
            <FlowchartDiagram
              variant={stage.flowchartVariant}
              highlightedBranch={highlightBranch}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {stage.flowchartCases.map((fc, idx) => {
                const branchKey = idx === 0 ? 'a' : 'b';
                const allCaseCorrect = fc.inputFields.every(
                  (f) => result?.correctMap[f.key]
                );

                return (
                  <article
                    key={fc.id}
                    className={`bg-white border rounded-2xl p-6 ${
                      submitted
                        ? allCaseCorrect
                          ? 'border-emerald-200'
                          : 'border-red-200'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          {fc.label}
                        </h3>
                        <p
                          className="font-mono text-sm font-semibold text-[#0284C7]"
                          dir="ltr"
                        >
                          {fc.inputSummary}
                        </p>
                      </div>
                      {submitted && (
                        <button
                          type="button"
                          onClick={() =>
                            setHighlightBranch(
                              highlightBranch === branchKey ? 'none' : branchKey
                            )
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          {highlightBranch === branchKey
                            ? 'إخفاء المسار'
                            : 'تتبع المسار'}
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      {fc.inputFields.map((field) => {
                        const ok = result?.correctMap[field.key];
                        return (
                          <div key={field.key}>
                            <label
                              htmlFor={field.key}
                              className="block text-xs font-medium text-slate-700 mb-1"
                            >
                              {field.label}
                            </label>
                            <input
                              id={field.key}
                              type="text"
                              dir="ltr"
                              disabled={submitted}
                              value={answers[field.key] ?? ''}
                              onChange={(e) => setAnswerValue(field.key, e.target.value)}
                              placeholder={field.placeholder}
                              className={`w-full px-3.5 py-2.5 rounded-lg border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 disabled:bg-slate-50 ${
                                submitted
                                  ? ok
                                    ? 'border-emerald-400 text-emerald-900'
                                    : 'border-red-400 text-red-900'
                                  : 'border-slate-300 text-slate-900'
                              }`}
                            />
                            {submitted && !ok && (
                              <p className="text-xs text-red-700 mt-1 tabular-nums">
                                القيمة الصحيحة: <strong dir="ltr">{field.expected}</strong>
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-700 space-y-1">
                        <p className="font-semibold text-slate-900">خطوات التتبع:</p>
                        {fc.traceSteps.map((step, sIdx) => (
                          <p key={sIdx} className="leading-relaxed">
                            {sIdx + 1}. {step}
                          </p>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* STAGE KIND 5: PYTHON FOR LOOP (Stage 7) */}
        {stage.kind === 'python-loop' && stage.loopRows && (
          <section className="space-y-5">
            <div className="bg-slate-900 text-slate-100 rounded-xl p-5 font-mono text-sm leading-relaxed" dir="ltr">
              <p className="text-slate-400 text-xs mb-2 font-sans text-right" dir="rtl">
                المقطع البرمجي (ص 192) — افترضي أن إدخال المتغير x هو دائماً الرقم 15
              </p>
              <pre>{`a = 0
for i in range(1, 6):
    x = int(input())   # دائما 15
    a = a + x
    if i % 5 == 0:
        y = a / 5
        print(a, x, y)`}</pre>
              <p className="text-xs text-amber-300 mt-2 font-sans text-right" dir="rtl">
                تلميح: اكتبي الشرطة (-) في الخانات التي لا يتغير فيها المتغير y أو لا يُطبع فيها ناتج.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[620px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                    <th className="py-3 px-4 text-center">i</th>
                    <th className="py-3 px-4 text-center">x (ثابت)</th>
                    <th className="py-3 px-4 text-center">قيمة a</th>
                    <th className="py-3 px-4 text-center">الشرط (i%5==0)</th>
                    <th className="py-3 px-4 text-center">قيمة y</th>
                    <th className="py-3 px-4 text-center">الناتج المطبوع</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stage.loopRows.map((row) => {
                    const kA = `loop_${row.iValue}_a`;
                    const kY = `loop_${row.iValue}_y`;
                    const kOut = `loop_${row.iValue}_out`;

                    return (
                      <tr key={row.iValue}>
                        <td className="py-3 px-4 text-center font-mono font-bold text-slate-900 tabular-nums">
                          {row.iValue}
                        </td>
                        <td className="py-3 px-4 text-center font-mono text-slate-500 tabular-nums">
                          15
                        </td>
                        <td className="py-3 px-3 text-center">
                          <input
                            type="text"
                            dir="ltr"
                            disabled={submitted}
                            value={answers[kA] ?? ''}
                            onChange={(e) => setAnswerValue(kA, e.target.value)}
                            placeholder="؟"
                            className={`w-24 text-center px-2 py-1.5 rounded-lg border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 ${
                              submitted
                                ? result?.correctMap[kA]
                                  ? 'border-emerald-400 bg-emerald-50'
                                  : 'border-red-400 bg-red-50'
                                : 'border-slate-300'
                            }`}
                          />
                          {submitted && !result?.correctMap[kA] && (
                            <p className="text-[11px] text-red-700 mt-1 font-mono">{row.expectedA}</p>
                          )}
                        </td>
                        <td className="py-3 px-4 text-center font-mono text-xs text-slate-600">
                          {row.expectedCond}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <input
                            type="text"
                            dir="ltr"
                            disabled={submitted}
                            value={answers[kY] ?? ''}
                            onChange={(e) => setAnswerValue(kY, e.target.value)}
                            placeholder="- أو رقم"
                            className={`w-24 text-center px-2 py-1.5 rounded-lg border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 ${
                              submitted
                                ? result?.correctMap[kY]
                                  ? 'border-emerald-400 bg-emerald-50'
                                  : 'border-red-400 bg-red-50'
                                : 'border-slate-300'
                            }`}
                          />
                          {submitted && !result?.correctMap[kY] && (
                            <p className="text-[11px] text-red-700 mt-1 font-mono">{row.expectedY}</p>
                          )}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <input
                            type="text"
                            dir="ltr"
                            disabled={submitted}
                            value={answers[kOut] ?? ''}
                            onChange={(e) => setAnswerValue(kOut, e.target.value)}
                            placeholder="- أو 75 15 15"
                            className={`w-36 text-center px-2 py-1.5 rounded-lg border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 ${
                              submitted
                                ? result?.correctMap[kOut]
                                  ? 'border-emerald-400 bg-emerald-50'
                                  : 'border-red-400 bg-red-50'
                                : 'border-slate-300'
                            }`}
                          />
                          {submitted && !result?.correctMap[kOut] && (
                            <p className="text-[11px] text-red-700 mt-1 font-mono">{row.expectedOutput}</p>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Submission Footer */}
        {!submitted && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-slate-600">
              {allAnswered ? (
                <span className="text-emerald-700 font-medium">
                  أكملتن جميع فقرات هذه المرحلة، يمكنكن الإرسال الآن.
                </span>
              ) : (
                <span className="tabular-nums">
                  متبقٍ {expectedKeys.length - answeredCount} فقرة — يُفضل الإجابة على الجميع قبل الإرسال.
                </span>
              )}
              {saveError && (
                <p className="text-xs text-red-600 font-medium mt-1" role="alert">
                  {saveError}
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={saving || answeredCount === 0}
              onClick={handleSubmit}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0F766E] text-white text-sm font-bold hover:bg-[#0D625B] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              {saving ? 'جاري الإرسال للمعلمة...' : 'إرسال الإجابات للمعلمة'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
