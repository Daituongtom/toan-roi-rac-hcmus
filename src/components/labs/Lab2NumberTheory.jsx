import { useMemo, useState } from 'react';
import {
  extendedEuclid,
  solveLinearCongruence,
  factorizeAndCountDivisors,
  baseConvertAndAdd,
  fermatModPow,
} from '../../math/numberTheory.js';
import { MathBlock, MathInline, RichMathText } from '../MathTex.jsx';

export function Lab2NumberTheory() {
  const [tool, setTool] = useState('euclid'); // 'euclid' | 'congruence' | 'factor' | 'base'

  // Euclid
  const [m, setM] = useState('2947');
  const [n, setN] = useState('1071');

  // Congruence
  const [ca, setCa] = useState('32');
  const [cb, setCb] = useState('28');
  const [cc, setCc] = useState('0');
  const [cMod, setCMod] = useState('100');

  // Factorization
  const [A, setA] = useState('13721400');
  const [divBy, setDivBy] = useState('6');

  // Base & Fermat
  const [hexStr, setHexStr] = useState('4B9');
  const [octStr, setOctStr] = useState('1267');
  const [fBase, setFBase] = useState('7');
  const [fExp, setFExp] = useState('2027');
  const [fPrime, setFPrime] = useState('19');

  const euc = useMemo(() => extendedEuclid(m, n), [m, n]);
  const cong = useMemo(() => solveLinearCongruence(ca, cb, cc, cMod), [ca, cb, cc, cMod]);
  const fact = useMemo(() => factorizeAndCountDivisors(A, divBy), [A, divBy]);
  const baseRes = useMemo(() => baseConvertAndAdd(hexStr, octStr), [hexStr, octStr]);
  const fermatRes = useMemo(() => fermatModPow(fBase, fExp, fPrime), [fBase, fExp, fPrime]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'euclid', label: 'Euclide & đổi chéo u, v' },
          { id: 'congruence', label: 'Đồng dư $\\mathbb{Z}_n$' },
          { id: 'factor', label: 'Phân tích TSNT & ước số' },
          { id: 'base', label: 'Đổi cơ số & Fermat' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTool(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              tool === t.id
                ? 'bg-sky-600 text-white'
                : 'border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300'
            }`}
          >
            <RichMathText text={t.label} />
          </button>
        ))}
      </div>

      {tool === 'euclid' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Đề mẫu 01 (2947, 1071)', m: '2947', n: '1071' },
                { label: 'Đề thật 02 (3276, 741)', m: '3276', n: '741' },
                { label: 'Số lớn (1035767, 321133)', m: '1035767', n: '321133' },
                { label: 'Bẫy dấu âm (-2947, 1071)', m: '-2947', n: '1071' },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setM(p.m);
                    setN(p.n);
                  }}
                  className="rounded-full border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/40 px-2.5 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 cursor-pointer hover:bg-sky-100 dark:hover:bg-sky-900/60"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-md">
              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                  Số nguyên m
                </span>
                <input
                  type="number"
                  value={m}
                  onChange={(e) => setM(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm focus:border-sky-500 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                  Số nguyên n
                </span>
                <input
                  type="number"
                  value={n}
                  onChange={(e) => setN(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm focus:border-sky-500 focus:outline-none"
                />
              </label>
            </div>
          </div>

          {!euc.ok ? (
            <div className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-sm text-rose-800">
              {euc.error}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
                  <div className="text-[11px] text-slate-500 dark:text-zinc-400">ƯCLN d = (m, n)</div>
                  <div className="font-mono text-xl font-bold text-sky-600 dark:text-sky-400">{euc.d}</div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
                  <div className="text-[11px] text-slate-500 dark:text-zinc-400">Tối giản m / n</div>
                  <div className="text-lg font-bold">
                    <MathInline tex={`\\frac{${euc.mSimp}}{${euc.nSimp}}`} />
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
                  <div className="text-[11px] text-slate-500 dark:text-zinc-400">BCNN e = [m, n]</div>
                  <div className="font-mono text-lg font-bold">{euc.e}</div>
                </div>
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/30 p-3">
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400">Đổi chéo (u, v)</div>
                  <div className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300">
                    ({euc.u}, {euc.v})
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                <div className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-zinc-400">
                  Bảng chia Euclide trên |m| = {euc.M}, |n| = {euc.N}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm font-mono">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-zinc-800 text-xs text-slate-500 dark:text-zinc-400">
                        <th className="py-2 text-left">Bước</th>
                        <th className="py-2 text-left">a = q · b + r</th>
                        <th className="py-2 text-left">Thương q</th>
                        <th className="py-2 text-right">Dư r</th>
                      </tr>
                    </thead>
                    <tbody>
                      {euc.steps.map((st, idx) => (
                        <tr
                          key={idx}
                          className={`border-b border-slate-100 dark:border-zinc-800/60 last:border-0 ${
                            st.r === euc.d && st.r !== 0
                              ? 'bg-sky-50/70 dark:bg-sky-950/30 font-bold'
                              : ''
                          }`}
                        >
                          <td className="py-2 text-xs text-slate-500">{idx + 1}</td>
                          <td className="py-2">
                            {st.a} = {st.q} · {st.b} + {st.r}
                          </td>
                          <td className="py-2 text-indigo-600 dark:text-indigo-400">{st.q}</td>
                          <td className="py-2 text-right">{st.r}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-zinc-400">
                  Thế ngược giữ nguyên hệ số (không nhân bung)
                </div>
                {euc.backSteps.map((bs, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-100 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/70 px-3 py-2"
                  >
                    {bs.substituted && (
                      <div className="mb-1 text-[11px] text-slate-500 dark:text-zinc-400">
                        Thế <MathInline tex={bs.substituted} />:
                      </div>
                    )}
                    <MathBlock tex={bs.latex} className="text-sm" />
                  </div>
                ))}
                <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30 p-3 space-y-1.5">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    Kết luận tổ hợp tuyến tính & mẹo đổi chéo (đã áp dấu m, n):
                  </div>
                  <MathBlock
                    tex={`${euc.d} = {\\color{blue}(${euc.r})}\\cdot (${euc.m}) + {\\color{red}(${euc.s})}\\cdot (${euc.n}) \\quad (\\text{kiểm tra} = ${euc.check})`}
                  />
                  {euc.e > 0 && (
                    <MathBlock
                      tex={`\\frac{1}{${euc.e}} = \\frac{{\\color{red}${euc.u}}}{${euc.m}} + \\frac{{\\color{blue}${euc.v}}}{${euc.n}} \\implies u = ${euc.u},\\; v = ${euc.v}`}
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {tool === 'congruence' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Đề mẫu 01 (153x = 25 mod 421)', a: '153', b: '25', c: '0', mod: '421' },
                { label: 'Đề thật 02 (32x = 28 mod 100)', a: '32', b: '28', c: '0', mod: '100' },
                { label: 'Đồng dư #2 (3x + 7 = 4 mod 8)', a: '3', b: '4', c: '7', mod: '8' },
                { label: 'Vô nghiệm (6x = 5 mod 9)', a: '6', b: '5', c: '0', mod: '9' },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setCa(p.a);
                    setCb(p.b);
                    setCc(p.c);
                    setCMod(p.mod);
                  }}
                  className="rounded-full border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/40 px-2.5 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="text-sm font-semibold">
              Giải <MathInline tex="\bar{a}\bar{x} + \bar{c} = \bar{b} \text{ trong } \mathbb{Z}_k" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Hệ số a', val: ca, set: setCa },
                { label: 'Hằng cộng c', val: cc, set: setCc },
                { label: 'Vế phải b', val: cb, set: setCb },
                { label: 'Modulo k', val: cMod, set: setCMod },
              ].map((f) => (
                <label key={f.label} className="block">
                  <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                    {f.label}
                  </span>
                  <input
                    type="number"
                    value={f.val}
                    onChange={(e) => f.set(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm focus:border-sky-500 focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>

          {!cong.ok ? (
            <div className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-sm text-rose-800">
              {cong.error}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2.5">
              {cong.steps.map((s, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-slate-50 dark:bg-zinc-950/70 px-3 py-2 border border-slate-100 dark:border-zinc-800"
                >
                  <MathBlock tex={s} className="text-sm" />
                </div>
              ))}
              {cong.solvable && (
                <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2.5 text-sm font-bold text-emerald-800 dark:text-emerald-200">
                  Tập nghiệm ({cong.solutions.length} nghiệm):{' '}
                  <MathInline
                    tex={`\\{${cong.solutions.slice(0, 12).map((x) => `\\overline{${x}}`).join(', ')}${cong.solutions.length > 12 ? ', \\dots' : ''}\\}`}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tool === 'factor' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Đề mẫu 01 (13721400, chia hết 6)', a: '13721400', d: '6' },
                { label: 'Đề thật 02 (62244)', a: '62244', d: '12' },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setA(p.a);
                    setDivBy(p.d);
                  }}
                  className="rounded-full border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/40 px-2.5 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                  Số nguyên dương A
                </span>
                <input
                  type="number"
                  value={A}
                  onChange={(e) => setA(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm focus:border-sky-500 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                  Đếm ước dương chia hết cho d
                </span>
                <input
                  type="number"
                  value={divBy}
                  onChange={(e) => setDivBy(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm focus:border-sky-500 focus:outline-none"
                />
              </label>
            </div>
          </div>

          {!fact.ok ? (
            <div className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-sm text-rose-800">
              {fact.error}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-zinc-400">
                  Phân tích thừa số nguyên tố
                </div>
                <MathBlock tex={`${fact.A} = ${fact.latex}`} className="text-lg" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
                  <div className="text-[11px] text-slate-500 dark:text-zinc-400">
                    <RichMathText text="Ước nguyên dương $\tau(A)$" />
                  </div>
                  <div className="font-mono text-2xl font-bold text-sky-600 dark:text-sky-400">
                    {fact.tauPositive}
                  </div>
                </div>
                <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/60 dark:bg-rose-950/30 p-3">
                  <div className="text-[11px] text-rose-700 dark:text-rose-400">
                    <RichMathText text="Ước nguyên ($2\tau$)" />
                  </div>
                  <div className="font-mono text-2xl font-bold text-rose-600 dark:text-rose-400">
                    {fact.tauInteger}
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/30 p-3">
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                    Chia hết cho {fact.divByResult ? fact.divByResult.d : 'd'}
                  </div>
                  <div className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {fact.divByResult ? fact.divByResult.count : '-'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
                  <div className="text-[11px] text-slate-500 dark:text-zinc-400">
                    <RichMathText text="Ước nguyên thủy ($2^t$)" />
                  </div>
                  <div className="font-mono text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    {fact.unitaryCount}
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 text-sm space-y-1">
                <div>
                  Công thức τ(A): <MathInline tex={fact.tauFormulaLatex} />
                </div>
                {fact.divByResult && (
                  <div>
                    Chia hết cho <MathInline tex={`${fact.divByResult.d} = ${fact.divByResult.dLatex}`} />:{' '}
                    <MathInline tex={fact.divByResult.formulaLatex} />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {tool === 'base' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="text-sm font-bold text-slate-900 dark:text-zinc-50">
              Đổi cơ số & Cộng Hex + Oct nhanh
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                  Số hệ 16 (Hex)
                </span>
                <input
                  type="text"
                  value={hexStr}
                  onChange={(e) => setHexStr(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm uppercase focus:border-sky-500 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                  Số hệ 8 (Oct)
                </span>
                <input
                  type="text"
                  value={octStr}
                  onChange={(e) => setOctStr(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm focus:border-sky-500 focus:outline-none"
                />
              </label>
            </div>
            {!baseRes.ok ? (
              <p className="text-xs text-rose-600">{baseRes.error}</p>
            ) : (
              <div className="space-y-2 rounded-xl bg-slate-50 dark:bg-zinc-950 p-3 text-xs font-mono">
                <div>
                  ({baseRes.hexClean})₁₆ = {baseRes.hexGroups.map((g) => `${g.digit}[${g.bits}]`).join(' ')} = {baseRes.hexVal}
                </div>
                <div>
                  ({baseRes.octClean})₈ = {baseRes.octGroups.map((g) => `${g.digit}[${g.bits}]`).join(' ')} = {baseRes.octVal}
                </div>
                <div className="border-t border-slate-200 dark:border-zinc-800 pt-2 font-bold text-sky-700 dark:text-sky-400">
                  Tổng = {baseRes.sum} = ({baseRes.sumBin})₂ = ({baseRes.sumHex})₁₆ = ({baseRes.sumOct})₈
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="text-sm font-bold text-slate-900 dark:text-zinc-50">
              Lũy thừa modulo & Định lý Fermat nhỏ
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Cơ số a', val: fBase, set: setFBase },
                { label: 'Số mũ e', val: fExp, set: setFExp },
                { label: 'Modulo p', val: fPrime, set: setFPrime },
              ].map((f) => (
                <label key={f.label} className="block">
                  <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
                    {f.label}
                  </span>
                  <input
                    type="number"
                    value={f.val}
                    onChange={(e) => f.set(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 font-mono text-sm focus:border-sky-500 focus:outline-none"
                  />
                </label>
              ))}
            </div>
            {!fermatRes.ok ? (
              <p className="text-xs text-rose-600">{fermatRes.error}</p>
            ) : (
              <div className="space-y-2 rounded-xl bg-slate-50 dark:bg-zinc-950 p-3">
                {fermatRes.steps.map((st, idx) => (
                  <MathBlock key={idx} tex={st} className="text-xs sm:text-sm" />
                ))}
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Số dư cuối cùng: {fermatRes.result}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
