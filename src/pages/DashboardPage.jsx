import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Clock,
  Target,
  FlaskConical,
  FileText,
  Zap,
} from 'lucide-react';
import { CHAPTER_META, DEADLY_TRAPS, SPRINT_ROADMAP } from '../data/cheatsheetData.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { ExamTimer } from '../components/ExamTimer.jsx';
import { MathBlock, RichMathText } from '../components/MathTex.jsx';

export function DashboardPage({ onNavigate }) {
  const [checkedMilestones, setCheckedMilestones] = useLocalStorage('trr-milestones', {});
  const [checkedSprint, setCheckedSprint] = useLocalStorage('trr-sprint', {});
  const [openTrapId, setOpenTrapId] = useState(DEADLY_TRAPS[0].id);

  const toggleMilestone = (id) => {
    setCheckedMilestones((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSprint = (id) => {
    setCheckedSprint((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalMilestones = CHAPTER_META.reduce((s, ch) => s + ch.milestones.length, 0);
  const doneMilestones = CHAPTER_META.reduce(
    (s, ch) => s + ch.milestones.filter((m) => checkedMilestones[m.id]).length,
    0
  );
  const overallPct = Math.round((doneMilestones / totalMilestones) * 100);

  const colorMap = {
    indigo: {
      bar: 'bg-indigo-600 dark:bg-indigo-500',
      badge: 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300',
      border: 'border-indigo-200 dark:border-indigo-900/60',
    },
    sky: {
      bar: 'bg-sky-600 dark:bg-sky-500',
      badge: 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300',
      border: 'border-sky-200 dark:border-sky-900/60',
    },
    emerald: {
      bar: 'bg-emerald-600 dark:bg-emerald-500',
      badge: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-200 dark:border-emerald-900/60',
    },
    amber: {
      bar: 'bg-amber-500 dark:bg-amber-400',
      badge: 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300',
      border: 'border-amber-200 dark:border-amber-900/60',
    },
  };

  return (
    <div className="space-y-6">
      {/* Hero overview */}
      <div className="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-900 px-3 py-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
              <Target className="h-3.5 w-3.5" />
              Mục tiêu: Trên 8,2 / 10 (Toán rời rạc TH, ĐH KHTN ĐHQG-HCM)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
              Ôn thi cuối kỳ 90 phút không tài liệu
            </h1>
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              Tập trung đúng 4 chương trọng tâm (Ch.4, Ch.5, Ch.6, Ch.7), khuôn trình bày tự luận chuẩn chấm thi, 4 phòng lab chạy thuật toán thật và kho đề thi gốc đã kiểm chứng từng phép tính.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('labs')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 transition cursor-pointer"
              >
                <FlaskConical className="h-4 w-4" />
                Mở 4 Phòng Lab
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-2 text-xs font-bold text-slate-800 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                Phòng Thi Thử 90p
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 px-4 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950/60 transition cursor-pointer"
              >
                <Zap className="h-4 w-4" />
                Drill Trị Bẫy
              </button>
            </div>
          </div>

          <div className="lg:w-72 shrink-0 space-y-3">
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 p-4">
              <div className="flex items-end justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                  Tiến độ tổng 4 chương
                </span>
                <span className="font-mono text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  {overallPct}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
                <div
                  className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] text-slate-500 dark:text-zinc-400">
                Đã hoàn thành {doneMilestones}/{totalMilestones} mốc (tự lưu trình duyệt)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Chapter progress cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CHAPTER_META.map((ch) => {
          const done = ch.milestones.filter((m) => checkedMilestones[m.id]).length;
          const pct = Math.round((done / ch.milestones.length) * 100);
          const styles = colorMap[ch.color];

          return (
            <div
              key={ch.id}
              className={`rounded-2xl border ${styles.border} bg-white dark:bg-zinc-900 p-4 flex flex-col`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${styles.badge}`}>
                      {ch.code}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                      {ch.weight}
                    </span>
                  </div>
                  <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-zinc-50">
                    {ch.title}
                  </h2>
                </div>
                <span className="font-mono text-sm font-bold text-slate-700 dark:text-zinc-300">
                  {pct}%
                </span>
              </div>

              <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                <RichMathText text={ch.summary} />
              </p>

              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${styles.bar}`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <ul className="mt-3 space-y-1.5 flex-1">
                {ch.milestones.map((m) => {
                  const isDone = !!checkedMilestones[m.id];
                  return (
                    <li key={m.id}>
                      <button
                        type="button"
                        onClick={() => toggleMilestone(m.id)}
                        className="w-full flex items-start gap-2 rounded-lg px-2 py-1 text-left text-xs hover:bg-slate-50 dark:hover:bg-zinc-800/60 transition cursor-pointer"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle className="h-4 w-4 shrink-0 mt-0.5 text-slate-300 dark:text-zinc-600" />
                        )}
                        <span
                          className={
                            isDone
                              ? 'line-through text-slate-400 dark:text-zinc-500'
                              : 'text-slate-700 dark:text-zinc-200'
                          }
                        >
                          <RichMathText text={m.label} />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Deadly traps checklist */}
      <div className="rounded-2xl border border-rose-200 dark:border-rose-900/70 bg-white dark:bg-zinc-900 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-zinc-50">
                Checklist Bẫy Chết Người (6 lỗi hay mất điểm nhất)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                Đọc nhanh 2 phút trước khi bước vào phòng thi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            Luyện phản xạ ngay <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          {DEADLY_TRAPS.map((trap) => {
            const isOpen = openTrapId === trap.id;
            return (
              <div
                key={trap.id}
                className="overflow-hidden rounded-xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20"
              >
                <button
                  type="button"
                  onClick={() => setOpenTrapId(isOpen ? null : trap.id)}
                  className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="shrink-0 rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {trap.chapter}
                    </span>
                    <span className="text-sm font-bold text-rose-900 dark:text-rose-200">
                      <RichMathText text={trap.title} />
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-rose-500" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-rose-500" />
                  )}
                </button>
                {isOpen && (
                  <div className="border-t border-rose-200/60 dark:border-rose-900/50 bg-white dark:bg-zinc-900/80 px-3.5 py-3 space-y-1.5">
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                      <RichMathText text={trap.detail} />
                    </p>
                    <MathBlock tex={trap.latex} className="text-sm" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5-hour Sprint Roadmap + Exam Timer */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <div className="xl:col-span-8 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-zinc-50">
              Lộ trình cấp tốc 5 tiếng (trước giờ thi)
            </h2>
          </div>

          <div className="space-y-3">
            {SPRINT_ROADMAP.map((block) => (
              <div
                key={block.id}
                className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-950/60 p-3.5"
              >
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="rounded-md bg-indigo-600 px-2 py-0.5 text-[11px] font-bold text-white">
                    {block.slot}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">
                    {block.chapter}
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-zinc-100">
                    <RichMathText text={block.title} />
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {block.tasks.map((task, tIdx) => {
                    const tid = `${block.id}-${tIdx}`;
                    const done = !!checkedSprint[tid];
                    return (
                      <li key={tid}>
                        <button
                          type="button"
                          onClick={() => toggleSprint(tid)}
                          className="w-full flex items-start gap-2 text-left text-xs cursor-pointer"
                        >
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 mt-0.5 text-slate-300 dark:text-zinc-600" />
                          )}
                          <span
                            className={
                              done
                                ? 'line-through text-slate-400 dark:text-zinc-500'
                                : 'text-slate-700 dark:text-zinc-200'
                            }
                          >
                            <RichMathText text={task} />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-4 space-y-4">
          <ExamTimer />
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50">
              Cơ cấu điểm chuẩn 90 phút
            </h3>
            <div className="space-y-2 text-xs">
              {[
                { ch: 'Chương 4 (Đệ quy)', pt: '1,5 đ', w: '15%', bar: 'bg-indigo-600' },
                { ch: 'Chương 5 (Số nguyên)', pt: '3,5 đ', w: '35%', bar: 'bg-sky-600' },
                { ch: 'Chương 6 (Quan hệ & Hasse)', pt: '3,0 đ', w: '30%', bar: 'bg-emerald-600' },
                { ch: 'Chương 7 (Karnaugh)', pt: '2,0 đ', w: '20%', bar: 'bg-amber-500' },
              ].map((item) => (
                <div key={item.ch}>
                  <div className="flex justify-between font-medium text-slate-700 dark:text-zinc-300 mb-0.5">
                    <span>{item.ch}</span>
                    <span className="font-mono font-bold">{item.pt}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                    <div className={`h-full rounded-full ${item.bar}`} style={{ width: item.w }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
