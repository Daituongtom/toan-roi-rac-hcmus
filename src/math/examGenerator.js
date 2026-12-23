import { solveSecondOrder } from './recurrence.js';
import {
  extendedEuclid,
  gcdInt,
  solveLinearCongruence,
  factorizeAndCountDivisors,
} from './numberTheory.js';
import { analyzeBinaryRelation, buildHasseDivisibility } from './relations.js';
import { solveKarnaugh, mintermToBits } from './karnaugh.js';
import { Frac, polyToLatex } from './fraction.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatBetaPow(beta) {
  if (beta === 1) return '';
  if (beta < 0) return `(${beta})^n`;
  return `${beta}^n`;
}

// Generate a fresh, verified 4-question (10.0 pt) HCMUS exam
export function generateRandomExam() {
  const id = `rand-${Date.now()}-${randInt(100, 999)}`;

  // --- Q1 (1.5đ): 2nd-order linear non-homogeneous recurrence ---
  const rootPairs = [
    [2, 2],
    [3, 3],
    [-2, -2],
    [2, 3],
    [3, -2],
    [1, 3],
    [1, -2],
    [2, -1],
    [4, 2],
  ];
  const [r1, r2] = pick(rootPairs);
  const p = -(r1 + r2);
  const q = r1 * r2;

  const isDouble = r1 === r2;
  const resonant = Math.random() < 0.55;
  let beta;
  if (resonant) {
    beta = pick(isDouble ? [r1] : [r1, r2]);
  } else {
    const candidates = [-2, 1, 2, 3, 4].filter((v) => v !== r1 && v !== r2);
    beta = pick(candidates);
  }
  // Pick neat particular polynomial so solved coefficients are integers
  // Start from desired a_n^(p) = n^m * (B1*n + B0) * beta^n and compute RHS forward!
  const m = r1 === beta && r2 === beta ? 2 : r1 === beta || r2 === beta ? 1 : 0;
  const b1 = pick([1, -1, 2]);
  const b0 = pick([-2, -1, 1, 2, 3]);
  const evalP = (n) => {
    const base = n ** m * (b1 * n + b0);
    return base * beta ** n;
  };
  // Compute RHS/beta^n at n=0,1 => exact linear RHS (c1*n + c0)
  const rhsAt = (n) => {
    const val = evalP(n + 2) + p * evalP(n + 1) + q * evalP(n);
    return val / beta ** n;
  };
  const rhs0 = Math.round(rhsAt(0));
  const rhs1 = Math.round(rhsAt(1));
  const A_rhs = rhs1 - rhs0;
  const B_rhs = rhs0;

  // Choose clean c1, c2 for homogeneous part
  const c1 = pick([-2, -1, 1, 2, 3]);
  const c2 = pick([-2, -1, 1, 2]);
  const evalH = (n) => (isDouble ? (c1 + c2 * n) * r1 ** n : c1 * r1 ** n + c2 * r2 ** n);
  const a0 = Math.round(evalH(0) + evalP(0));
  const a1 = Math.round(evalH(1) + evalP(1));

  const recSol = solveSecondOrder({
    p,
    q,
    beta,
    polyCoeffs: [B_rhs, A_rhs],
    a0,
    a1,
  });

  // Fallback check if RHS became zero
  const rhsPolyStr = polyToLatex([B_rhs, A_rhs], 'n');
  const rhsLatex =
    beta === 1
      ? rhsPolyStr
      : `${A_rhs !== 0 && B_rhs !== 0 ? `(${rhsPolyStr})` : rhsPolyStr}\\cdot ${formatBetaPow(beta)}`;

  const q1 = {
    id: `${id}-q1`,
    title: 'Câu 1 (1,5 điểm): Hệ thức đệ quy (Chương 4)',
    points: 1.5,
    chapter: 4,
    promptLatex: `a_0 = ${a0},\\; a_1 = ${a1};\\quad a_{n+2}${Frac.from(p).toCoeffLatex(false, 'a_{n+1}')}${Frac.from(q).toCoeffLatex(false, 'a_n')} = ${rhsLatex}\\; (\\forall n \\ge 0).`,
    promptText: 'Tìm công thức tổng quát của dãy số:',
    steps: recSol.ok
      ? recSol.steps.map((st) => ({ label: st.title, latex: st.latex }))
      : [{ label: 'Lỗi sinh câu hỏi', latex: recSol.error || '' }],
    finalLatex: recSol.ok ? `a_n = ${recSol.finalLatex}` : '',
  };

  // --- Q2 (3.5đ): Euclide, Congruence, Factorization ---
  const dTarget = pick([3, 5, 7, 9, 11, 13]);
  let qSimp = randInt(55, 190);
  let pSimp = randInt(Math.max(qSimp + 40, 140), 420);
  while (gcdInt(pSimp, qSimp) !== 1) {
    pSimp++;
  }
  const mVal = pSimp * dTarget;
  const nVal = qSimp * dTarget;
  const euc = extendedEuclid(mVal, nVal);

  const bCong = randInt(7, 45);
  const congSol = solveLinearCongruence(qSimp, bCong, 0, pSimp);

  const e2 = randInt(2, 4);
  const e3 = randInt(2, 4);
  const e5 = randInt(1, 2);
  const e7 = randInt(1, 2);
  const e11 = randInt(0, 2);
  const AVal = 2 ** e2 * 3 ** e3 * 5 ** e5 * 7 ** e7 * 11 ** e11;
  const divK = pick([6, 10, 12, 15]);
  const factSol = factorizeAndCountDivisors(AVal, divK);

  const q2 = {
    id: `${id}-q2`,
    title: 'Câu 2 (3,5 điểm): Số nguyên, Euclide & Đồng dư (Chương 5)',
    points: 3.5,
    chapter: 5,
    promptText: `Cho m = ${mVal}, n = ${nVal} và A = ${AVal.toLocaleString('en-US')}.`,
    promptLatex: `\\begin{aligned}&\\text{a) Tìm } d = (m, n),\\; r, s \\in \\mathbb{Z}: d = rm + sn;\\text{ rút gọn } \\frac{m}{n};\\; e = [m, n];\\; u, v: \\frac{1}{e} = \\frac{u}{m} + \\frac{v}{n}.\\\\ &\\text{b) Áp dụng câu a, giải } ${qSimp}\\bar{x} = \\overline{${bCong}} \\text{ trong } \\mathbb{Z}_{${pSimp}}.\\\\ &\\text{c) Phân tích } A \\text{ ra TSNT. Hỏi } A \\text{ có bao nhiêu ước nguyên và ước dương chia hết cho } ${divK}?\\end{aligned}`,
    steps: [
      {
        label: 'Câu a: Thuật chia Euclide tìm d = (m, n)',
        latex: euc.steps
          .map((st) => `${st.a} = ${st.q}\\cdot ${st.b} + ${st.r}`)
          .join(';\\quad ') + ` \\implies d = ${euc.d}.`,
      },
      {
        label: 'Câu a: Truy ngược tìm r, s',
        latex: `${euc.d} = (${euc.r})\\cdot ${mVal} + (${euc.s})\\cdot ${nVal} \\implies r = ${euc.r},\\; s = ${euc.s}.`,
      },
      {
        label: 'Câu a: Tối giản, BCNN và đổi chéo u, v',
        latex: `\\frac{m}{n} = \\frac{${euc.mSimp}}{${euc.nSimp}},\\quad e = ${euc.e},\\quad \\frac{1}{${euc.e}} = \\frac{${euc.u}}{${mVal}} + \\frac{${euc.v}}{${nVal}} \\implies u = ${euc.u},\\; v = ${euc.v}.`,
      },
      {
        label: `Câu b: Giải trong $\\mathbb{Z}_{${pSimp}}$`,
        latex: congSol.steps.join(' \\\\ '),
      },
      {
        label: 'Câu c: Phân tích thừa số nguyên tố',
        latex: `A = ${factSol.latex}.`,
      },
      {
        label: 'Câu c: Đếm ước dương, ước nguyên và ước chia hết',
        latex: `\\tau(A) = ${factSol.tauFormulaLatex} \\implies \\text{ước nguyên} = 2\\cdot ${factSol.tauPositive} = ${factSol.tauInteger}.\\\\ \\text{Ước dương chia hết cho } ${divK} = ${factSol.divByResult.dLatex}:\\; ${factSol.divByResult.formulaLatex}.`,
      },
    ],
    finalLatex: `d=${euc.d},\\; (u,v)=(${euc.u},${euc.v}),\\; \\bar{x}=\\overline{${congSol.solutions[0]}},\\; \\text{ước nguyên}=${factSol.tauInteger},\\; \\text{ước }\\vdots ${divK}=${factSol.divByResult.count}`,
  };

  // --- Q3 (3.0đ): Binary relation on {1,2,3,4} + Hasse ---
  const relSpecs = [
    { desc: '|x - y| \\le 1', fn: (x, y) => Math.abs(x - y) <= 1 },
    { desc: '|x - y| \\ge 2', fn: (x, y) => Math.abs(x - y) >= 2 },
    { desc: 'x + y \\le 5', fn: (x, y) => x + y <= 5 },
    { desc: '(x - y) \\vdots 2', fn: (x, y) => Math.abs(x - y) % 2 === 0 },
    { desc: 'x \\le y + 1', fn: (x, y) => x <= y + 1 },
    { desc: 'x \\mid y', fn: (x, y) => y % x === 0 },
  ];
  const rel = pick(relSpecs);
  const S4 = [1, 2, 3, 4];
  const mat = S4.map((x) => S4.map((y) => (rel.fn(x, y) ? 1 : 0)));
  const relRes = analyzeBinaryRelation(mat, S4);

  const hasseSets = [
    [1, 2, 3, 6, 9, 12, 18, 36],
    [2, 3, 5, 6, 10, 15, 30],
    [1, 2, 4, 5, 8, 10, 20, 40],
    [2, 3, 4, 6, 8, 12, 16, 24],
    [1, 3, 5, 9, 15, 25, 45],
    [2, 5, 6, 10, 15, 20, 30, 60],
  ];
  const T = pick(hasseSets);
  const hasse = buildHasseDivisibility(T);

  const propSummary = [
    `Phản xạ: ${relRes.reflexive.ok ? '\\text{Có}' : `\\text{Không } (${relRes.reflexive.counter})`}`,
    `Đối xứng: ${relRes.symmetric.ok ? '\\text{Có}' : `\\text{Không } (${relRes.symmetric.counter})`}`,
    `Phản xứng: ${relRes.antisymmetric.ok ? '\\text{Có}' : `\\text{Không } (${relRes.antisymmetric.counter})`}`,
    `Truyền: ${relRes.transitive.ok ? '\\text{Có}' : `\\text{Không } (${relRes.transitive.counter})`}`,
  ].join(' \\\\ ');

  const matLatex = `M_{\\mathcal{R}} = \\begin{bmatrix}${mat.map((row) => row.join(' & ')).join(' \\\\ ')}\\end{bmatrix}`;

  const q3 = {
    id: `${id}-q3`,
    title: 'Câu 3 (3,0 điểm): Quan hệ hai ngôi & Sơ đồ Hasse (Chương 6)',
    points: 3.0,
    chapter: 6,
    promptText: 'Giải hai ý độc lập sau:',
    promptLatex: `\\begin{aligned}&\\text{a) Trên } S=\\{1,2,3,4\\},\\; x\\mathcal{R}y \\iff ${rel.desc}.\\text{ Viết } \\mathcal{R},\\; M_{\\mathcal{R}},\\text{ xét 4 tính chất.}\\\\&\\text{b) Trên } T=\\{${T.join(', ')}\\}\\text{ với quan hệ } \\mid.\\text{ Vẽ Hasse, tìm min, max, tối tiểu, tối đại.}\\end{aligned}`,
    steps: [
      {
        label: 'Câu a: Tập hợp R và ma trận biểu diễn',
        latex: `\\mathcal{R} = ${relRes.pairsLatex}\\\\ ${matLatex}`,
      },
      {
        label: 'Câu a: Kết luận 4 tính chất',
        latex: propSummary,
      },
      {
        label: 'Câu b: Các cạnh trội trực tiếp trên Hasse',
        latex: hasse.edges.map(([a, b]) => `${a} \\to ${b}`).join(',\\; '),
      },
      {
        label: 'Câu b: Phân loại thứ tự & 4 phần tử đặc biệt',
        latex: `\\text{Thứ tự: } ${hasse.isTotalOrder ? '\\text{Toàn phần}' : `\\text{Bán phần } (${hasse.incomparablePair[0]}, ${hasse.incomparablePair[1]} \\text{ không so sánh được})`} \\\\ \\text{Tối tiểu: } ${hasse.minimal.join(', ')} \\quad|\\quad \\text{Min: } ${hasse.min !== null ? hasse.min : '\\text{Không}'} \\\\ \\text{Tối đại: } ${hasse.maximal.join(', ')} \\quad|\\quad \\text{Max: } ${hasse.max !== null ? hasse.max : '\\text{Không}'}`,
        hasseElements: T,
      },
    ],
    finalLatex: `\\text{Tối tiểu: } ${hasse.minimal.join(', ')};\\; \\text{Min: } ${hasse.min ?? '\\text{Không}'};\\; \\text{Tối đại: } ${hasse.maximal.join(', ')};\\; \\text{Max: } ${hasse.max ?? '\\text{Không}'}`,
  };

  // --- Q4 (2.0đ): 4-var Karnaugh map ---
  const countOnes = randInt(6, 9);
  const allIndices = shuffle(Array.from({ length: 16 }, (_, i) => i));
  // Ensure at least one pair wraps on row or col for practice
  const wrapSeed = pick([
    [0, 8],
    [2, 10],
    [0, 2],
    [4, 6],
    [1, 9],
  ]);
  const chosenSet = new Set(wrapSeed);
  for (const mIdx of allIndices) {
    if (chosenSet.size >= countOnes) break;
    chosenSet.add(mIdx);
  }
  const minterms = Array.from(chosenSet).sort((a, b) => a - b);
  const kSol = solveKarnaugh(minterms);

  const q4 = {
    id: `${id}-q4`,
    title: 'Câu 4 (2,0 điểm): Hàm Boole & Biểu đồ Karnaugh (Chương 7)',
    points: 2.0,
    chapter: 7,
    promptText: 'Cho hàm Boole 4 biến f(x, y, z, t) cho bởi tập các ô bằng 1 (minterm):',
    promptLatex: `f = \\bigvee \\{ ${minterms.map(mintermToBits).join(',\\; ')} \\}`,
    steps: [
      {
        label: 'a) Vẽ biểu đồ Karnaugh Kar(f) theo mã Gray 00 - 01 - 11 - 10',
        latex: `\\text{Có } ${minterms.length} \\text{ ô bằng 1 trên bảng 4x4.}`,
        karnaughMinterms: minterms,
      },
      {
        label: 'a) Xác định tất cả tế bào lớn (Prime Implicants)',
        latex: kSol.primeImplicants
          .map(
            (pi) =>
              `${pi.id} = ${pi.latex}\\; (\\text{cỡ } ${pi.size}${pi.isEssential ? ',\\text{ bắt buộc}' : ''}):\\; \\{${pi.bitsList.join(', ')}\\}`
          )
          .join(' \\\\ '),
      },
      {
        label: `b) Công thức đa thức tối tiểu (${kSol.minimalLatexList.length} đáp án tương đương)`,
        latex: kSol.minimalLatexList.map((expr) => `f = ${expr}`).join(' \\\\ '),
      },
    ],
    finalLatex: `f = ${kSol.minimalLatexList[0]}`,
  };

  return {
    id,
    name: `Đề Thi Thử Ngẫu Nhiên (${new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })})`,
    subtitle: 'Tự sinh theo đúng cấu trúc 4 câu / 10,0 điểm / 90 phút của HCMUS',
    durationMinutes: 90,
    totalPoints: 10,
    isGenerated: true,
    questions: [q1, q2, q3, q4],
  };
}
