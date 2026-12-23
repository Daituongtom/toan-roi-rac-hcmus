import { useState } from 'react';
import { AlertTriangle, Lightbulb, ClipboardCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { CHEATSHEET_SECTIONS } from '../data/cheatsheetData.js';
import { MathBlock, RichMathText } from '../components/MathTex.jsx';

export function CheatsheetPage() {
  const [activeId, setActiveId] = useState(CHEATSHEET_SECTIONS[0].id);
  const [showTips, setShowTips] = useState(true);
  const [showTemplate, setShowTemplate] = useState(true);

  const section = CHEATSHEET_SECTIONS.find((s) => s.id === activeId) || CHEATSHEET_SECTIONS[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            Cheatsheet & Khuôn trình bày tự luận
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
            Chỉ giữ công thức cốt lõi, khuôn trình bày chuẩn chấm thi và bẫy hay sai.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setShowTips((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold cursor-pointer ${
              showTips
                ? 'border-indigo-300 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                : 'border-slate-300 dark:border-zinc-700 text-slate-600 dark:text-zinc-400'
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            Mẹo nhanh
          </button>
          <button
            type="button"
            onClick={() => setShowTemplate((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold cursor-pointer ${
              showTemplate
                ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-300 dark:border-zinc-700 text-slate-600 dark:text-zinc-400'
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Khuôn trình bày
          </button>
        </div>
      </div>

      {/* Chapter tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-zinc-800 pb-3">
        {CHEATSHEET_SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveId(s.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              activeId === s.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            {s.tabLabel}
          </button>
        ))}
      </div>

      {/* Section header */}
      <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-zinc-50">
            <RichMathText text={section.title} />
          </h2>
          <span className="rounded-full bg-slate-100 dark:bg-zinc-800 px-3 py-1 text-xs font-bold text-slate-700 dark:text-zinc-300">
            Trọng số: {section.weight}
          </span>
        </div>

        <div className="space-y-4">
          {section.blocks.map((block, bIdx) => (
            <div
              key={bIdx}
              className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/60 dark:bg-zinc-950/60 p-4 space-y-3"
            >
              <h3 className="text-sm font-bold text-indigo-700 dark:text-indigo-400">
                <RichMathText text={block.heading} />
              </h3>

              <div className="space-y-2.5">
                {block.formulas.map((f, fIdx) => (
                  <div
                    key={fIdx}
                    className="rounded-lg border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3"
                  >
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 mb-1">
                      <RichMathText text={f.label} />
                    </div>
                    <MathBlock tex={f.latex} className="text-sm sm:text-base" />
                  </div>
                ))}
              </div>

              {showTips && block.tip && (
                <div className="flex items-start gap-2 rounded-lg border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                  <Lightbulb className="h-4 w-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                  <RichMathText text={block.tip} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Presentation Template */}
      {showTemplate && (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
              <ClipboardCheck className="h-4 w-4" />
              Khuôn trình bày tự luận chuẩn chấm thi
            </div>
            <button
              type="button"
              onClick={() => setShowTemplate(false)}
              className="text-emerald-700 dark:text-emerald-400 cursor-pointer"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
          </div>
          <ol className="space-y-2">
            {section.templateSteps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                  {i + 1}
                </span>
                <span className="leading-relaxed">
                  <RichMathText text={step} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {!showTemplate && (
        <button
          type="button"
          onClick={() => setShowTemplate(true)}
          className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-300 dark:border-emerald-800 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 cursor-pointer"
        >
          <ChevronDown className="h-3.5 w-3.5" />
          Hiện khuôn trình bày chuẩn
        </button>
      )}

      {/* Red Traps Box */}
      <div className="rounded-2xl border border-rose-300 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 p-4 sm:p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-bold text-rose-800 dark:text-rose-300">
          <AlertTriangle className="h-4 w-4" />
          Bẫy hay mất điểm ({section.tabLabel})
        </div>
        <ul className="space-y-1.5">
          {section.traps.map((t, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-xs sm:text-sm text-rose-900 dark:text-rose-200"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
              <RichMathText text={t} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
