import { GRAY, cellToMinterm, mintermToBits } from '../math/karnaugh.js';

const LOOP_STYLES = [
  { border: 'border-rose-500', bg: 'bg-rose-500/10', badge: 'bg-rose-500 text-white', hatch: 'hatch-0' },
  { border: 'border-sky-500', bg: 'bg-sky-500/10', badge: 'bg-sky-500 text-white', hatch: 'hatch-1' },
  { border: 'border-emerald-500', bg: 'bg-emerald-500/10', badge: 'bg-emerald-500 text-white', hatch: 'hatch-2' },
  { border: 'border-amber-500', bg: 'bg-amber-500/10', badge: 'bg-amber-500 text-slate-950', hatch: 'hatch-3' },
  { border: 'border-purple-500', bg: 'bg-purple-500/10', badge: 'bg-purple-500 text-white', hatch: 'hatch-4' },
  { border: 'border-pink-500', bg: 'bg-pink-500/10', badge: 'bg-pink-500 text-white', hatch: 'hatch-5' },
];

export function getLoopStyle(idx) {
  return LOOP_STYLES[idx % LOOP_STYLES.length];
}

// 4x4 Gray-code Karnaugh map with wrap-around loop overlays & hatching.
export function KarnaughGrid({
  minterms = [],
  primeImplicants = [],
  activePIId = null,
  showLoops = true,
  mode = 'edit', // 'edit' | 'practice' | 'view'
  selectedCells = [],
  badCells = [],
  onCellClick,
  compact = false,
}) {
  const onesSet = new Set(minterms);
  const selectedSet = new Set(selectedCells);
  const badSet = new Set(badCells);

  const visiblePIs = showLoops
    ? activePIId
      ? primeImplicants.filter((pi) => pi.id === activePIId)
      : primeImplicants
    : [];

  const cellSize = compact ? 'h-11 w-12 sm:h-12 sm:w-14' : 'h-14 w-16 sm:h-16 sm:w-20';

  return (
    <div className="w-full overflow-x-auto">
      <div className="inline-block min-w-max rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 sm:p-4">
        <div className="flex items-end mb-1.5">
          <div
            className={`${compact ? 'w-12' : 'w-14'} pr-2 text-right font-mono text-[11px] font-bold text-slate-500 dark:text-zinc-400`}
          >
            xy \ zt
          </div>
          <div className="grid grid-cols-4 gap-0">
            {GRAY.map((colCode) => (
              <div
                key={colCode}
                className={`${compact ? 'w-12 sm:w-14' : 'w-16 sm:w-20'} text-center font-mono text-xs font-bold tracking-wider text-indigo-600 dark:text-indigo-400`}
              >
                {colCode}
              </div>
            ))}
          </div>
        </div>

        <div className="flex">
          {/* Row Gray labels */}
          <div className="flex flex-col">
            {GRAY.map((rowCode) => (
              <div
                key={rowCode}
                className={`${compact ? 'h-11 sm:h-12 w-12' : 'h-14 sm:h-16 w-14'} flex items-center justify-end pr-2 font-mono text-xs font-bold tracking-wider text-indigo-600 dark:text-indigo-400`}
              >
                {rowCode}
              </div>
            ))}
          </div>

          {/* 4x4 Grid + Loop overlay layer */}
          <div className="relative grid grid-cols-4 border border-slate-300 dark:border-zinc-700 rounded-lg overflow-hidden bg-slate-50/70 dark:bg-zinc-950/60">
            {GRAY.map((_, r) =>
              GRAY.map((__, c) => {
                const m = cellToMinterm(r, c);
                const val = onesSet.has(m) ? 1 : 0;
                const isSelected = selectedSet.has(m);
                const isBad = badSet.has(m);
                const bits = mintermToBits(m);

                // Hatching class for first matching visible PI (only when hovering or few loops)
                const matchedPI = visiblePIs.find((pi) => pi.cells.includes(m));
                const hatchClass =
                  matchedPI && (activePIId === matchedPI.id || showLoops)
                    ? getLoopStyle(matchedPI.colorIndex ?? 0).hatch
                    : '';

                return (
                  <button
                    key={m}
                    type="button"
                    disabled={mode === 'view'}
                    onClick={() => onCellClick && onCellClick(m)}
                    className={`relative ${cellSize} flex flex-col items-center justify-center border border-slate-200/90 dark:border-zinc-800 transition-all select-none ${
                      mode !== 'view'
                        ? 'cursor-pointer hover:bg-indigo-50/80 dark:hover:bg-indigo-950/40'
                        : 'cursor-default'
                    } ${
                      isBad
                        ? 'bg-rose-200/80 dark:bg-rose-900/60 ring-2 ring-inset ring-rose-600'
                        : isSelected
                          ? 'bg-indigo-200/80 dark:bg-indigo-900/60 ring-2 ring-inset ring-indigo-600 dark:ring-indigo-400'
                          : hatchClass
                    }`}
                  >
                    <span
                      className={`text-lg sm:text-xl font-bold leading-none ${
                        val === 1
                          ? 'text-slate-900 dark:text-zinc-50'
                          : 'text-slate-400/70 dark:text-zinc-600'
                      }`}
                    >
                      {val}
                    </span>
                    <span className="mt-0.5 font-mono text-[9px] text-slate-400 dark:text-zinc-500">
                      {bits}
                    </span>
                  </button>
                );
              })
            )}

            {/* Prime Implicant rounded frame overlays */}
            {visiblePIs.map((pi, listIdx) => {
              const st = getLoopStyle(pi.colorIndex ?? listIdx);
              const inset = activePIId === pi.id ? 2 : 3 + (listIdx % 3) * 3;
              return pi.visualRects.map((rect, rIdx) => {
                const topPct = rect.rStart * 25;
                const heightPct = rect.rLen * 25;
                const leftPct = rect.cStart * 25;
                const widthPct = rect.cLen * 25;

                // Open the border on wrapped edges to visually signal toroidal wrap-around!
                const borderTop = rect.wrapTop ? 'border-t-0' : 'border-t-2';
                const borderBottom = rect.wrapBottom ? 'border-b-0' : 'border-b-2';
                const borderLeft = rect.wrapLeft ? 'border-l-0' : 'border-l-2';
                const borderRight = rect.wrapRight ? 'border-r-0' : 'border-r-2';
                const radiusClass =
                  rect.wrapTop || rect.wrapBottom || rect.wrapLeft || rect.wrapRight
                    ? 'rounded-sm'
                    : 'rounded-lg';

                return (
                  <div
                    key={`${pi.id}-${rIdx}`}
                    className={`pointer-events-none absolute ${st.border} ${borderTop} ${borderBottom} ${borderLeft} ${borderRight} ${radiusClass} ${
                      activePIId === pi.id ? 'z-20 border-[3px] shadow-sm' : 'z-10'
                    }`}
                    style={{
                      top: `calc(${topPct}% + ${rect.wrapTop ? 0 : inset}px)`,
                      height: `calc(${heightPct}% - ${(rect.wrapTop ? 0 : inset) + (rect.wrapBottom ? 0 : inset)}px)`,
                      left: `calc(${leftPct}% + ${rect.wrapLeft ? 0 : inset}px)`,
                      width: `calc(${widthPct}% - ${(rect.wrapLeft ? 0 : inset) + (rect.wrapRight ? 0 : inset)}px)`,
                    }}
                  />
                );
              });
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
