import { useState } from 'react';
import { Eye, EyeOff, ChevronRight, CheckCircle2 } from 'lucide-react';
import { MathBlock, MathInline, RichMathText } from './MathTex.jsx';
import { HasseSvg } from './HasseSvg.jsx';
import { KarnaughGrid } from './KarnaughGrid.jsx';
import { solveKarnaugh } from '../math/karnaugh.js';

export function StepReveal({ steps = [], finalLatex = '', note = '', compact = false }) {
  const [revealedCount, setRevealedCount] = useState(0);

  const total = steps.length;
  const allShown = revealedCount >= total;

  return (
    <div className="mt-3 space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        {!allShown && (
          <button
            type="button"
            onClick={() => setRevealedCount((c) => Math.min(total, c + 1))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 active:scale-[0.98] transition cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
            {revealedCount === 0 ? 'Hiện bước 1' : `Hiện bước ${revealedCount + 1}/${total}`}
          </button>
        )}
        <button
          type="button"
          onClick={() => setRevealedCount(allShown ? 0 : total)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
        >
          {allShown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {allShown ? 'Ẩn lời giải' : 'Hiện tất cả'}
        </button>
        <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
          Đã mở {revealedCount}/{total} bước
        </span>
      </div>

      {revealedCount > 0 && (
        <div className="space-y-2.5 rounded-xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20 p-3 sm:p-4">
          {steps.slice(0, revealedCount).map((st, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-3"
            >
              <div className="mb-1 text-xs font-bold text-indigo-700 dark:text-indigo-400">
                <RichMathText text={st.label} />
              </div>
              {st.latex && <MathBlock tex={st.latex} className="text-sm sm:text-[15px]" />}
              {st.hasseElements && (
                <div className="mt-2">
                  <HasseSvg elements={st.hasseElements} mode="view" compact />
                </div>
              )}
              {st.karnaughMinterms && (
                <div className="mt-2">
                  <KarnaughGrid
                    minterms={st.karnaughMinterms}
                    primeImplicants={solveKarnaugh(st.karnaughMinterms).primeImplicants}
                    mode="view"
                    compact
                  />
                </div>
              )}
            </div>
          ))}

          {allShown && finalLatex && (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 text-sm">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="font-bold text-emerald-800 dark:text-emerald-300">Đáp số:</span>
              <div className="math-scroll text-emerald-900 dark:text-emerald-100">
                <MathInline tex={finalLatex} />
              </div>
            </div>
          )}

          {allShown && note && !compact && (
            <p className="rounded-lg border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
              <RichMathText text={note} />
            </p>
          )}
        </div>
      )}
    </div>
  );
}
