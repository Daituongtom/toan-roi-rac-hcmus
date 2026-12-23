import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const DEFAULT_SECONDS = 90 * 60;

export function ExamTimer({ compact = false }) {
  const [secondsLeft, setSecondsLeft] = useLocalStorage('trr-exam-timer-sec', DEFAULT_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft, setSecondsLeft]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const pct = Math.max(0, Math.min(100, (secondsLeft / DEFAULT_SECONDS) * 100));
  const isUrgent = secondsLeft <= 10 * 60;

  return (
    <div
      className={`rounded-2xl border ${
        isUrgent
          ? 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30'
          : 'border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
      } ${compact ? 'p-3' : 'p-4'}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              isUrgent
                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
            }`}
          >
            <Timer className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-zinc-400">
              Đồng hồ phòng thi (90 phút)
            </div>
            <div
              className={`font-mono text-2xl font-bold leading-tight tabular-nums ${
                isUrgent ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-zinc-50'
              }`}
            >
              {formatted}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition cursor-pointer ${
              running
                ? 'bg-amber-600 hover:bg-amber-700'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {running ? 'Tạm dừng' : 'Bắt đầu'}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(DEFAULT_SECONDS);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
            title="Đặt lại 90 phút"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            90p
          </button>
        </div>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isUrgent ? 'bg-rose-500' : 'bg-indigo-600 dark:bg-indigo-500'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
