// Exact 4-variable Karnaugh Map & Quine-McCluskey solver (Chapter 7).

export const GRAY = ['00', '01', '11', '10'];
export const VAR_NAMES = ['x', 'y', 'z', 't'];

export function cellToMinterm(r, c) {
  return parseInt(GRAY[r] + GRAY[c], 2);
}

export function mintermToBits(m) {
  return m.toString(2).padStart(4, '0');
}

export function mintermToRowCol(m) {
  const bits = mintermToBits(m);
  const r = GRAY.indexOf(bits.slice(0, 2));
  const c = GRAY.indexOf(bits.slice(2, 4));
  return { r, c };
}

export function patternToLatex(pattern) {
  if (pattern === '----') return '1';
  const parts = [];
  for (let i = 0; i < 4; i++) {
    if (pattern[i] === '1') parts.push(VAR_NAMES[i]);
    else if (pattern[i] === '0') parts.push(`\\bar{${VAR_NAMES[i]}}`);
  }
  return parts.join('');
}

export function patternToMinterms(pattern) {
  let list = [''];
  for (let i = 0; i < 4; i++) {
    if (pattern[i] === '-') {
      list = list.flatMap((p) => [p + '0', p + '1']);
    } else {
      list = list.map((p) => p + pattern[i]);
    }
  }
  return list.map((b) => parseInt(b, 2)).sort((a, b) => a - b);
}

// Compute rectangular segments on the 4x4 Gray grid for clean SVG/overlay rendering
// Handles wrap-around on rows (0 and 3), cols (0 and 3), and 4 corners!
function computeAxisSpans(bits2) {
  // Returns array of { start, len, wrapEdge: 'none'|'start'|'end' }
  if (bits2 === '--') return [{ start: 0, len: 4, wrapLeft: false, wrapRight: false }];
  if (bits2 === '00') return [{ start: 0, len: 1, wrapLeft: false, wrapRight: false }];
  if (bits2 === '01') return [{ start: 1, len: 1, wrapLeft: false, wrapRight: false }];
  if (bits2 === '11') return [{ start: 2, len: 1, wrapLeft: false, wrapRight: false }];
  if (bits2 === '10') return [{ start: 3, len: 1, wrapLeft: false, wrapRight: false }];
  if (bits2 === '0-') return [{ start: 0, len: 2, wrapLeft: false, wrapRight: false }];
  if (bits2 === '-1') return [{ start: 1, len: 2, wrapLeft: false, wrapRight: false }];
  if (bits2 === '1-') return [{ start: 2, len: 2, wrapLeft: false, wrapRight: false }];
  // '-0' wraps between index 0 ('00') and index 3 ('10')
  return [
    { start: 0, len: 1, wrapLeft: true, wrapRight: false },
    { start: 3, len: 1, wrapLeft: false, wrapRight: true },
  ];
}

export function getVisualRectsForPattern(pattern) {
  const rowSpans = computeAxisSpans(pattern.slice(0, 2));
  const colSpans = computeAxisSpans(pattern.slice(2, 4));
  const rects = [];
  for (const rs of rowSpans) {
    for (const cs of colSpans) {
      rects.push({
        rStart: rs.start,
        rLen: rs.len,
        cStart: cs.start,
        cLen: cs.len,
        wrapTop: rs.wrapLeft,
        wrapBottom: rs.wrapRight,
        wrapLeft: cs.wrapLeft,
        wrapRight: cs.wrapRight,
      });
    }
  }
  return rects;
}

function countOnes(str) {
  let c = 0;
  for (let i = 0; i < str.length; i++) if (str[i] === '1') c++;
  return c;
}

function countLiterals(pattern) {
  let c = 0;
  for (let i = 0; i < pattern.length; i++) if (pattern[i] !== '-') c++;
  return c;
}

function combinePatterns(p1, p2) {
  let diff = 0;
  let pos = -1;
  for (let i = 0; i < 4; i++) {
    if (p1[i] !== p2[i]) {
      if (p1[i] === '-' || p2[i] === '-') return null;
      diff++;
      pos = i;
      if (diff > 1) return null;
    }
  }
  if (diff !== 1) return null;
  return p1.slice(0, pos) + '-' + p1.slice(pos + 1);
}

// Compute exact Quine-McCluskey Prime Implicants, Essential PIs, and ALL Minimal DNF covers.
export function solveKarnaugh(mintermsInput) {
  const ones = Array.from(
    new Set(mintermsInput.filter((m) => Number.isInteger(m) && m >= 0 && m <= 15))
  ).sort((a, b) => a - b);

  if (ones.length === 0) {
    return {
      ones: [],
      primeImplicants: [],
      essentialPIs: [],
      minimalCovers: [],
      minimalLatexList: ['0'],
      isConstant: true,
      constantValue: 0,
    };
  }

  if (ones.length === 16) {
    const fullPI = {
      id: 'PI1',
      pattern: '----',
      latex: '1',
      cells: ones,
      bitsList: ones.map(mintermToBits),
      size: 16,
      literals: 0,
      isEssential: true,
      essentialMinterms: ones,
      visualRects: getVisualRectsForPattern('----'),
      wrapsRow: false,
      wrapsCol: false,
    };
    return {
      ones,
      primeImplicants: [fullPI],
      essentialPIs: [fullPI],
      minimalCovers: [[fullPI]],
      minimalLatexList: ['1'],
      isConstant: true,
      constantValue: 1,
    };
  }

  let current = new Map();
  for (const m of ones) {
    const pat = mintermToBits(m);
    current.set(pat, new Set([m]));
  }

  const primeMap = new Map();
  while (current.size > 0) {
    const entries = Array.from(current.entries());
    const used = new Set();
    const next = new Map();

    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        const [p1, s1] = entries[i];
        const [p2, s2] = entries[j];
        const comb = combinePatterns(p1, p2);
        if (comb) {
          used.add(p1);
          used.add(p2);
          if (!next.has(comb)) next.set(comb, new Set());
          const target = next.get(comb);
          s1.forEach((v) => target.add(v));
          s2.forEach((v) => target.add(v));
        }
      }
    }

    for (const [pat, set] of entries) {
      if (!used.has(pat) && !primeMap.has(pat)) {
        primeMap.set(pat, set);
      }
    }
    current = next;
  }

  // Sort PIs largest first, then pattern order for deterministic display
  const primeImplicants = Array.from(primeMap.entries())
    .map(([pattern, mSet]) => {
      const cells = Array.from(mSet).sort((a, b) => a - b);
      const rBits = pattern.slice(0, 2);
      const cBits = pattern.slice(2, 4);
      return {
        pattern,
        latex: patternToLatex(pattern),
        cells,
        bitsList: cells.map(mintermToBits),
        size: cells.length,
        literals: countLiterals(pattern),
        visualRects: getVisualRectsForPattern(pattern),
        wrapsRow: rBits === '-0',
        wrapsCol: cBits === '-0',
        isEssential: false,
        essentialMinterms: [],
      };
    })
    .sort((a, b) => b.size - a.size || a.pattern.localeCompare(b.pattern))
    .map((pi, idx) => ({ ...pi, id: `P${idx + 1}`, colorIndex: idx }));

  // Find Essential Prime Implicants
  const coverCount = new Map();
  for (const m of ones) coverCount.set(m, 0);
  for (const pi of primeImplicants) {
    for (const m of pi.cells) coverCount.set(m, coverCount.get(m) + 1);
  }

  for (const pi of primeImplicants) {
    const uniq = pi.cells.filter((m) => coverCount.get(m) === 1);
    if (uniq.length > 0) {
      pi.isEssential = true;
      pi.essentialMinterms = uniq;
    }
  }

  const essentialPIs = primeImplicants.filter((p) => p.isEssential);
  const essentialCovered = new Set();
  for (const pi of essentialPIs) {
    pi.cells.forEach((m) => essentialCovered.add(m));
  }

  const remainingOnes = ones.filter((m) => !essentialCovered.has(m));
  const optionalPIs = primeImplicants.filter((p) => !p.isEssential);

  let minimalCovers = [];
  if (remainingOnes.length === 0) {
    minimalCovers = [essentialPIs];
  } else {
    // Exact subset search over remaining optional PIs
    let bestTermCount = Infinity;
    let bestLitCount = Infinity;
    const found = [];

    const total = optionalPIs.length;
    // Prune via backtracking
    const dfs = (idx, chosen, coveredMask) => {
      if (chosen.length > bestTermCount) return;
      if (coveredMask === (1 << remainingOnes.length) - 1) {
        const lits = chosen.reduce((s, pi) => s + pi.literals, 0);
        if (
          chosen.length < bestTermCount ||
          (chosen.length === bestTermCount && lits < bestLitCount)
        ) {
          bestTermCount = chosen.length;
          bestLitCount = lits;
          found.length = 0;
          found.push([...essentialPIs, ...chosen]);
        } else if (chosen.length === bestTermCount && lits === bestLitCount) {
          found.push([...essentialPIs, ...chosen]);
        }
        return;
      }
      if (idx >= total) return;

      const pi = optionalPIs[idx];
      let mask = 0;
      for (let i = 0; i < remainingOnes.length; i++) {
        if (pi.cells.includes(remainingOnes[i])) mask |= 1 << i;
      }
      if ((mask & ~coveredMask) !== 0) {
        chosen.push(pi);
        dfs(idx + 1, chosen, coveredMask | mask);
        chosen.pop();
      }
      dfs(idx + 1, chosen, coveredMask);
    };

    dfs(0, [], 0);
    minimalCovers = found;
  }

  const minimalLatexList = minimalCovers.map((cover) =>
    cover.map((pi) => pi.latex).join(' \\vee ')
  );

  return {
    ones,
    primeImplicants,
    essentialPIs,
    minimalCovers,
    minimalLatexList,
    isConstant: false,
    constantValue: null,
  };
}

// Validate a candidate group selected by the user in Practice Grouping Mode ("Tập Khoanh")
export function validateCandidateGroup(selectedMinterms, onesSet, primeImplicants) {
  const uniq = Array.from(new Set(selectedMinterms)).sort((a, b) => a - b);
  if (uniq.length === 0) {
    return {
      ok: false,
      code: 'EMPTY',
      message: 'Hãy click chọn ít nhất 1 ô trên bảng Karnaugh trước khi kiểm tra.',
    };
  }

  // 1. Check for 0 cells (e.g., trap y'zt = {0011, 1011})
  const zeroCells = uniq.filter((m) => !onesSet.has(m));
  if (zeroCells.length > 0) {
    return {
      ok: false,
      code: 'CONTAINS_ZERO',
      message: `Sai bẫy ô 0: Nhóm chứa ô bằng 0 (${zeroCells.map(mintermToBits).join(', ')}). Tế bào chỉ được chứa toàn số 1.`,
      badCells: zeroCells,
    };
  }

  // 2. Check power of 2 size
  const validSizes = [1, 2, 4, 8, 16];
  if (!validSizes.includes(uniq.length)) {
    return {
      ok: false,
      code: 'BAD_SIZE',
      message: `Kích thước nhóm là ${uniq.length}, không phải lũy thừa của 2 (1, 2, 4, 8 hoặc 16).`,
    };
  }

  // 3. Check valid Boolean subcube (adjacency / valid Gray wrap-around)
  const bitStrings = uniq.map(mintermToBits);
  let pattern = '';
  for (let i = 0; i < 4; i++) {
    const chars = new Set(bitStrings.map((b) => b[i]));
    pattern += chars.size === 1 ? bitStrings[0][i] : '-';
  }
  const dashCount = (pattern.match(/-/g) || []).length;
  const expectedDashes = Math.log2(uniq.length);
  if (dashCount !== expectedDashes) {
    return {
      ok: false,
      code: 'NOT_ADJACENT',
      message: `Các ô (${bitStrings.join(', ')}) không tạo thành hình chữ nhật liền kề hợp lệ theo mã Gray (hoặc quấn vòng sai).`,
    };
  }

  // 4. Check if it is maximal (a Prime Implicant)
  const exactPI = primeImplicants.find((pi) => pi.pattern === pattern);
  if (!exactPI) {
    const larger = primeImplicants.find((pi) =>
      uniq.every((m) => pi.cells.includes(m))
    );
    return {
      ok: false,
      code: 'NOT_PRIME',
      message: `Hợp lệ nhưng chưa phải tế bào lớn! Nhóm (${bitStrings.join(', ')}) vẫn nằm gọn trong một tế bào lớn hơn cỡ ${larger ? larger.size : uniq.length * 2}.`,
    };
  }

  return {
    ok: true,
    code: 'VALID_PI',
    pi: exactPI,
    message: `Chính xác! Tế bào lớn ${exactPI.id} (cỡ ${exactPI.size})${exactPI.isEssential ? ', là tế bào lớn bắt buộc.' : '.'}`,
  };
}

// Parse a simple SOP formula string to minterms (used for quick preset loading)
export function evalTermsToMinterms(termFns) {
  const out = [];
  for (let m = 0; m < 16; m++) {
    const x = (m >> 3) & 1;
    const y = (m >> 2) & 1;
    const z = (m >> 1) & 1;
    const t = m & 1;
    if (termFns.some((fn) => fn(x, y, z, t))) out.push(m);
  }
  return out;
}

export function buildMatrixFromMinterms(minterms) {
  const set = new Set(minterms);
  return GRAY.map((_, r) => GRAY.map((__, c) => (set.has(cellToMinterm(r, c)) ? 1 : 0)));
}

export { countOnes };
