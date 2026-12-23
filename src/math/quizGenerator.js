import { extendedEuclid, factorizeAndCountDivisors, gcdInt, posMod } from './numberTheory.js';
import { buildHasseDivisibility } from './relations.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}

function shuffleWithCorrect(correct, distractors) {
  const uniqDistractors = [];
  for (const d of distractors) {
    if (d !== correct && !uniqDistractors.includes(d)) {
      uniqDistractors.push(d);
    }
  }
  const pool = [correct, ...uniqDistractors.slice(0, 3)];
  // Shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return {
    options: pool,
    correctIndex: pool.indexOf(correct),
  };
}

// Generate randomized trap-focused quiz question for a given chapter (or 'all')
export function generateQuizQuestion(chapterFilter = 'all') {
  const generatorsByChapter = {
    4: [genCh4Resonance, genCh4InitTrap, genCh4SumTrick],
    5: [genCh5IntDivisorsTrap, genCh5CrossSwapUV, genCh5ModInverse, genCh5CongruenceCount],
    6: [genCh6RelationCountTrap, genCh6MinVsMinimal, genCh6AntisymmetricTrap],
    7: [genCh7GrayOrderTrap, genCh7WrapTrap, genCh7CellSizeTrap],
  };

  let pool = [];
  if (chapterFilter === 'all') {
    pool = Object.values(generatorsByChapter).flat();
  } else {
    pool = generatorsByChapter[Number(chapterFilter)] || Object.values(generatorsByChapter).flat();
  }
  const fn = pick(pool);
  return fn();
}

function genCh4Resonance() {
  const r = pick([2, 3, -2, -1]);
  const isDouble = Math.random() < 0.45;
  const r2 = isDouble ? r : pick([1, -1, 4, -3].filter((x) => x !== r));
  const p = -(r + r2);
  const q = r * r2;
  const deg = pick([0, 1]);
  const mult = isDouble ? 2 : 1;
  const qStr = deg === 0 ? 'A' : '(An+B)';
  const pStr = r < 0 ? `(${r})^n` : `${r}^n`;
  const multStr = mult === 2 ? 'n^2' : 'n';

  const correct = `$${multStr}${qStr}${pStr}$`;
  const wrong1 = `$${qStr}${pStr}$`;
  const wrong2 = `$${mult === 2 ? 'n' : 'n^2'}${qStr}${pStr}$`;
  const wrong3 = `$${multStr}A${pStr}$`;

  const { options, correctIndex } = shuffleWithCorrect(correct, [
    wrong1,
    wrong2,
    wrong3,
    `$n^3 ${qStr}${pStr}$`,
  ]);

  return {
    id: `q4-res-${Date.now()}-${randInt(1, 999)}`,
    chapter: 4,
    tag: 'Bẫy cộng hưởng',
    prompt: `Cho HTĐQ có PTĐT $r^2 ${p >= 0 ? `+ ${p}` : `- ${Math.abs(p)}`}r ${q >= 0 ? `+ ${q}` : `- ${Math.abs(q)}`} = 0$ và vế phải bậc ${deg} dạng $P_${deg}(n)\\cdot ${pStr}$. Dạng nghiệm riêng $a_n^{(p)}$ đúng là gì?`,
    options,
    correctIndex,
    explanation: `Nghiệm PTĐT là ${isDouble ? `nghiệm kép $r = ${r}$` : `$r_1 = ${r}, r_2 = ${r2}$`}. Vì cơ số $\\beta = ${r}$ trùng nghiệm bội ${mult}, phải nhân thêm $${multStr}$, nên $a_n^{(p)} = ${multStr}${qStr}${pStr}$.`,
  };
}

function genCh4InitTrap() {
  const optionsData = shuffleWithCorrect(
    'Thay $a_0, a_1$ vào $a_n = a_n^{(h)} + a_n^{(p)}$',
    [
      'Thay $a_0, a_1$ vào $a_n^{(h)}$ trước rồi mới cộng $a_n^{(p)}$',
      'Thay $a_0, a_1$ vào $a_n^{(p)}$ để tìm $c_1, c_2$',
      'Bỏ qua $a_n^{(p)}$ khi tính điều kiện ban đầu',
    ]
  );
  return {
    id: `q4-init-${Date.now()}-${randInt(1, 999)}`,
    chapter: 4,
    tag: 'Bẫy điều kiện đầu',
    prompt: 'Khi tìm hằng số $c_1, c_2$ cho hệ thức đệ quy không thuần nhất, thao tác nào đúng?',
    ...optionsData,
    explanation:
      'Bẫy kinh điển! Phải cộng đủ $a_n = a_n^{(h)} + a_n^{(p)}$ rồi mới thay $a_0, a_1$ để giải hệ tìm $c_1, c_2$.',
  };
}

function genCh4SumTrick() {
  const k = pick([2, 3, 5]);
  const optionsData = shuffleWithCorrect(
    `$S_n - S_{n-1} = u_n$ với $S_0 = u_0$ (hoặc $S_1 = u_1$)`,
    [
      `$S_n - S_{n-1} = u_{n-1}$ với $S_0 = 0$`,
      `$S_n = S_{n-1} + S_{n-2} + u_n$`,
      `$S_n + S_{n-1} = u_n$`,
    ]
  );
  return {
    id: `q4-sum-${Date.now()}-${randInt(1, 999)}`,
    chapter: 4,
    tag: 'Dạng tính tổng',
    prompt: `Để tính tổng $S_n = \\sum_{i=1}^n i\\cdot ${k}^i$ bằng HTĐQ, cách chuyển đổi chuẩn nhất là:`,
    ...optionsData,
    explanation: `Lấy tổng đến $n$ trừ tổng đến $n-1$ ta luôn có $S_n - S_{n-1} = u_n$, rồi giải như HTĐQ cấp 1 không thuần nhất với điều kiện đầu $S_1 = u_1$.`,
  };
}

function genCh5IntDivisorsTrap() {
  const e2 = randInt(1, 3);
  const e3 = randInt(1, 3);
  const e5 = randInt(1, 2);
  const A = 2 ** e2 * 3 ** e3 * 5 ** e5;
  const res = factorizeAndCountDivisors(A);
  const askInt = Math.random() < 0.7;
  const correct = askInt ? `${res.tauInteger}` : `${res.tauPositive}`;
  const distractors = askInt
    ? [`${res.tauPositive}`, `${e2 * e3 * e5}`, `${res.tauInteger + 2}`]
    : [`${res.tauInteger}`, `${e2 * e3 * e5}`, `${res.tauPositive - 1}`];

  return {
    id: `q5-div-${Date.now()}-${randInt(1, 999)}`,
    chapter: 5,
    tag: askInt ? 'Bẫy ước nguyên' : 'Đếm ước dương',
    prompt: `Biết $A = 2^{${e2}}\\cdot 3^{${e3}}\\cdot 5^{${e5}}$. Hỏi $A$ có bao nhiêu **${askInt ? 'ước số nguyên (âm & dương)' : 'ước số nguyên dương'}**?`,
    ...shuffleWithCorrect(correct, distractors),
    explanation: `Số ước nguyên dương là $\\tau(A) = (${e2}+1)(${e3}+1)(${e5}+1) = ${res.tauPositive}$.${askInt ? ` Vì đề hỏi ước **nguyên** (gồm cả âm lẫn dương) nên phải nhân 2: $2\\cdot ${res.tauPositive} = ${res.tauInteger}$.` : ''}`,
  };
}

function genCh5CrossSwapUV() {
  const pairs = [
    [2947, 1071],
    [3276, 741],
    [1035767, 321133],
    [21, 13],
    [35, 16],
  ];
  const [m, n] = pick(pairs);
  const euc = extendedEuclid(m, n);
  const correct = `$u = ${euc.u},\\; v = ${euc.v}$`;
  const distractors = [
    `$u = ${euc.r},\\; v = ${euc.s}$`,
    `$u = ${-euc.s},\\; v = ${-euc.r}$`,
    `$u = ${-euc.r},\\; v = ${euc.s}$`,
    `$u = ${euc.s + 1},\\; v = ${euc.r - 1}$`,
  ];
  return {
    id: `q5-uv-${Date.now()}-${randInt(1, 999)}`,
    chapter: 5,
    tag: 'Mẹo đổi chéo u, v',
    prompt: `Từ đẳng thức Euclide $${euc.d} = (${euc.r})m + (${euc.s})n$ với $m, n > 0$ và $e = [m, n]$, cặp $(u, v)$ thỏa $\\frac{1}{e} = \\frac{u}{m} + \\frac{v}{n}$ là:`,
    ...shuffleWithCorrect(correct, distractors),
    explanation: `Chia cả hai vế cho $mn$: $\\frac{d}{mn} = \\frac{r}{n} + \\frac{s}{m} \\iff \\frac{1}{e} = \\frac{s}{m} + \\frac{r}{n}$. Hệ số bị đổi chéo: $u = s = ${euc.s}$, $v = r = ${euc.r}$.`,
  };
}

function genCh5ModInverse() {
  const mod = pick([7, 11, 13, 17, 19]);
  const a = randInt(2, mod - 2);
  const euc = extendedEuclid(mod, a);
  const inv = posMod(euc.s, mod);
  const candidates = [
    posMod(euc.r, mod),
    posMod(-inv, mod),
    posMod(inv + 1, mod),
    posMod(inv + 2, mod),
    posMod(inv - 1, mod),
    posMod(a, mod),
  ].filter((x) => x !== inv);
  const uniqueWrong = Array.from(new Set(candidates)).map((x) => `$\\overline{${x}}$`);
  return {
    id: `q5-inv-${Date.now()}-${randInt(1, 999)}`,
    chapter: 5,
    tag: 'Nghịch đảo $\\mathbb{Z}_n$',
    prompt: `Cho $(${euc.r})\\cdot ${mod} + (${euc.s})\\cdot ${a} = 1$. Nghịch đảo $(\\overline{${a}})^{-1}$ trong $\\mathbb{Z}_{${mod}}$ là:`,
    ...shuffleWithCorrect(`$\\overline{${inv}}$`, uniqueWrong),
    explanation: `Lấy đồng dư theo modulo ${mod}: $(${euc.s})\\cdot ${a} \\equiv 1 \\pmod{${mod}} \\implies (\\overline{${a}})^{-1} = \\overline{${euc.s}} = \\overline{${inv}}$.`,
  };
}

function genCh5CongruenceCount() {
  const d = pick([2, 3, 4, 5]);
  const mod = d * pick([5, 6, 7, 9]);
  const a = d * pick([2, 3, 5]);
  const g = gcdInt(a, mod);
  const divides = Math.random() < 0.65;
  const b = divides ? g * randInt(1, 3) : g * randInt(1, 3) + 1;
  const correct = divides ? `${g} nghiệm` : 'Vô nghiệm';
  return {
    id: `q5-cnt-${Date.now()}-${randInt(1, 999)}`,
    chapter: 5,
    tag: 'Số nghiệm trên $\\mathbb{Z}_n$',
    prompt: `Phương trình $\\overline{${a}}x = \\overline{${b}}$ trong $\\mathbb{Z}_{${mod}}$ có bao nhiêu nghiệm?`,
    ...shuffleWithCorrect(correct, ['1 nghiệm duy nhất', `${g - 1 || 1} nghiệm`, `${g + 1} nghiệm`, `${g + 2} nghiệm`, 'Vô nghiệm']),
    explanation: `Ta có $d = (${a}, ${mod}) = ${g}$. ${divides ? `Vì $${g} \\mid ${b}$ nên phương trình có đúng ${g} nghiệm phân biệt trong $\\mathbb{Z}_{${mod}}$!` : `Vì $${g} \\nmid ${b}$ nên phương trình vô nghiệm.`}`,
  };
}

function genCh6RelationCountTrap() {
  const aSize = pick([2, 3]);
  const bSize = pick([2, 3, 4]);
  const prod = aSize * bSize;
  const total = 2 ** prod;
  const distractors = [
    `${prod}`,
    `${prod * 2}`,
    `${total * 2}`,
    `${total / 2}`,
    `${aSize ** bSize}`,
    `${aSize + bSize + 1}`,
  ];
  return {
    id: `q6-rel-${Date.now()}-${randInt(1, 999)}`,
    chapter: 6,
    tag: 'Bẫy đếm quan hệ',
    prompt: `Cho $|A| = ${aSize}$ và $|B| = ${bSize}$. Có tất cả bao nhiêu **quan hệ** từ $A$ đến $B$?`,
    ...shuffleWithCorrect(`${total}`, distractors),
    explanation: `Tích Đề-các có $|A\\times B| = ${aSize}\\cdot ${bSize} = ${prod}$ cặp. Mỗi quan hệ là một tập con của $A\\times B$, nên có $2^{${prod}} = ${total}$ quan hệ (không phải ${prod}!).`,
  };
}

function genCh6MinVsMinimal() {
  const sets = [
    { T: [2, 3, 4, 6, 8, 9, 12, 18, 24], ask: 'min' },
    { T: [1, 2, 5, 6, 9, 12, 15, 20, 30], ask: 'max' },
    { T: [2, 3, 6, 7, 12, 14, 21, 42, 84], ask: 'max' },
  ];
  const item = pick(sets);
  const h = buildHasseDivisibility(item.T);
  const correct =
    item.ask === 'min'
      ? h.min === null
        ? 'Không tồn tại'
        : `${h.min}`
      : h.max === null
        ? 'Không tồn tại'
        : `${h.max}`;
  const wrongPool =
    item.ask === 'min'
      ? [h.minimal.join(', '), `${item.T[0]}`, `${h.maximal[0]}`, `${item.T[1]}`, 'Không tồn tại']
      : [h.maximal.join(', '), `${item.T[item.T.length - 1]}`, `${h.minimal[0]}`, `${item.T[item.T.length - 2]}`, 'Không tồn tại'];

  return {
    id: `q6-hasse-${Date.now()}-${randInt(1, 999)}`,
    chapter: 6,
    tag: 'Bẫy min/max vs tối tiểu/tối đại',
    prompt: `Cho $T = \\{${item.T.join(', ')}\\}$ với quan hệ chia hết $\\mid$. Phần tử **${item.ask === 'min' ? 'nhỏ nhất (min)' : 'lớn nhất (max)'}** của $(T, \\mid)$ là:`,
    ...shuffleWithCorrect(correct, wrongPool),
    explanation:
      item.ask === 'min'
        ? `Các phần tử tối tiểu là $\\{${h.minimal.join(', ')}\\}$. ${h.min === null ? 'Vì có từ 2 tối tiểu trở lên nên KHÔNG có min!' : `Vì ${h.min} chia hết mọi phần tử của $T$ nên min = ${h.min}.`}`
        : `Các phần tử tối đại là $\\{${h.maximal.join(', ')}\\}$. ${h.max === null ? 'Vì có từ 2 tối đại trở lên nên KHÔNG có max!' : `Vì mọi phần tử của $T$ đều chia hết ${h.max} nên max = ${h.max}.`}`,
  };
}

function genCh6AntisymmetricTrap() {
  return {
    id: `q6-anti-${Date.now()}-${randInt(1, 999)}`,
    chapter: 6,
    tag: '4 tính chất ma trận',
    prompt: 'Quan hệ nào sau đây trên $S = \\{1, 2, 3\\}$ có tính **phản xứng**?',
    ...shuffleWithCorrect(
      'Đường chéo chính tùy ý, nhưng không có cặp $(i, j)$ và $(j, i)$ nào ($i \\ne j$) cùng bằng 1',
      [
        'Mọi phần tử trên đường chéo chính phải bằng 0',
        'Ma trận phải bằng ma trận chuyển vị $M_R = M_R^T$',
        'Không thể vừa đối xứng vừa phản xứng',
      ]
    ),
    explanation:
      'Phản xứng nghĩa là nếu $a_{ij} = 1$ ($i \\ne j$) thì $a_{ji} = 0$. Đường chéo chính được phép bằng 1 (ví dụ quan hệ đồng nhất vừa đối xứng vừa phản xứng!).',
  };
}

function genCh7GrayOrderTrap() {
  return {
    id: `q7-gray-${Date.now()}-${randInt(1, 999)}`,
    chapter: 7,
    tag: 'Bẫy thứ tự mã Gray',
    prompt: 'Thứ tự nhãn hàng $xy$ (và cột $zt$) bắt buộc trên biểu đồ Karnaugh 4 biến $Kar(f)$ là:',
    ...shuffleWithCorrect('`00 - 01 - 11 - 10`', [
      '`00 - 01 - 10 - 11`',
      '`00 - 10 - 11 - 01`',
      '`01 - 00 - 10 - 11`',
    ]),
    explanation:
      'Hai ô kề nhau trong mã Gray chỉ được khác nhau đúng 1 bit. Thứ tự chuẩn bắt buộc là `00 - 01 - 11 - 10` (rất hay nhầm `10 - 11`).',
  };
}

function genCh7WrapTrap() {
  return {
    id: `q7-wrap-${Date.now()}-${randInt(1, 999)}`,
    chapter: 7,
    tag: 'Bẫy quấn vòng K-Map',
    prompt: 'Trong Đề mẫu 01 ($f$ có ô `1011 = 1` và ô `0011 = 0`), vì sao nhóm $\\bar{y}zt$ KHÔNG phải là tế bào lớn?',
    ...shuffleWithCorrect('Vì $\\bar{y}zt$ chứa ô `0011` có giá trị bằng 0', [
      'Vì hàng `00` và hàng `10` không kề nhau',
      'Vì kích thước 2 không phải lũy thừa của 2',
      'Vì hai ô khác nhau 2 bit',
    ]),
    explanation:
      'Hàng `00` và `10` CÓ kề nhau khi quấn vòng, nhưng điều kiện tiên quyết là MỌI ô trong nhóm phải bằng 1. Vì `0011 = 0` nên $\\bar{y}zt$ bị loại ngay.',
  };
}

function genCh7CellSizeTrap() {
  return {
    id: `q7-size-${Date.now()}-${randInt(1, 999)}`,
    chapter: 7,
    tag: 'Kích thước tế bào',
    prompt: 'Trên bảng Karnaugh 4 biến, nhóm nào sau đây KHÔNG BAO GIỜ là một tế bào hợp lệ?',
    ...shuffleWithCorrect('Nhóm 6 ô toàn số 1 xếp thành hình chữ nhật $2 \\times 3$', [
      '4 ô ở 4 góc bảng toàn số 1',
      'Nhóm 4 ô quấn biên cột `00` và `10`',
      'Một ô đơn lẻ bằng 1 không kề ô 1 nào khác',
    ]),
    explanation:
      'Kích thước tế bào bắt buộc là lũy thừa của 2 ($1, 2, 4, 8, 16$). Không bao giờ được khoanh nhóm 3, 5, 6 hay 7 ô!',
  };
}
