// Exact Number Theory engine for Chapter 5 (Euclid, Linear Congruence, Prime Factorization, Bases, Fermat).

export function absInt(n) {
  return n < 0 ? -n : n;
}

export function gcdInt(a, b) {
  let x = absInt(Math.trunc(a));
  let y = absInt(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

// Extended Euclidean algorithm with unexpanded symbolic back-substitution trace.
// Keeps expressions in terms of M = |m| and N = |n|, then applies signs of m and n at the end.
export function extendedEuclid(mInput, nInput) {
  const m = Math.trunc(Number(mInput));
  const n = Math.trunc(Number(nInput));
  if (!Number.isFinite(m) || !Number.isFinite(n) || (m === 0 && n === 0)) {
    return { ok: false, error: 'm và n không thể cùng bằng 0.' };
  }

  const signM = m < 0 ? -1 : 1;
  const signN = n < 0 ? -1 : 1;
  const M = absInt(m);
  const N = absInt(n);

  if (M === 0 || N === 0) {
    const d = M || N;
    const r = M !== 0 ? signM : 0;
    const s = N !== 0 ? signN : 0;
    return {
      ok: true,
      m,
      n,
      M,
      N,
      d,
      r,
      s,
      e: 0,
      u: null,
      v: null,
      mSimp: m / d,
      nSimp: n / d,
      steps: [],
      backSteps: [],
      check: r * m + s * n,
    };
  }

  // Forward Euclidean division on M, N (swap conceptually if M < N but track original roles).
  const swapped = M < N;
  let a = swapped ? N : M;
  let b = swapped ? M : N;

  const steps = [];
  while (b !== 0) {
    const q = Math.floor(a / b);
    const rem = a % b;
    steps.push({ a, q, b, r: rem });
    a = b;
    b = rem;
  }
  const d = a;

  // Express each intermediate number as coefA * first + coefB * second
  // where first = max(M, N), second = min(M, N).
  const reps = new Map();
  reps.set('INIT_A', { c1: 1, c2: 0 });
  reps.set('INIT_B', { c1: 0, c2: 1 });

  const nonZeroSteps = steps.filter((st) => st.r !== 0);
  const backSteps = [];

  if (nonZeroSteps.length === 0) {
    // One divides the other directly
    const rAbs = swapped ? 1 : 0;
    const sAbs = swapped ? 0 : 1;
    const r = rAbs * signM;
    const s = sAbs * signN;
    const e = (M * N) / d;
    const signProd = signM * signN;
    const u = s * signProd;
    const v = r * signProd;
    return {
      ok: true,
      m,
      n,
      M,
      N,
      d,
      r,
      s,
      e,
      u,
      v,
      swapped,
      mSimp: m / d,
      nSimp: n / d,
      steps,
      backSteps: [
        {
          label: 'Chia hết ngay ở bước 1',
          latex: `${d} = (${r}) \\cdot ${m} + (${s}) \\cdot ${n}`,
          cM: r,
          cN: s,
        },
      ],
      check: r * m + s * n,
    };
  }

  // Forward linear-combination tracker for exact coefficients
  // remainder[i] = c1[i]*first + c2[i]*second
  const combos = [];
  for (let i = 0; i < nonZeroSteps.length; i++) {
    const st = nonZeroSteps[i];
    const ca = i === 0 ? { c1: 1, c2: 0 } : i === 1 ? { c1: 0, c2: 1 } : combos[i - 2];
    const cb = i === 0 ? { c1: 0, c2: 1 } : combos[i - 1];
    combos.push({
      c1: ca.c1 - st.q * cb.c1,
      c2: ca.c2 - st.q * cb.c2,
    });
  }

  // Build explicit top-down back-substitution trace starting from the last non-zero remainder line.
  // Maintain linear combo in terms of (prevRem, currRem) at step k descending to 0.
  const lastIdx = nonZeroSteps.length - 1;
  let coeffA = 1;
  let coeffB = -nonZeroSteps[lastIdx].q;
  const firstLabel = swapped ? N : M;
  const secondLabel = swapped ? M : N;

  const fmtTerm = (coef, val) => {
    const cStr = coef < 0 ? `(${coef})` : `${coef}`;
    return `${cStr} \\cdot ${val}`;
  };

  backSteps.push({
    stepNum: lastIdx + 1,
    substituted: null,
    cA: coeffA,
    valA: nonZeroSteps[lastIdx].a,
    cB: coeffB,
    valB: nonZeroSteps[lastIdx].b,
    latex: `${d} = ${fmtTerm(coeffA, nonZeroSteps[lastIdx].a)} ${coeffB >= 0 ? '+' : '-'} ${Math.abs(coeffB)} \\cdot ${nonZeroSteps[lastIdx].b}`,
  });

  for (let k = lastIdx - 1; k >= 0; k--) {
    const st = nonZeroSteps[k];
    // Currently: d = coeffA * st.b + coeffB * st.r  (since st.b == next.a, st.r == next.b)
    const oldCoeffA = coeffA;
    const oldCoeffB = coeffB;
    // Replace st.r = st.a - st.q * st.b
    const nextCoeffA = oldCoeffB;
    const nextCoeffB = oldCoeffA - oldCoeffB * st.q;
    coeffA = nextCoeffA;
    coeffB = nextCoeffB;

    backSteps.push({
      stepNum: k + 1,
      substituted: `${st.r} = ${st.a} - ${st.q} \\cdot ${st.b}`,
      cA: coeffA,
      valA: st.a,
      cB: coeffB,
      valB: st.b,
      latex: `${d} = ${fmtTerm(coeffA, st.a)} ${coeffB >= 0 ? '+' : '-'} ${Math.abs(coeffB)} \\cdot ${st.b}`,
    });
  }

  // Final (coeffA, coeffB) multiplies (firstLabel, secondLabel)
  const rAbs = swapped ? coeffB : coeffA;
  const sAbs = swapped ? coeffA : coeffB;
  const r = rAbs * signM;
  const s = sAbs * signN;

  const e = Math.round((M / d) * N);
  // d = r*m + s*n  =>  d/(mn) = r/n + s/m  =>  1/|e| = sign(mn) * (s/m + r/n)
  const signProd = signM * signN;
  const u = s * signProd;
  const v = r * signProd;

  // Normalized simplified fraction m/n (keep denominator positive)
  let mSimp = m / d;
  let nSimp = n / d;
  if (nSimp < 0) {
    mSimp = -mSimp;
    nSimp = -nSimp;
  }

  return {
    ok: true,
    m,
    n,
    M,
    N,
    d,
    r,
    s,
    rAbs,
    sAbs,
    e,
    u,
    v,
    swapped,
    firstLabel,
    secondLabel,
    mSimp,
    nSimp,
    steps,
    backSteps,
    check: r * m + s * n,
  };
}

// Positive modulo helper
export function posMod(x, m) {
  return ((x % m) + m) % m;
}

// Solve a*x + c ≡ b (mod mod)
export function solveLinearCongruence(aInput, bInput, cInput = 0, modInput = 1) {
  const a = Math.trunc(Number(aInput));
  const b = Math.trunc(Number(bInput));
  const c = Math.trunc(Number(cInput));
  const mod = Math.trunc(Number(modInput));

  if (!Number.isFinite(mod) || mod < 2) {
    return { ok: false, error: 'Modulo n phải là số nguyên >= 2.' };
  }

  const rhs = posMod(b - c, mod);
  const aNorm = posMod(a, mod);

  if (aNorm === 0) {
    if (rhs === 0) {
      return {
        ok: true,
        solvable: true,
        d: mod,
        a,
        b,
        c,
        mod,
        aNorm,
        rhs,
        solutions: Array.from({ length: mod }, (_, i) => i),
        note: 'Mọi phần tử trong Z_n đều là nghiệm.',
        steps: [
          `Đưa về dạng chuẩn: \\overline{0}\\cdot \\bar{x} = \\overline{0} \\text{ trong } \\mathbb{Z}_{${mod}}.`,
          `Phương trình có ${mod} nghiệm (tất cả phần tử của \\mathbb{Z}_{${mod}}).`,
        ],
      };
    }
    return {
      ok: true,
      solvable: false,
      d: mod,
      a,
      b,
      c,
      mod,
      aNorm,
      rhs,
      solutions: [],
      steps: [
        `Đưa về dạng chuẩn: \\overline{0}\\cdot \\bar{x} = \\overline{${rhs}} \\text{ trong } \\mathbb{Z}_{${mod}}.`,
        `Vô nghiệm vì 0 \\ne ${rhs} trong \\mathbb{Z}_{${mod}}.`,
      ],
    };
  }

  const d = gcdInt(aNorm, mod);
  const steps = [];
  if (c !== 0) {
    steps.push(
      `Chuyển vế: \\overline{${a}}\\bar{x} = \\overline{${b}} - \\overline{${c}} = \\overline{${rhs}} \\text{ trong } \\mathbb{Z}_{${mod}}.`
    );
  }
  if (aNorm !== a) {
    steps.push(
      `Rút gọn hệ số modulo ${mod}: \\overline{${aNorm}}\\bar{x} = \\overline{${rhs}}.`
    );
  }

  if (rhs % d !== 0) {
    steps.push(
      `Tính d = (${aNorm}, ${mod}) = ${d}. Vì ${d} \\nmid ${rhs} nên phương trình vô nghiệm.`
    );
    return {
      ok: true,
      solvable: false,
      d,
      a,
      b,
      c,
      mod,
      aNorm,
      rhs,
      solutions: [],
      steps,
    };
  }

  const aRed = aNorm / d;
  const bRed = rhs / d;
  const mRed = mod / d;

  if (d > 1) {
    steps.push(
      `Tính d = (${aNorm}, ${mod}) = ${d} \\mid ${rhs} \\implies \\text{có đúng } ${d} \\text{ nghiệm trong } \\mathbb{Z}_{${mod}}.`
    );
    steps.push(
      `Chia cả hai vế và modulo cho ${d}: \\overline{${aRed}}\\bar{x} = \\overline{${bRed}} \\text{ trong } \\mathbb{Z}_{${mRed}}.`
    );
  } else {
    steps.push(
      `Tính d = (${aNorm}, ${mod}) = 1 \\implies \\text{có nghiệm duy nhất trong } \\mathbb{Z}_{${mod}}.`
    );
  }

  const euc = extendedEuclid(mRed, aRed);
  const invRaw = euc.s;
  const inv = posMod(invRaw, mRed);
  const x0 = posMod(inv * bRed, mRed);

  steps.push(
    `Euclide: (${euc.r})\\cdot ${mRed} + (${euc.s})\\cdot ${aRed} = 1 \\implies (\\overline{${aRed}})^{-1} = \\overline{${invRaw}} = \\overline{${inv}} \\text{ trong } \\mathbb{Z}_{${mRed}}.`
  );
  steps.push(
    `Nhân hai vế với nghịch đảo: x_0 \\equiv ${inv} \\cdot ${bRed} = ${inv * bRed} \\equiv ${x0} \\pmod{${mRed}}.`
  );

  const solutions = [];
  for (let k = 0; k < d; k++) {
    solutions.push(x0 + k * mRed);
  }

  if (d > 1) {
    steps.push(
      `Liệt kê đủ ${d} nghiệm x_k = ${x0} + k\\cdot ${mRed}\\; (k=0..${d - 1}): \\{${solutions.map((x) => `\\overline{${x}}`).join(', ')}\\}.`
    );
  } else {
    steps.push(`Kết luận: \\bar{x} = \\overline{${x0}} \\text{ trong } \\mathbb{Z}_{${mod}}.`);
  }

  return {
    ok: true,
    solvable: true,
    d,
    a,
    b,
    c,
    mod,
    aNorm,
    rhs,
    aRed,
    bRed,
    mRed,
    invRaw,
    inv,
    x0,
    solutions,
    euclid: euc,
    steps,
  };
}

// Prime factorization returning Map-ordered array [{ p, exp }]
export function factorizeInt(nInput) {
  let n = absInt(Math.trunc(Number(nInput)));
  if (!Number.isFinite(n) || n < 1) return null;
  if (n === 1) return [];
  const factors = [];
  let p = 2;
  while (p * p <= n) {
    if (n % p === 0) {
      let exp = 0;
      while (n % p === 0) {
        n = Math.floor(n / p);
        exp++;
      }
      factors.push({ p, exp });
    }
    p = p === 2 ? 3 : p + 2;
  }
  if (n > 1) factors.push({ p: n, exp: 1 });
  return factors;
}

export function factorsToLatex(factors) {
  if (!factors || factors.length === 0) return '1';
  return factors.map(({ p, exp }) => (exp === 1 ? `${p}` : `${p}^{${exp}}`)).join(' \\cdot ');
}

export function factorizeAndCountDivisors(AInput, divByInput = null) {
  const A = Math.trunc(Number(AInput));
  if (!Number.isFinite(A) || A < 1 || A > 1e13) {
    return { ok: false, error: 'Vui lòng nhập số nguyên dương A từ 1 đến 10^13.' };
  }
  const factors = factorizeInt(A);
  const tauPositive = factors.reduce((acc, f) => acc * (f.exp + 1), 1);
  const tauInteger = 2 * tauPositive;
  const unitaryCount = 2 ** factors.length;

  let divByResult = null;
  if (divByInput !== null && divByInput !== '' && Number(divByInput) >= 1) {
    const dVal = Math.trunc(Number(divByInput));
    const dFactors = factorizeInt(dVal);
    const aMap = new Map(factors.map((f) => [f.p, f.exp]));
    let possible = true;
    const missing = [];
    for (const df of dFactors) {
      const aExp = aMap.get(df.p) || 0;
      if (df.exp > aExp) {
        possible = false;
        missing.push(`${df.p}^{${df.exp}}`);
      }
    }
    if (!possible) {
      divByResult = {
        d: dVal,
        dLatex: factorsToLatex(dFactors),
        count: 0,
        formulaLatex: `0 \\text{ (vì } ${missing.join(', ')} \\text{ không chia hết } A\\text{)}`,
      };
    } else {
      const dMap = new Map(dFactors.map((f) => [f.p, f.exp]));
      const terms = factors.map((f) => {
        const sub = dMap.get(f.p) || 0;
        return f.exp - sub + 1;
      });
      const count = terms.reduce((acc, t) => acc * t, 1);
      divByResult = {
        d: dVal,
        dLatex: factorsToLatex(dFactors),
        count,
        terms,
        formulaLatex: `${terms.join(' \\cdot ')} = ${count}`,
      };
    }
  }

  return {
    ok: true,
    A,
    factors,
    latex: factorsToLatex(factors),
    tauPositive,
    tauInteger,
    unitaryCount,
    tauFormulaLatex: factors.length
      ? `${factors.map((f) => `(${f.exp}+1)`).join(' \\cdot ')} = ${tauPositive}`
      : '1',
    divByResult,
  };
}

// Base conversion helper: Hex & Oct -> Bin groups -> Sum -> Bin & Hex
export function baseConvertAndAdd(hexRaw, octRaw) {
  const hexClean = String(hexRaw || '').trim().toUpperCase().replace(/^0X/, '');
  const octClean = String(octRaw || '').trim().replace(/^0O/, '');
  if (!/^[0-9A-F]+$/.test(hexClean)) {
    return { ok: false, error: 'Số hệ 16 chỉ gồm 0-9 và A-F.' };
  }
  if (!/^[0-7]+$/.test(octClean)) {
    return { ok: false, error: 'Số hệ 8 chỉ gồm 0-7.' };
  }

  const hexVal = parseInt(hexClean, 16);
  const octVal = parseInt(octClean, 8);
  const sum = hexVal + octVal;

  const hexGroups = hexClean.split('').map((ch) => ({
    digit: ch,
    bits: parseInt(ch, 16).toString(2).padStart(4, '0'),
  }));
  const octGroups = octClean.split('').map((ch) => ({
    digit: ch,
    bits: parseInt(ch, 8).toString(2).padStart(3, '0'),
  }));

  const sumBin = sum.toString(2);
  const sumHex = sum.toString(16).toUpperCase();
  const sumOct = sum.toString(8);

  return {
    ok: true,
    hexClean,
    octClean,
    hexVal,
    octVal,
    hexGroups,
    octGroups,
    hexBin: hexVal.toString(2),
    octBin: octVal.toString(2),
    sum,
    sumBin,
    sumHex,
    sumOct,
  };
}

export function modPow(base, exp, mod) {
  let b = BigInt(posMod(Math.trunc(base), Math.trunc(mod)));
  let e = BigInt(Math.trunc(exp));
  const m = BigInt(Math.trunc(mod));
  let res = 1n;
  while (e > 0n) {
    if (e % 2n === 1n) res = (res * b) % m;
    b = (b * b) % m;
    e /= 2n;
  }
  return Number(res);
}

export function isPrimeInt(p) {
  const n = Math.trunc(Number(p));
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

export function fermatModPow(baseInput, expInput, primeInput) {
  const a = Math.trunc(Number(baseInput));
  const e = Math.trunc(Number(expInput));
  const p = Math.trunc(Number(primeInput));

  if (!Number.isFinite(a) || !Number.isFinite(e) || !Number.isFinite(p) || e < 0 || p < 2) {
    return { ok: false, error: 'Nhập số nguyên hợp lệ (e >= 0, p >= 2).' };
  }
  const aMod = posMod(a, p);
  const result = modPow(aMod, e, p);

  if (aMod === 0) {
    return {
      ok: true,
      a,
      e,
      p,
      result: e === 0 ? 1 : 0,
      isPrime: isPrimeInt(p),
      cycle: 1,
      steps: [`${a} \\equiv 0 \\pmod{${p}} \\implies ${a}^{${e}} \\equiv ${e === 0 ? 1 : 0} \\pmod{${p}}.`],
    };
  }

  const prime = isPrimeInt(p);
  const steps = [];
  if (prime) {
    // Find smallest multiplicative order dividing p-1
    let order = p - 1;
    for (let k = 1; k < p; k++) {
      if ((p - 1) % k === 0 && modPow(aMod, k, p) === 1) {
        order = k;
        break;
      }
    }
    const qF = Math.floor(e / (p - 1));
    const rF = e % (p - 1);
    steps.push(`Vì ${p} là số nguyên tố và (${a}, ${p}) = 1, theo Fermat nhỏ: ${aMod}^{${p - 1}} \\equiv 1 \\pmod{${p}}.`);
    if (order < p - 1) {
      const qO = Math.floor(e / order);
      const rO = e % order;
      steps.push(`Rút gọn bậc nhỏ nhất: ${aMod}^{${order}} \\equiv 1 \\pmod{${p}}.`);
      steps.push(`Viết ${e} = ${order} \\cdot ${qO} + ${rO} \\implies ${a}^{${e}} \\equiv (${aMod}^{${order}})^{${qO}} \\cdot ${aMod}^{${rO}} \\equiv ${result} \\pmod{${p}}.`);
    } else {
      steps.push(`Viết ${e} = ${p - 1} \\cdot ${qF} + ${rF} \\implies ${a}^{${e}} \\equiv ${aMod}^{${rF}} \\equiv ${result} \\pmod{${p}}.`);
    }
    return { ok: true, a, e, p, aMod, result, isPrime: true, order, steps };
  }

  steps.push(`Lưu ý: ${p} không phải số nguyên tố (tính trực tiếp bằng lũy thừa nhanh).`);
  steps.push(`${a}^{${e}} \\equiv ${result} \\pmod{${p}}.`);
  return { ok: true, a, e, p, aMod, result, isPrime: false, order: null, steps };
}
