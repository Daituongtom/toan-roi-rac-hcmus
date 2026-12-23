import { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Flame } from 'lucide-react';
import { generateQuizQuestion } from '../math/quizGenerator.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { RichMathText } from '../components/MathTex.jsx';

const INIT_STATS = {
  4: { right: 0, wrong: 0 },
  5: { right: 0, wrong: 0 },
  6: { right: 0, wrong: 0 },
  7: { right: 0, wrong: 0 },
};

export function QuizPage() {
  const [chapterFilter, setChapterFilter] = useState('all');
  const [question, setQuestion] = useState(() => generateQuizQuestion('all'));
  const [pickedIndex, setPickedIndex] = useState(null);
  const [streak, setStreak] = useState(0);
  const [stats, setStats] = useLocalStorage('trr-quiz-stats', INIT_STATS);

  const loadNext = (filter = chapterFilter) => {
    setQuestion(generateQuizQuestion(filter));
    setPickedIndex(null);
  };

  const handleFilterChange = (f) => {
    setChapterFilter(f);
    loadNext(f);
  };

  const handleAnswer = (idx) => {
    if (pickedIndex !== null) return;
    setPickedIndex(idx);
    const isCorrect = idx === question.correctIndex;
    setStreak((s) => (isCorrect ? s + 1 : 0));
    setStats((prev) => {
      const ch = question.chapter;
      const cur = prev[ch] || { right: 0, wrong: 0 };
      return {
        ...prev,
        [ch]: {
          right: cur.right + (isCorrect ? 1 : 0),
          wrong: cur.wrong + (isCorrect ? 0 : 1),
        },
      };
    });
  };

  const totalRight = Object.values(stats).reduce((s, c) => s + c.right, 0);
  const totalWrong = Object.values(stats).reduce((s, c) => s + c.wrong, 0);
  const totalAll = totalRight + totalWrong;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            Drill Phản Xạ Nhanh (Trị Bẫy)
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
            Câu hỏi sinh ngẫu nhiên xoáy thẳng vào lỗi hay mất điểm ở cả 4 chương.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-900 px-3 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">
            <Flame className="h-3.5 w-3.5" />
            Chuỗi đúng: {streak}
          </div>
          <button
            type="button"
            onClick={() => {
              setStats(INIT_STATS);
              setStreak(0);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-zinc-700 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-zinc-300 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Đặt lại
          </button>
        </div>
      </div>

      {/* Stats per chapter */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">Tổng tỷ lệ</div>
          <div className="font-mono text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
            {totalAll ? `${Math.round((totalRight / totalAll) * 100)}%` : '0%'}
          </div>
          <div className="text-[10px] text-slate-400">
            {totalRight} đúng / {totalWrong} sai
          </div>
        </div>
        {[4, 5, 6, 7].map((ch) => {
          const st = stats[ch] || { right: 0, wrong: 0 };
          const sum = st.right + st.wrong;
          const pct = sum ? Math.round((st.right / sum) * 100) : null;
          return (
            <div
              key={ch}
              className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3"
            >
              <div className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                Chương {ch}
              </div>
              <div className="font-mono text-lg font-bold text-slate-900 dark:text-zinc-100">
                {pct !== null ? `${pct}%` : '-'}
              </div>
              <div className="text-[10px] text-slate-400">
                {st.right} đúng / {st.wrong} sai
              </div>
            </div>
          );
        })}
      </div>

      {/* Chapter filter */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'all', label: 'Tất cả 4 chương' },
          { id: '4', label: 'Chương 4' },
          { id: '5', label: 'Chương 5' },
          { id: '6', label: 'Chương 6' },
          { id: '7', label: 'Chương 7' },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => handleFilterChange(f.id)}
            className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
              chapterFilter === f.id
                ? 'bg-rose-600 text-white'
                : 'border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-indigo-100 dark:bg-indigo-950 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
            Chương {question.chapter}
          </span>
          <span className="rounded-md bg-rose-100 dark:bg-rose-950 px-2 py-0.5 text-[11px] font-bold text-rose-700 dark:text-rose-300">
            <RichMathText text={question.tag} />
          </span>
        </div>

        <div className="text-base sm:text-lg font-semibold leading-relaxed text-slate-900 dark:text-zinc-50">
          <RichMathText text={question.prompt} />
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {question.options.map((opt, idx) => {
            const answered = pickedIndex !== null;
            const isCorrect = idx === question.correctIndex;
            const isPicked = idx === pickedIndex;

            let cls =
              'border-slate-200 dark:border-zinc-700 bg-slate-50/70 dark:bg-zinc-950/60 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30';
            if (answered) {
              if (isCorrect) {
                cls =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100';
              } else if (isPicked) {
                cls =
                  'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100';
              } else {
                cls =
                  'border-slate-200 dark:border-zinc-800 bg-slate-50/40 dark:bg-zinc-950/30 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={answered}
                onClick={() => handleAnswer(idx)}
                className={`w-full flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                  answered ? 'cursor-default' : 'cursor-pointer'
                } ${cls}`}
              >
                <div className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-700 font-mono text-xs font-bold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <div className="pt-0.5">
                    <RichMathText text={opt} />
                  </div>
                </div>
                {answered && isCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                )}
                {answered && isPicked && !isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
              </button>
            );
          })}
        </div>

        {pickedIndex !== null && (
          <div className="space-y-3 pt-1">
            <div
              className={`rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed ${
                pickedIndex === question.correctIndex
                  ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-100'
                  : 'border-rose-200 dark:border-rose-900 bg-rose-50/60 dark:bg-rose-950/30 text-rose-900 dark:text-rose-100'
              }`}
            >
              <div className="font-bold mb-1">
                {pickedIndex === question.correctIndex
                  ? 'Chính xác! Né bẫy mượt.'
                  : 'Dính bẫy rồi! Giải thích nhanh:'}
              </div>
              <RichMathText text={question.explanation} />
            </div>

            <button
              type="button"
              onClick={() => loadNext()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 transition cursor-pointer"
            >
              Câu tiếp theo
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
