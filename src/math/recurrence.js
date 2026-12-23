import {
  Frac,
  solveLinearSystem,
  polyToLatex,
  isPerfectSquareBigInt,
} from './fraction.js';

function formatPolyTemplate(degree) {
  if (degree === 0) return 'A';
  if (degree === 1) return 'An + B';
  if (degree === 2) return 'An^2 + Bn + C';
  return 'Q_r(n)';
}

function formatBetaPower(beta) {
  const b = Frac.from(beta);
  if (b.isOne()) return '';
  if (b.isNeg() || !b.isInt()) return `\\left(${b.toLatex()}\\right)^n`;
  return `${b.toLatex()}^n`;
}

function formatBetaPowerAfterPoly(beta, polyStr, needParens) {
  const b = Frac.from(beta);
  if (b.isOne()) return polyStr;
  const wrapped = needParens ? `\\left(${polyStr}\\right)` : polyStr;
  const bStr = b.isNeg() || !b.isInt() ? `\\left(${b.toLatex()}\\right)^n` : `${b.toLatex()}^n`;
  return `${wrapped} \\cdot ${bStr}`;
}

// Evaluate exact quadratic roots of a*r^2 + b*r + c = 0
export function analyzeCharacteristic(aVal, bVal, cVal) {
  const a = Frac.from(aVal);
  const b = Frac.from(bVal);
  const c = Frac.from(cVal);
  if (a.isZero()) {
    if (b.isZero()) {
      return { valid: false, error: 'Hệ số a và b không thể cùng bằng 0.' };
    }
    const r = c.neg().div(b);
    return {
      valid: true,
      order: 1,
      isRational: true,
      isDouble: false,
      roots: [r],
      disc: null,
      equationLatex: `${polyToLatex([c, b], '\\lambda')} = 0`,
      rootsLatex: `\\lambda = ${r.toLatex()}`,
      homogeneousLatex: r.isOne()
        ? 'c_1'
        : `c_1 \\cdot ${r.isNeg() || !r.isInt() ? `\\left(${r.toLatex()}\\right)^n` : `${r.toLatex()}^n`}`,
    };
  }

  // Normalize to monic: r^2 + p*r + q = 0
  const p = b.div(a);
  const q = c.div(a);
  const disc = p.mul(p).sub(q.mul(4));
  const eqLatex = `${polyToLatex([q, p, 1], 'r')} = 0`;

  if (disc.isZero()) {
    const r0 = p.neg().div(2);
    const pow = formatBetaPower(r0);
    return {
      valid: true,
      order: 2,
      isRational: true,
      isDouble: true,
      roots: [r0, r0],
      disc,
      equationLatex: eqLatex,
      rootsLatex: `r_1 = r_2 = ${r0.toLatex()} \\text{ (nghiệm kép)}`,
      homogeneousLatex: r0.isOne()
        ? '(c_1 + c_2 n)'
        : `(c_1 + c_2 n) \\cdot ${pow}`,
    };
  }

  if (disc.num > 0n) {
    const sqNum = isPerfectSquareBigInt(disc.num);
    const sqDen = isPerfectSquareBigInt(disc.den);
    if (sqNum !== null && sqDen !== null) {
      const sqrtDisc = new Frac(sqNum, sqDen);
      const r1 = p.neg().add(sqrtDisc).div(2);
      const r2 = p.neg().sub(sqrtDisc).div(2);
      const t1 = r1.isOne() ? 'c_1' : `c_1 \\cdot ${formatBetaPower(r1)}`;
      const t2 = r2.isOne() ? 'c_2' : `c_2 \\cdot ${formatBetaPower(r2)}`;
      return {
        valid: true,
        order: 2,
        isRational: true,
        isDouble: false,
        roots: [r1, r2],
        disc,
        equationLatex: eqLatex,
        rootsLatex: `r_1 = ${r1.toLatex()},\\; r_2 = ${r2.toLatex()}`,
        homogeneousLatex: `${t1} + ${t2}`,
      };
    }

    const discApprox = Math.sqrt(disc.toNumber());
    const r1Approx = (-p.toNumber() + discApprox) / 2;
    const r2Approx = (-p.toNumber() - discApprox) / 2;
    return {
      valid: true,
      order: 2,
      isRational: false,
      isDouble: false,
      isComplex: false,
      roots: [],
      disc,
      equationLatex: eqLatex,
      rootsLatex: `r_{1,2} = \\frac{${p.neg().toLatex()} \\pm \\sqrt{${disc.toLatex()}}}{2} \\approx ${r1Approx.toFixed(3)},\\; ${r2Approx.toFixed(3)}`,
      homogeneousLatex: `c_1 r_1^n + c_2 r_2^n`,
    };
  }

  const realPart = -p.toNumber() / 2;
  const imagPart = Math.sqrt(-disc.toNumber()) / 2;
  return {
    valid: true,
    order: 2,
    isRational: false,
    isDouble: false,
    isComplex: true,
    roots: [],
    disc,
    equationLatex: eqLatex,
    rootsLatex: `r_{1,2} = ${realPart.toFixed(2)} \\pm ${imagPart.toFixed(2)}i \\text{ (nghiệm phức)}`,
    homogeneousLatex: `\\text{(Ít gặp trong đề 90 phút HCMUS)}`,
  };
}

// Quick Resonance Checker for Lab 1
export function analyzeResonance(aVal, bVal, cVal, betaVal, degree) {
  const charInfo = analyzeCharacteristic(aVal, bVal, cVal);
  if (!charInfo.valid) return charInfo;
  const beta = Frac.from(betaVal);
  const deg = Number(degree);

  let multiplicity = 0;
  if (charInfo.isRational) {
    multiplicity = charInfo.roots.filter((r) => r.eq(beta)).length;
  }

  const qStr = formatPolyTemplate(deg);
  const nFactor = multiplicity === 0 ? '' : multiplicity === 1 ? 'n' : 'n^2';
  const needParens = deg >= 1 || multiplicity > 0;
  const polyPart =
    multiplicity === 0
      ? qStr
      : deg === 0
        ? `${nFactor}${qStr}`
        : `${nFactor}(${qStr})`;

  const rhsPart = formatBetaPowerAfterPoly(beta, qStr, deg >= 1);
  const particularLatex = formatBetaPowerAfterPoly(
    beta,
    polyPart,
    !beta.isOne() && deg >= 1 && multiplicity === 0
  );

  const label =
    multiplicity === 0
      ? 'Không cộng hưởng ($\\beta$ không là nghiệm PTĐT)'
      : multiplicity === 1
        ? 'Cộng hưởng đơn ($\\beta$ là nghiệm đơn PTĐT): nhân thêm $n$'
        : 'Cộng hưởng kép ($\\beta$ là nghiệm kép PTĐT): nhân thêm $n^2$';

  return {
    ...charInfo,
    beta,
    degree: deg,
    multiplicity,
    resonanceLabel: label,
    rhsTemplateLatex: rhsPart,
    particularLatex:
      multiplicity === 0 && deg === 0
        ? beta.isOne()
          ? 'A'
          : `A \\cdot ${formatBetaPower(beta)}`
        : particularLatex,
    nFactor,
  };
}

// Full exact solver for: a_{n+2} + p a_{n+1} + q a_n = (c0 + c1*n + c2*n^2) * beta^n, n >= 0
export function solveSecondOrder({ p, q, beta, polyCoeffs, a0, a1 }) {
  const pf = Frac.from(p);
  const qf = Frac.from(q);
  const bf = Frac.from(beta);
  const init0 = Frac.from(a0);
  const init1 = Frac.from(a1);

  if (bf.isZero()) {
    return {
      ok: false,
      error: 'Cơ số β phải khác 0 để áp dụng phương pháp nghiệm riêng chuẩn.',
    };
  }

  // Trim trailing zero polynomial coefficients
  const rawPoly = polyCoeffs.map((v) => Frac.from(v));
  let deg = rawPoly.length - 1;
  while (deg > 0 && rawPoly[deg].isZero()) deg--;
  const rhsPoly = rawPoly.slice(0, deg + 1);
  const isRhsZero = rhsPoly.length === 1 && rhsPoly[0].isZero();

  const charInfo = analyzeCharacteristic(1, pf, qf);
  if (!charInfo.isRational) {
    return {
      ok: false,
      error:
        'PTĐT có nghiệm vô tỉ hoặc phức. App hỗ trợ giải chính xác hoàn toàn khi PTĐT có nghiệm hữu tỉ (phù hợp 100% đề HCMUS).',
      charInfo,
    };
  }

  const [r1, r2] = charInfo.roots;
  const multiplicity = isRhsZero ? 0 : charInfo.roots.filter((r) => r.eq(bf)).length;

  const evalPoly = (coeffs, n) => {
    let acc = Frac.zero();
    for (let i = coeffs.length - 1; i >= 0; i--) {
      acc = acc.mul(n).add(coeffs[i]);
    }
    return acc;
  };

  // Solve for particular solution coefficients B_0..B_deg in:
  // a_n^(p) = n^m * (sum B_j n^j) * beta^n
  let bCoeffs = [];
  let particularFullCoeffs = [Frac.zero()]; // polynomial P(n) such that a_n^(p) = P(n) * beta^n
  let particularFormLatex = '0';
  let particularLatex = '0';

  if (!isRhsZero) {
    const numUnknowns = deg + 1;
    const b2 = bf.mul(bf);
    const mat = [];
    const rhsVec = [];

    for (let k = 0; k < numUnknowns; k++) {
      const n = Frac.from(k);
      const row = [];
      for (let j = 0; j < numUnknowns; j++) {
        const term = (x) => {
          const xv = Frac.from(x);
          return xv.pow(multiplicity + j);
        };
        // Divided by beta^n: beta^2 * f(n+2) + p * beta * f(n+1) + q * f(n)
        const val = b2
          .mul(term(k + 2))
          .add(pf.mul(bf).mul(term(k + 1)))
          .add(qf.mul(term(k)));
        row.push(val);
      }
      mat.push(row);
      rhsVec.push(evalPoly(rhsPoly, n));
    }

    const sol = solveLinearSystem(mat, rhsVec);
    if (!sol) {
      return {
        ok: false,
        error: 'Không giải được hệ đồng nhất hệ số cho nghiệm riêng.',
      };
    }
    bCoeffs = sol;
    particularFullCoeffs = new Array(multiplicity + deg + 1).fill(Frac.zero());
    for (let j = 0; j <= deg; j++) {
      particularFullCoeffs[multiplicity + j] = bCoeffs[j];
    }

    const qTemplate = formatPolyTemplate(deg);
    const nMul = multiplicity === 0 ? '' : multiplicity === 1 ? 'n' : 'n^2';
    const formPoly =
      multiplicity === 0
        ? qTemplate
        : deg === 0
          ? `${nMul}${qTemplate}`
          : `${nMul}(${qTemplate})`;
    particularFormLatex = bf.isOne()
      ? formPoly
      : `${multiplicity === 0 && deg >= 1 ? `(${formPoly})` : formPoly} \\cdot ${formatBetaPower(bf)}`;

    const pLatex = polyToLatex(particularFullCoeffs, 'n');
    const needParens = particularFullCoeffs.filter((c) => !c.isZero()).length > 1 || (bf.toLatex() !== '1' && pLatex.startsWith('-'));
    particularLatex = bf.isOne()
      ? pLatex
      : `${needParens ? `(${pLatex})` : pLatex} \\cdot ${formatBetaPower(bf)}`;
  }

  const evalParticular = (n) => {
    if (isRhsZero) return Frac.zero();
    return evalPoly(particularFullCoeffs, Frac.from(n)).mul(bf.pow(n));
  };

  // Solve for c1, c2 from a_0 and a_1: a_n^(h) = a_n - a_n^(p)
  const h0 = init0.sub(evalParticular(0));
  const h1 = init1.sub(evalParticular(1));

  let cMat;
  if (charInfo.isDouble) {
    cMat = [
      [Frac.one(), Frac.zero()],
      [r1, r1],
    ];
  } else {
    cMat = [
      [Frac.one(), Frac.one()],
      [r1, r2],
    ];
  }

  const cSol = solveLinearSystem(cMat, [h0, h1]);
  if (!cSol) {
    return { ok: false, error: 'Không giải được hệ tìm c₁, c₂.' };
  }
  const [c1, c2] = cSol;

  const evalHomogeneous = (n) => {
    if (charInfo.isDouble) {
      return c1.add(c2.mul(n)).mul(r1.pow(n));
    }
    return c1.mul(r1.pow(n)).add(c2.mul(r2.pow(n)));
  };

  const evalClosed = (n) => evalHomogeneous(n).add(evalParticular(n));

  // Verify n = 0..5 recursively vs closed form
  const recVals = [init0, init1];
  for (let n = 0; n < 4; n++) {
    const rhsVal = isRhsZero ? Frac.zero() : evalPoly(rhsPoly, Frac.from(n)).mul(bf.pow(n));
    const next = rhsVal.sub(pf.mul(recVals[n + 1])).sub(qf.mul(recVals[n]));
    recVals.push(next);
  }

  const verificationTable = [];
  let allMatch = true;
  for (let n = 0; n <= 5; n++) {
    const closed = evalClosed(n);
    const match = closed.eq(recVals[n]);
    if (!match) allMatch = false;
    verificationTable.push({
      n,
      recursive: recVals[n],
      closed,
      match,
    });
  }

  // Format final closed-form answer nicely
  const formatTermWithPower = (coeff, base) => {
    if (coeff.isZero()) return '';
    if (base.isOne()) return coeff.toLatex();
    const pow = formatBetaPower(base);
    if (coeff.isOne()) return pow;
    if (coeff.isNegOne()) return `-${pow}`;
    return `${coeff.toLatex()} \\cdot ${pow}`;
  };

  let homFinalLatex = '';
  if (charInfo.isDouble) {
    const inner = polyToLatex([c1, c2], 'n');
    if (inner !== '0') {
      const needParens = !c1.isZero() && !c2.isZero();
      const wrapped = needParens ? `(${inner})` : inner;
      homFinalLatex = r1.isOne() ? inner : `${wrapped} \\cdot ${formatBetaPower(r1)}`;
    }
  } else {
    const parts = [];
    if (!c1.isZero()) {
      const t1 = formatTermWithPower(c1, r1);
      parts.push(t1);
    }
    if (!c2.isZero()) {
      const absC2 = c2.abs();
      const sign = parts.length === 0 ? (c2.isNeg() ? '-' : '') : c2.isNeg() ? ' - ' : ' + ';
      const magStr = r2.isOne()
        ? absC2.toLatex()
        : absC2.isOne()
          ? formatBetaPower(r2)
          : `${absC2.toLatex()} \\cdot ${formatBetaPower(r2)}`;
      parts.push(`${sign}${magStr}`);
    }
    homFinalLatex = parts.join('');
  }

  let finalLatex = '';
  if (!homFinalLatex && isRhsZero) {
    finalLatex = '0';
  } else if (!homFinalLatex) {
    finalLatex = particularLatex;
  } else if (isRhsZero) {
    finalLatex = homFinalLatex;
  } else if (bf.eq(r1) && charInfo.isDouble) {
    const combined = [c1, c2];
    for (let i = 0; i < particularFullCoeffs.length; i++) {
      combined[i] = (combined[i] || Frac.zero()).add(particularFullCoeffs[i]);
    }
    const inner = polyToLatex(combined, 'n');
    finalLatex = r1.isOne() ? inner : `(${inner}) \\cdot ${formatBetaPower(r1)}`;
  } else if (!charInfo.isDouble && (bf.eq(r1) || bf.eq(r2))) {
    // Combine matching simple-root resonance term cleanly
    const otherCoeff = bf.eq(r1) ? c2 : c1;
    const otherRoot = bf.eq(r1) ? r2 : r1;
    const matchedCoeff = bf.eq(r1) ? c1 : c2;
    const combined = [...particularFullCoeffs];
    combined[0] = (combined[0] || Frac.zero()).add(matchedCoeff);
    const inner = polyToLatex(combined, 'n');
    const combinedTerm = bf.isOne()
      ? inner
      : `${combined.filter((c) => !c.isZero()).length > 1 || inner.startsWith('-') ? `(${inner})` : inner} \\cdot ${formatBetaPower(bf)}`;
    if (otherCoeff.isZero()) {
      finalLatex = combinedTerm;
    } else {
      const otherTerm = formatTermWithPower(otherCoeff, otherRoot);
      const sep = combinedTerm.startsWith('-') ? ' - ' : ' + ';
      const rightStr = combinedTerm.startsWith('-') ? combinedTerm.slice(1) : combinedTerm;
      finalLatex = `${otherTerm}${sep}${rightStr}`;
    }
  } else {
    const sep = particularLatex.startsWith('-') ? ' - ' : ' + ';
    const rightStr = particularLatex.startsWith('-') ? particularLatex.slice(1) : particularLatex;
    finalLatex = `${homFinalLatex}${sep}${rightStr}`;
  }

  const eqLhsLatex = `a_{n+2}${pf.toCoeffLatex(false, 'a_{n+1}')}${qf.toCoeffLatex(false, 'a_n')}`;
  const rhsPolyStr = polyToLatex(rhsPoly, 'n');
  const eqRhsLatex = isRhsZero
    ? '0'
    : bf.isOne()
      ? rhsPolyStr
      : `${rhsPoly.filter((c) => !c.isZero()).length > 1 ? `(${rhsPolyStr})` : rhsPolyStr} \\cdot ${formatBetaPower(bf)}`;

  const steps = [
    {
      title: 'Phương trình đặc trưng & Nghiệm thuần nhất',
      latex: `${charInfo.equationLatex} \\implies ${charInfo.rootsLatex} \\implies a_n^{(h)} = ${charInfo.homogeneousLatex}`,
    },
    isRhsZero
      ? {
          title: 'Phương trình thuần nhất',
          latex: 'f(n) = 0 \\implies a_n^{(p)} = 0',
        }
      : {
          title: 'Xác định dạng nghiệm riêng (kiểm tra cộng hưởng)',
          latex: `\\beta = ${bf.toLatex()},\\; r = ${deg},\\; \\text{bội } m = ${multiplicity} \\implies a_n^{(p)} = ${particularFormLatex}`,
        },
  ];

  if (!isRhsZero) {
    const coeffNames = ['A', 'B', 'C'];
    const solvedList = bCoeffs
      .map((val, idx) => `${coeffNames[idx]} = ${val.toLatex()}`)
      .join(',\\; ');
    steps.push({
      title: 'Thế vào HTĐQ & Đồng nhất hệ số',
      latex: `${solvedList} \\implies a_n^{(p)} = ${particularLatex}`,
    });
  }

  steps.push({
    title: 'Thay điều kiện đầu vào nghiệm tổng quát $a_n = a_n^{(h)} + a_n^{(p)}$',
    latex: `\\begin{cases} a_0 = ${init0.toLatex()} \\\\ a_1 = ${init1.toLatex()} \\end{cases} \\implies c_1 = ${c1.toLatex()},\\; c_2 = ${c2.toLatex()}`,
  });

  steps.push({
    title: 'Kết luận công thức tổng quát',
    latex: `a_n = ${finalLatex} \\quad (\\forall n \\ge 0)`,
  });

  return {
    ok: true,
    equationLatex: `${eqLhsLatex} = ${eqRhsLatex}`,
    charInfo,
    multiplicity,
    bCoeffs,
    c1,
    c2,
    particularFormLatex,
    particularLatex,
    finalLatex,
    steps,
    verificationTable,
    allMatch,
  };
}
