import { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, Sparkles, Calculator } from 'lucide-react';
import { analyzeResonance, solveSecondOrder } from '../../math/recurrence.js';
import { MathBlock, MathInline, RichMathText } from '../MathTex.jsx';

const PRESETS = [
  {
    label: 'Đề mẫu 01 (Câu 1)',
    p: '-4',
    q: '4',
    beta: '3',
    c0: '5',
    c1: '1',
    c2: '0',
    a0: '0',
    a1: '6',
  },
  {
    label: 'Đề thật 02 (Cộng hưởng đơn)',
    p: '-1',
    q: '-6',
    beta: '-2',
    c0: '2',
    c1: '-20',
    c2: '0',
    a0: '2',
    a1: '-1',
  },
  {
    label: 'Cộng hưởng kép (nhân $n^2$)',
    p: '-6',
    q: '9',
    beta: '3',
    c0: '0',
    c1: '3',
    c2: '0',
    a0: '2',
    a1: '9',
  },
  {
    label: 'Đa thức bậc 2 ($\\beta = 1$)',
    p: '-2.5',
    q: '1',
    beta: '1',
    c0: '1.5',
    c1: '-1',
    c2: '-0.5',
    a0: '1',
    a1: '3',
  },
];

export function Lab1Recurrence() {
  const [subTab, setSubTab] = useState('solver'); // 'solver' | 'resonance'

  // Full solver inputs
  const [p, setP] = useState('-4');
  const [q, setQ] = useState('4');
  const [beta, setBeta] = useState('3');
  const [c0, setC0] = useState('5');
  const [c1, setC1] = useState('1');
  const [c2, setC2] = useState('0');
  const [a0, setA0] = useState('0');
  const [a1, setA1] = useState('6');

  // Quick resonance inputs
  const [ra, setRa] = useState('1');
  const [rb, setRb] = useState('-4');
  const [rc, setRc] = useState('4');
  const [rBeta, setRBeta] = useState('2');
  const [rDeg, setRDeg] = useState('1');

  const solverResult = useMemo(() => {
    try {
      return solveSecondOrder({
        p,
        q,
        beta,
        polyCoeffs: [c0, c1, c2],
        a0,
        a1,
      });
    } catch (e) {
      return { ok: false, error: `Đầu vào chưa hợp lệ: ${e.message}` };
    }
  }, [p, q, beta, c0, c1, c2, a0, a1]);

  const resCheck = useMemo(() => {
    try {
      return analyzeResonance(ra, rb, rc, rBeta, rDeg);
    } catch (e) {
      return { valid: false, error: `Đầu vào chưa hợp lệ: ${e.message}` };
    }
  }, [ra, rb, rc, rBeta, rDeg]);

  const applyPreset = (pr) => {
    setP(pr.p);
    setQ(pr.q);
    setBeta(pr.beta);
    setC0(pr.c0);
    setC1(pr.c1);
    setC2(pr.c2);
    setA0(pr.a0);
    setA1(pr.a1);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSubTab('solver')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            subTab === 'solver'
              ? 'bg-indigo-600 text-white'
              : 'border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300'
          }`}
        >
          <Calculator className="h-3.5 w-3.5" />
          Bộ giải đầy đủ bậc 2
        </button>
        <button
          type="button"
          onClick={() => setSubTab('resonance')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            subTab === 'resonance'
              ? 'bg-indigo-600 text-white'
              : 'border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Kiểm tra cộng hưởng nhanh
        </button>
      </div>

      {subTab === 'solver' ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-slate-900 dark:text-zinc-50">
                Nhập hệ thức{' '}
                <MathInline tex="a_{n+2} + p a_{n+1} + q a_n = (c_2 n^2 + c_1 n + c_0)\cdot \beta^n" />
              </div>
              <span className="text-[11px] text-slate-500 dark:text-zinc-400">
                Hỗ trợ số nguyên, thập phân hoặc phân số (vd: -5/2)
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() => applyPreset(pr)}
                  className="rounded-full border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/40 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition cursor-pointer"
                >
                  <RichMathText text={pr.label} />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: '$p$ (hệ số $a_{n+1}$)', val: p, set: setP },
                { label: '$q$ (hệ số $a_n$)', val: q, set: setQ },
                { label: '$\\beta$ (cơ số vế phải)', val: beta, set: setBeta },
                { label: '$c_2$ (hệ số $n^2$)', val: c2, set: setC2 },
                { label: '$c_1$ (hệ số $n$)', val: c1, set: setC1 },
                { label: '$c_0$ (hằng số)', val: c0, set: setC0 },
                { label: 'Điều kiện đầu $a_0$', val: a0, set: setA0 },
                { label: 'Điều kiện đầu $a_1$', val: a1, set: setA1 },
              ].map((field) => (
                <label key={field.label} className="block">
                  <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                    <RichMathText text={field.label} />
                  </span>
                  <input
                    type="text"
                    value={field.val}
                    onChange={(e) => field.set(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm text-slate-900 dark:text-zinc-100 focus:border-indigo-500 focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>

          {!solverResult.ok ? (
            <div className="flex items-start gap-2 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-3 text-sm text-rose-800 dark:text-rose-200">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{solverResult.error}</span>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/40 dark:bg-indigo-950/20 p-4">
                <div className="mb-1 text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Phương trình đang giải
                </div>
                <MathBlock tex={`${solverResult.equationLatex},\\quad a_0 = ${a0},\\; a_1 = ${a1}`} />
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      solverResult.multiplicity === 0
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    {solverResult.multiplicity === 0 ? (
                      <RichMathText text="Không cộng hưởng ($m = 0$)" />
                    ) : solverResult.multiplicity === 1 ? (
                      <RichMathText text="Cộng hưởng đơn (nhân $n$)" />
                    ) : (
                      <RichMathText text="Cộng hưởng kép (nhân $n^2$)" />
                    )}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                {solverResult.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5"
                  >
                    <div className="mb-1 text-xs font-bold text-slate-700 dark:text-zinc-300">
                      Bước {idx + 1}: <RichMathText text={st.title} />
                    </div>
                    <MathBlock tex={st.latex} />
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-zinc-400">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <RichMathText text="Bảng kiểm chứng $a_0$ đến $a_5$ (truy hồi vs công thức tổng quát)" />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-zinc-800 text-xs text-slate-500 dark:text-zinc-400">
                        <th className="py-2 text-left font-semibold">n</th>
                        <th className="py-2 text-left font-semibold">Theo truy hồi</th>
                        <th className="py-2 text-left font-semibold">Theo đáp án</th>
                        <th className="py-2 text-right font-semibold">Khớp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {solverResult.verificationTable.map((row) => (
                        <tr
                          key={row.n}
                          className="border-b border-slate-100 dark:border-zinc-800/60 last:border-0"
                        >
                          <td className="py-2 font-mono font-semibold">{row.n}</td>
                          <td className="py-2">
                            <MathInline tex={row.recursive.toLatex()} />
                          </td>
                          <td className="py-2">
                            <MathInline tex={row.closed.toLatex()} />
                          </td>
                          <td className="py-2 text-right">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                row.match
                                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                              }`}
                            >
                              {row.match ? 'Đúng' : 'Lệch'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-4">
          <div className="text-sm font-bold text-slate-900 dark:text-zinc-50">
            Kiểm tra cộng hưởng cho PT đặc trưng{' '}
            <MathInline tex="a\lambda^2 + b\lambda + c = 0" /> và vế phải{' '}
            <MathInline tex="P_r(n)\cdot \beta^n" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: 'a', val: ra, set: setRa },
              { label: 'b', val: rb, set: setRb },
              { label: 'c', val: rc, set: setRc },
              { label: 'Cơ số β', val: rBeta, set: setRBeta },
            ].map((f) => (
              <label key={f.label} className="block">
                <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                  {f.label}
                </span>
                <input
                  type="text"
                  value={f.val}
                  onChange={(e) => f.set(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm focus:border-indigo-500 focus:outline-none"
                />
              </label>
            ))}
            <label className="block">
              <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                Bậc đa thức r
              </span>
              <select
                value={rDeg}
                onChange={(e) => setRDeg(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 text-sm focus:border-indigo-500 focus:outline-none"
              >
                <option value="0">r = 0 (hằng số)</option>
                <option value="1">r = 1 (bậc 1)</option>
                <option value="2">r = 2 (bậc 2)</option>
              </select>
            </label>
          </div>

          {!resCheck.valid ? (
            <div className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-sm text-rose-800">
              {resCheck.error}
            </div>
          ) : (
            <div className="space-y-3 rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/40 dark:bg-indigo-950/20 p-4">
              <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                Kết quả phân tích cộng hưởng
              </div>
              <MathBlock tex={`${resCheck.equationLatex} \\implies ${resCheck.rootsLatex}`} />
              <div className="text-xs font-medium text-slate-700 dark:text-zinc-300">
                Nghiệm thuần nhất: <MathInline tex={`x_n^{(h)} = ${resCheck.homogeneousLatex}`} />
              </div>
              <div
                className={`rounded-lg px-3 py-2 text-xs font-bold ${
                  resCheck.multiplicity === 0
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                    : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                }`}
              >
                {resCheck.resonanceLabel && <RichMathText text={resCheck.resonanceLabel} />}
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-zinc-400">
                  Khung nghiệm riêng cần đặt
                </div>
                <MathBlock tex={`x_n^{(p)} = ${resCheck.particularLatex}`} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
