import { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, Trash2, Sparkles } from 'lucide-react';
import {
  solveKarnaugh,
  validateCandidateGroup,
  mintermToBits,
} from '../../math/karnaugh.js';
import { KarnaughGrid, getLoopStyle } from '../KarnaughGrid.jsx';
import { MathBlock, MathInline, RichMathText } from '../MathTex.jsx';

const KMAP_PRESETS = [
  { label: 'Đề mẫu 01 (bẫy $\\bar{y}zt$)', minterms: [2, 6, 7, 8, 9, 11, 14] },
  { label: 'Biến thể 2 (3 tối tiểu)', minterms: [2, 3, 6, 8, 9, 11, 14] },
  { label: '4 góc + quấn ngang', minterms: [0, 2, 8, 10, 4, 6] },
  { label: 'Nhóm 8 ô quấn cột', minterms: [0, 4, 12, 8, 2, 6, 14, 10] },
];

export function Lab4Karnaugh() {
  const [minterms, setMinterms] = useState([2, 6, 7, 8, 9, 11, 14]);
  const [mode, setMode] = useState('edit'); // 'edit' | 'practice'
  const [activePIId, setActivePIId] = useState(null);
  const [showLoops, setShowLoops] = useState(true);

  // Practice mode states
  const [selectedCells, setSelectedCells] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [foundPIIds, setFoundPIIds] = useState([]);

  const solution = useMemo(() => solveKarnaugh(minterms), [minterms]);
  const onesSet = useMemo(() => new Set(minterms), [minterms]);

  const handleCellClick = (m) => {
    if (mode === 'edit') {
      setActivePIId(null);
      setFoundPIIds([]);
      setSelectedCells([]);
      setFeedback(null);
      setMinterms((prev) =>
        prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m].sort((a, b) => a - b)
      );
    } else {
      setFeedback(null);
      setSelectedCells((prev) =>
        prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m].sort((a, b) => a - b)
      );
    }
  };

  const handleCheckGroup = () => {
    const res = validateCandidateGroup(selectedCells, onesSet, solution.primeImplicants);
    setFeedback(res);
    if (res.ok && res.pi) {
      setFoundPIIds((prev) => (prev.includes(res.pi.id) ? prev : [...prev, res.pi.id]));
      setSelectedCells([]);
    }
  };

  const applyPreset = (list) => {
    setMinterms([...list]);
    setActivePIId(null);
    setSelectedCells([]);
    setFoundPIIds([]);
    setFeedback(null);
  };

  const visiblePracticePIs = solution.primeImplicants.filter((pi) =>
    foundPIIds.includes(pi.id)
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {KMAP_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p.minterms)}
                className="rounded-full border border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/40 px-2.5 py-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300 cursor-pointer hover:bg-amber-100 dark:hover:bg-amber-900/60"
              >
                <RichMathText text={p.label} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMode('edit');
                setSelectedCells([]);
                setFeedback(null);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                mode === 'edit'
                  ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300'
              }`}
            >
              Chỉnh bảng & Tự giải
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('practice');
                setActivePIId(null);
                setSelectedCells([]);
                setFeedback(null);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                mode === 'practice'
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300'
              }`}
            >
              Tập Khoanh tế bào
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-zinc-400">
          <span>
            {mode === 'edit'
              ? 'Click vào từng ô để bật/tắt giá trị 0 / 1.'
              : 'Chọn các ô để tạo tế bào lớn rồi bấm Kiểm tra nhóm (thử chọn 0011 + 1011 để test bẫy!).'}
          </span>
          {mode === 'edit' && (
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showLoops}
                  onChange={(e) => setShowLoops(e.target.checked)}
                  className="accent-indigo-600"
                />
                Hiện khung tế bào
              </label>
              <button
                type="button"
                onClick={() => applyPreset([])}
                className="inline-flex items-center gap-1 rounded border border-slate-300 dark:border-zinc-700 px-2 py-0.5 text-[11px] font-semibold cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
                Xóa bảng
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <div className="xl:col-span-6 space-y-3">
          <KarnaughGrid
            minterms={minterms}
            primeImplicants={mode === 'edit' ? solution.primeImplicants : visiblePracticePIs}
            activePIId={mode === 'edit' ? activePIId : null}
            showLoops={mode === 'edit' ? showLoops : true}
            mode={mode}
            selectedCells={selectedCells}
            badCells={feedback?.badCells || []}
            onCellClick={handleCellClick}
          />

          {mode === 'practice' && (
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-mono text-slate-700 dark:text-zinc-300">
                  Đang chọn ({selectedCells.length} ô):{' '}
                  {selectedCells.length ? selectedCells.map(mintermToBits).join(', ') : '(chưa chọn)'}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCells([]);
                      setFeedback(null);
                    }}
                    className="rounded-lg border border-slate-300 dark:border-zinc-700 px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    Bỏ chọn
                  </button>
                  <button
                    type="button"
                    onClick={handleCheckGroup}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Kiểm tra nhóm
                  </button>
                </div>
              </div>

              {feedback && (
                <div
                  className={`flex items-start gap-2 rounded-xl border p-3 text-xs font-medium ${
                    feedback.ok
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                      : 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {feedback.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  )}
                  <span>{feedback.message}</span>
                </div>
              )}

              <div className="text-xs text-slate-600 dark:text-zinc-400">
                Tiến độ tìm tế bào lớn: <span className="font-bold text-slate-900 dark:text-zinc-100">{foundPIIds.length} / {solution.primeImplicants.length}</span>
                {foundPIIds.length === solution.primeImplicants.length && solution.primeImplicants.length > 0 && (
                  <span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">
                    Hoàn thành toàn bộ tế bào lớn!
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="xl:col-span-6 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-zinc-400">
                Tế bào lớn (Prime Implicants): {solution.primeImplicants.length}
              </div>
              {activePIId && (
                <button
                  type="button"
                  onClick={() => setActivePIId(null)}
                  className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 cursor-pointer"
                >
                  Hiện tất cả
                </button>
              )}
            </div>

            {solution.primeImplicants.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-zinc-400">Hàm hằng 0 (chưa có ô 1 nào).</p>
            ) : mode === 'practice' && foundPIIds.length < solution.primeImplicants.length ? (
              <div className="space-y-1.5">
                {visiblePracticePIs.map((pi) => {
                  const st = getLoopStyle(pi.colorIndex);
                  return (
                    <div
                      key={pi.id}
                      className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-zinc-800 px-3 py-2 text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${st.badge}`}>
                          {pi.id}
                        </span>
                        <MathInline tex={pi.latex} />
                      </div>
                      <span className="font-mono text-[11px] text-slate-500">
                        {pi.bitsList.join(', ')}
                      </span>
                    </div>
                  );
                })}
                <p className="text-xs italic text-slate-500 dark:text-zinc-400">
                  Còn {solution.primeImplicants.length - foundPIIds.length} tế bào lớn chưa tìm ra.
                </p>
              </div>
            ) : (
              <div className="space-y-1.5">
                {solution.primeImplicants.map((pi) => {
                  const st = getLoopStyle(pi.colorIndex);
                  const isActive = activePIId === pi.id;
                  return (
                    <button
                      key={pi.id}
                      type="button"
                      onClick={() => setActivePIId(isActive ? null : pi.id)}
                      className={`w-full flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition cursor-pointer ${
                        isActive
                          ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30'
                          : 'border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${st.badge}`}>
                          {pi.id}
                        </span>
                        <MathInline tex={pi.latex} className="text-sm font-semibold" />
                        {pi.isEssential && (
                          <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                            Bắt buộc (EPI)
                          </span>
                        )}
                        {(pi.wrapsRow || pi.wrapsCol) && (
                          <span className="rounded-full bg-amber-100 dark:bg-amber-950 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
                            Quấn vòng
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                        cỡ {pi.size} | {pi.bitsList.join(', ')}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {mode === 'edit' && (
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                Công thức đa thức tối tiểu ({solution.minimalLatexList.length} đáp án)
              </div>
              {solution.minimalLatexList.map((expr, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-emerald-200/80 dark:border-emerald-900 bg-white dark:bg-zinc-900 px-3 py-2"
                >
                  <MathBlock
                    tex={`f${solution.minimalLatexList.length > 1 ? `_${idx + 1}` : ''} = ${expr}`}
                    className="text-sm sm:text-base"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
