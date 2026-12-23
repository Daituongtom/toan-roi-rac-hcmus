import { useState } from 'react';
import { Shuffle, BookOpen, FileText } from 'lucide-react';
import { REAL_EXAMS, EXERCISE_BANK } from '../data/examData.js';
import { generateRandomExam } from '../math/examGenerator.js';
import { ExamTimer } from '../components/ExamTimer.jsx';
import { StepReveal } from '../components/StepReveal.jsx';
import { MathBlock, RichMathText } from '../components/MathTex.jsx';

export function ExamsPage() {
  const [view, setView] = useState('exams'); // 'exams' | 'bank'
  const [selectedExamId, setSelectedExamId] = useState(REAL_EXAMS[0].id);
  const [generatedExam, setGeneratedExam] = useState(null);
  const [chapterFilter, setChapterFilter] = useState('all');

  const allExams = generatedExam ? [...REAL_EXAMS, generatedExam] : REAL_EXAMS;
  const activeExam = allExams.find((e) => e.id === selectedExamId) || REAL_EXAMS[0];

  const handleGenerate = () => {
    const newExam = generateRandomExam();
    setGeneratedExam(newExam);
    setSelectedExamId(newExam.id);
    setView('exams');
  };

  const filteredExercises =
    chapterFilter === 'all'
      ? EXERCISE_BANK
      : EXERCISE_BANK.filter((ex) => ex.chapter === Number(chapterFilter));

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            Phòng Thi Thử & Kho Bài Tập Chuẩn
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
            2 đề thi thật đã kiểm chứng từng phép tính, sinh đề ngẫu nhiên không giới hạn và 19 bài chốt trọng tâm.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 active:scale-[0.98] transition cursor-pointer shrink-0"
        >
          <Shuffle className="h-4 w-4" />
          Sinh Đề Ngẫu Nhiên Mới
        </button>
      </div>

      {/* Sub-view switch */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-zinc-800 pb-3">
        <button
          type="button"
          onClick={() => setView('exams')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
            view === 'exams'
              ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300'
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          Phòng Thi Thử 90 Phút ({allExams.length} đề)
        </button>
        <button
          type="button"
          onClick={() => setView('bank')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
            view === 'bank'
              ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Kho Bài Tập Chốt Theo Dạng ({EXERCISE_BANK.length} bài)
        </button>
      </div>

      {view === 'exams' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-7 flex flex-wrap gap-2">
              {allExams.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedExamId(ex.id)}
                  className={`rounded-xl border px-3.5 py-2 text-left text-xs transition cursor-pointer ${
                    selectedExamId === ex.id
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200 font-bold'
                      : 'border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <div>{ex.name}</div>
                  {ex.isGenerated && (
                    <span className="mt-0.5 inline-block text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      Đề tự sinh mới
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="lg:col-span-5">
              <ExamTimer compact />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-zinc-50">
              {activeExam.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              <RichMathText text={activeExam.subtitle} />
            </p>

            <div className="mt-4 space-y-5">
              {activeExam.questions.map((q) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/60 dark:bg-zinc-950/50 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-zinc-50">
                      <RichMathText text={q.title} />
                    </h3>
                    <span className="rounded-full bg-indigo-100 dark:bg-indigo-950 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                      Chương {q.chapter}
                    </span>
                  </div>
                  {q.promptText && (
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 mb-1">
                      <RichMathText text={q.promptText} />
                    </p>
                  )}
                  <MathBlock tex={q.promptLatex} className="text-sm sm:text-[15px]" />

                  <StepReveal
                    key={q.id}
                    steps={q.steps}
                    finalLatex={q.finalLatex}
                    note={q.note}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: `Tất cả (${EXERCISE_BANK.length})` },
              { id: '4', label: 'Chương 4 (Đệ quy)' },
              { id: '5', label: 'Chương 5 (Số nguyên)' },
              { id: '6', label: 'Chương 6 (Hasse)' },
              { id: '7', label: 'Chương 7 (Karnaugh)' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setChapterFilter(f.id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                  chapterFilter === f.id
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {filteredExercises.map((ex) => (
              <div
                key={ex.id}
                className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4"
              >
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="rounded bg-indigo-100 dark:bg-indigo-950 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                    Ch.{ex.chapter}
                  </span>
                  <span className="rounded bg-slate-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-zinc-300">
                    <RichMathText text={ex.group} />
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50">
                    <RichMathText text={ex.title} />
                  </h3>
                </div>
                <MathBlock tex={ex.promptLatex} className="text-sm" />
                <div className="mt-1 text-[11px] text-slate-400 dark:text-zinc-500">
                  Mở từng bước để đối chiếu (tự giải ra giấy trước nhé):
                </div>
                <StepReveal
                  key={ex.id}
                  steps={ex.steps}
                  finalLatex={ex.answerLatex}
                  compact
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
