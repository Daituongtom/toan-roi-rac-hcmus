import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import {
  analyzeBinaryRelation,
  buildHasseDivisibility,
  gradeHassePractice,
  parseIntSet,
} from '../../math/relations.js';
import { HasseSvg } from '../HasseSvg.jsx';
import { MathInline, RichMathText } from '../MathTex.jsx';

const INIT_MATRIX = [
  [1, 1, 0, 0],
  [1, 1, 1, 0],
  [0, 1, 1, 1],
  [0, 0, 1, 1],
];

const HASSE_PRESETS = [
  { label: 'Đề mẫu 01', raw: '2, 3, 4, 6, 8, 9, 12, 18, 24' },
  { label: 'Hasse #2 (có min, không max)', raw: '1, 2, 5, 6, 9, 12, 15, 20, 30' },
  { label: 'Đề thật 02', raw: '2, 3, 6, 7, 12, 14, 21, 42, 84' },
];

export function Lab3RelationsHasse() {
  const [subTab, setSubTab] = useState('hasse'); // 'hasse' | 'matrix'

  // Matrix state
  const [size, setSize] = useState(4);
  const [matrix, setMatrix] = useState(INIT_MATRIX);

  // Hasse state
  const [rawSet, setRawSet] = useState('2, 3, 4, 6, 8, 9, 12, 18, 24');
  const [hasseMode, setHasseMode] = useState('view'); // 'view' | 'practice'
  const [userEdges, setUserEdges] = useState([]);
  const [grade, setGrade] = useState(null);

  const elements = useMemo(() => parseIntSet(rawSet).slice(0, 14), [rawSet]);
  const hasse = useMemo(() => buildHasseDivisibility(elements), [elements]);

  const relResult = useMemo(() => {
    const labels = Array.from({ length: size }, (_, i) => i + 1);
    return analyzeBinaryRelation(matrix, labels);
  }, [matrix, size]);

  const toggleCell = (r, c) => {
    setMatrix((prev) =>
      prev.map((row, i) => (i === r ? row.map((v, j) => (j === c ? (v ? 0 : 1) : v)) : row))
    );
  };

  const changeSize = (newSize) => {
    setSize(newSize);
    setMatrix(Array.from({ length: newSize }, (_, i) => Array.from({ length: newSize }, (__, j) => (i === j ? 1 : 0))));
  };

  const handleToggleEdge = (a, b) => {
    setGrade(null);
    const low = Math.min(a, b);
    const high = Math.max(a, b);
    setUserEdges((prev) => {
      const exists = prev.some(([u, v]) => u === low && v === high);
      if (exists) return prev.filter(([u, v]) => !(u === low && v === high));
      return [...prev, [low, high]];
    });
  };

  const handleGrade = () => {
    setGrade(gradeHassePractice(elements, userEdges));
  };

  const applyPreset = (raw) => {
    setRawSet(raw);
    setUserEdges([]);
    setGrade(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('hasse')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            subTab === 'hasse'
              ? 'bg-emerald-600 text-white'
              : 'border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300'
          }`}
        >
          Sơ đồ Hasse (T, |)
        </button>
        <button
          type="button"
          onClick={() => setSubTab('matrix')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            subTab === 'matrix'
              ? 'bg-emerald-600 text-white'
              : 'border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300'
          }`}
        >
          Ma trận 0/1 (4 tính chất)
        </button>
      </div>

      {subTab === 'matrix' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-slate-900 dark:text-zinc-50">
                <RichMathText text="Click bật/tắt ô 0/1 của $M_{\mathcal{R}}$" />
              </div>
              <div className="flex items-center gap-1.5">
                {[3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => changeSize(n)}
                    className={`rounded px-2 py-0.5 text-xs font-semibold cursor-pointer ${
                      size === n
                        ? 'bg-emerald-600 text-white'
                        : 'border border-slate-300 dark:border-zinc-700 text-slate-600 dark:text-zinc-300'
                    }`}
                  >
                    {n}x{n}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSize(4);
                  setMatrix(INIT_MATRIX);
                }}
                className="rounded-full border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/40 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 cursor-pointer"
              >
                <RichMathText text="Đề mẫu 01 ($|x - y| \le 1$)" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSize(4);
                  setMatrix([
                    [1, 1, 1, 1],
                    [0, 1, 0, 1],
                    [0, 0, 1, 0],
                    [0, 0, 0, 1],
                  ]);
                }}
                className="rounded-full border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/40 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 cursor-pointer"
              >
                Chia hết trên {`{1,2,3,4}`}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="mx-auto border-separate border-spacing-1.5">
                <thead>
                  <tr>
                    <th className="w-8" />
                    {Array.from({ length: size }, (_, j) => (
                      <th key={j} className="font-mono text-xs font-bold text-slate-500 dark:text-zinc-400">
                        {j + 1}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matrix.map((row, i) => (
                    <tr key={i}>
                      <th className="font-mono text-xs font-bold text-slate-500 dark:text-zinc-400 pr-1">
                        {i + 1}
                      </th>
                      {row.map((val, j) => (
                        <td key={j}>
                          <button
                            type="button"
                            onClick={() => toggleCell(i, j)}
                            className={`h-11 w-11 rounded-lg font-mono text-base font-bold transition cursor-pointer ${
                              val
                                ? 'bg-emerald-600 text-white shadow-sm'
                                : 'border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-slate-400 dark:text-zinc-500 hover:border-emerald-400'
                            } ${i === j ? 'ring-2 ring-indigo-300 dark:ring-indigo-700' : ''}`}
                          >
                            {val}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-zinc-50">
                Kiểm tra 4 tính chất
              </span>
              {relResult.isEquivalence && (
                <span className="rounded-full bg-indigo-100 dark:bg-indigo-950 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                  Quan hệ tương đương
                </span>
              )}
              {relResult.isPartialOrder && (
                <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  Quan hệ thứ tự
                </span>
              )}
            </div>

            {[
              { name: 'Phản xạ', data: relResult.reflexive },
              { name: 'Đối xứng', data: relResult.symmetric },
              { name: 'Phản xứng', data: relResult.antisymmetric },
              { name: 'Truyền (bắc cầu)', data: relResult.transitive },
            ].map((prop) => (
              <div
                key={prop.name}
                className={`rounded-xl border px-3 py-2.5 ${
                  prop.data.ok
                    ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20'
                    : 'border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {prop.data.ok ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  )}
                  <span className={prop.data.ok ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'}>
                    {prop.name}: {prop.data.ok ? 'Có' : 'Không'}
                  </span>
                </div>
                {prop.data.counter && (
                  <div className="mt-1 text-xs text-rose-700 dark:text-rose-300 math-scroll">
                    Phản ví dụ: <MathInline tex={prop.data.counter} />
                  </div>
                )}
              </div>
            ))}

            <div className="rounded-xl bg-slate-50 dark:bg-zinc-950 p-3 text-xs math-scroll">
              <span className="font-semibold text-slate-600 dark:text-zinc-400">Tập R ({relResult.pairs.length} cặp): </span>
              <MathInline tex={relResult.pairsLatex} />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {HASSE_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => applyPreset(p.raw)}
                  className="rounded-full border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/40 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
              <label className="flex-1 block">
                <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                  Nhập tập số nguyên dương T (cách nhau bởi dấu phẩy hoặc khoảng trắng)
                </span>
                <input
                  type="text"
                  value={rawSet}
                  onChange={(e) => {
                    setRawSet(e.target.value);
                    setUserEdges([]);
                    setGrade(null);
                  }}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm focus:border-emerald-500 focus:outline-none"
                />
              </label>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setHasseMode('view');
                    setGrade(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    hasseMode === 'view'
                      ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300'
                  }`}
                >
                  Xem đáp án
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHasseMode('practice');
                    setUserEdges([]);
                    setGrade(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    hasseMode === 'practice'
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300'
                  }`}
                >
                  Luyện tự nối cạnh
                </button>
              </div>
            </div>
          </div>

          <HasseSvg
            elements={elements}
            mode={hasseMode}
            userEdges={userEdges}
            onToggleEdge={handleToggleEdge}
            gradeResult={grade}
          />

          {hasseMode === 'practice' ? (
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-slate-600 dark:text-zinc-400">
                  Đã nối {userEdges.length} cạnh:{' '}
                  <span className="font-mono text-slate-900 dark:text-zinc-100">
                    {userEdges.length ? userEdges.map(([u, v]) => `${u}→${v}`).join(', ') : '(chưa có)'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setUserEdges([]);
                      setGrade(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-zinc-700 px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Xóa hết
                  </button>
                  <button
                    type="button"
                    onClick={handleGrade}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    <Award className="h-3.5 w-3.5" />
                    Chấm điểm
                  </button>
                </div>
              </div>

              {grade && (
                <div className="space-y-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 p-3 text-xs">
                  <div className="text-sm font-bold">
                    {grade.perfect
                      ? 'Xuất sắc! Chính xác 100% toàn bộ cạnh trội trực tiếp!'
                      : `Điểm: ${grade.score}% (Đúng ${grade.correct.length}/${grade.truth.edges.length}, Sai ${grade.wrong.length}, Thiếu ${grade.missed.length})`}
                  </div>
                  {grade.wrong.length > 0 && (
                    <div className="space-y-1 text-rose-700 dark:text-rose-400">
                      {grade.wrong.map((w, i) => (
                        <div key={i}>
                          Cạnh sai {w.edge[0]} → {w.edge[1]}: {w.reason}
                        </div>
                      ))}
                    </div>
                  )}
                  {grade.missed.length > 0 && (
                    <div className="text-amber-700 dark:text-amber-400">
                      Cạnh bị thiếu (nét đứt vàng trên hình):{' '}
                      {grade.missed.map(([a, b]) => `${a} → ${b}`).join(', ')}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20 p-3">
                <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  Tối tiểu
                </div>
                <div className="font-mono text-base font-bold">
                  {hasse.minimal.join(', ') || 'Không'}
                </div>
              </div>
              <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-100/50 dark:bg-emerald-950/40 p-3">
                <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                  Nhỏ nhất (min)
                </div>
                <div className="font-mono text-base font-bold">
                  {hasse.min !== null ? hasse.min : 'Không'}
                </div>
              </div>
              <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20 p-3">
                <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                  Tối đại
                </div>
                <div className="font-mono text-base font-bold">
                  {hasse.maximal.join(', ') || 'Không'}
                </div>
              </div>
              <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-100/50 dark:bg-amber-950/40 p-3">
                <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                  Lớn nhất (max)
                </div>
                <div className="font-mono text-base font-bold">
                  {hasse.max !== null ? hasse.max : 'Không'}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 text-xs space-y-1">
                <div>
                  <span className="font-bold">Loại thứ tự: </span>
                  {hasse.isTotalOrder
                    ? 'Thứ tự toàn phần'
                    : `Thứ tự bán phần (vì ${hasse.incomparablePair[0]} và ${hasse.incomparablePair[1]} không so sánh được)`}
                </div>
                <div>
                  <span className="font-bold">{hasse.edges.length} cạnh trội trực tiếp: </span>
                  <span className="font-mono">
                    {hasse.edges.map(([a, b]) => `${a}→${b}`).join(', ')}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
