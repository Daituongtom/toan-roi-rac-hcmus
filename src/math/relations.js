// Binary Relation Matrix analyzer & Divisibility Hasse Diagram engine (Chapter 6).

export function analyzeBinaryRelation(matrix, elements) {
  const n = matrix.length;
  const labels = elements || Array.from({ length: n }, (_, i) => i + 1);
  const pairs = [];

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j]) pairs.push([labels[i], labels[j]]);
    }
  }

  // Reflexive
  let reflexive = true;
  let refCounter = null;
  for (let i = 0; i < n; i++) {
    if (!matrix[i][i]) {
      reflexive = false;
      refCounter = `(${labels[i]}, ${labels[i]}) \\notin \\mathcal{R}`;
      break;
    }
  }

  // Symmetric
  let symmetric = true;
  let symCounter = null;
  for (let i = 0; i < n && symmetric; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] && !matrix[j][i]) {
        symmetric = false;
        symCounter = `(${labels[i]}, ${labels[j]}) \\in \\mathcal{R} \\text{ nhưng } (${labels[j]}, ${labels[i]}) \\notin \\mathcal{R}`;
        break;
      }
    }
  }

  // Antisymmetric
  let antisymmetric = true;
  let antiCounter = null;
  for (let i = 0; i < n && antisymmetric; i++) {
    for (let j = 0; j < n; j++) {
      if (i !== j && matrix[i][j] && matrix[j][i]) {
        antisymmetric = false;
        antiCounter = `(${labels[i]}, ${labels[j]}), (${labels[j]}, ${labels[i]}) \\in \\mathcal{R} \\text{ với } ${labels[i]} \\ne ${labels[j]}`;
        break;
      }
    }
  }

  // Transitive
  let transitive = true;
  let transCounter = null;
  for (let i = 0; i < n && transitive; i++) {
    for (let j = 0; j < n && transitive; j++) {
      if (!matrix[i][j]) continue;
      for (let k = 0; k < n; k++) {
        if (matrix[j][k] && !matrix[i][k]) {
          transitive = false;
          transCounter = `(${labels[i]}, ${labels[j]}), (${labels[j]}, ${labels[k]}) \\in \\mathcal{R} \\text{ nhưng } (${labels[i]}, ${labels[k]}) \\notin \\mathcal{R}`;
          break;
        }
      }
    }
  }

  const isEquivalence = reflexive && symmetric && transitive;
  const isPartialOrder = reflexive && antisymmetric && transitive;

  return {
    pairs,
    pairsLatex: pairs.length
      ? `\\{${pairs.map(([x, y]) => `(${x},${y})`).join(', ')}\\}`
      : '\\emptyset',
    reflexive: { ok: reflexive, counter: refCounter },
    symmetric: { ok: symmetric, counter: symCounter },
    antisymmetric: { ok: antisymmetric, counter: antiCounter },
    transitive: { ok: transitive, counter: transCounter },
    isEquivalence,
    isPartialOrder,
  };
}

// Parse comma/space separated positive integers
export function parseIntSet(raw) {
  const nums = String(raw || '')
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => Math.trunc(Number(s)))
    .filter((v) => Number.isFinite(v) && v > 0);
  return Array.from(new Set(nums)).sort((a, b) => a - b);
}

// Build exact Hasse diagram for (T, |) with layered crossing-minimized SVG layout.
export function buildHasseDivisibility(elementsInput) {
  const elements = Array.from(new Set(elementsInput.map((x) => Math.trunc(Number(x))).filter((x) => Number.isFinite(x) && x > 0))).sort(
    (a, b) => a - b
  );

  if (elements.length === 0) {
    return {
      elements: [],
      edges: [],
      minimal: [],
      maximal: [],
      min: null,
      max: null,
      isTotalOrder: true,
      incomparablePair: null,
      positions: {},
      layers: [],
      width: 480,
      height: 260,
    };
  }

  const edges = [];
  for (const x of elements) {
    for (const y of elements) {
      if (x < y && y % x === 0) {
        const hasMiddle = elements.some(
          (z) => x < z && z < y && z % x === 0 && y % z === 0
        );
        if (!hasMiddle) {
          edges.push([x, y]);
        }
      }
    }
  }

  const minimal = elements.filter(
    (x) => !elements.some((y) => y < x && x % y === 0)
  );
  const maximal = elements.filter(
    (x) => !elements.some((y) => y > x && y % x === 0)
  );

  const min =
    minimal.length === 1 && elements.every((y) => y % minimal[0] === 0)
      ? minimal[0]
      : null;
  const max =
    maximal.length === 1 && elements.every((x) => maximal[0] % x === 0)
      ? maximal[0]
      : null;

  let isTotalOrder = true;
  let incomparablePair = null;
  for (let i = 0; i < elements.length && isTotalOrder; i++) {
    for (let j = i + 1; j < elements.length; j++) {
      const a = elements[i];
      const b = elements[j];
      if (b % a !== 0 && a % b !== 0) {
        isTotalOrder = false;
        incomparablePair = [a, b];
        break;
      }
    }
  }

  // Compute longest-path rank from minimal elements (bottom = 0)
  const levelMap = new Map();
  for (const x of elements) {
    let best = 0;
    for (const y of elements) {
      if (y < x && x % y === 0) {
        best = Math.max(best, (levelMap.get(y) || 0) + 1);
      }
    }
    levelMap.set(x, best);
  }

  const maxLevel = Math.max(...elements.map((x) => levelMap.get(x) || 0));
  const layers = Array.from({ length: maxLevel + 1 }, () => []);
  for (const x of elements) {
    layers[levelMap.get(x)].push(x);
  }

  // Barycenter heuristic sweeps to reduce edge crossings
  const posIndex = new Map();
  layers.forEach((layer) => layer.forEach((node, idx) => posIndex.set(node, idx)));

  for (let pass = 0; pass < 3; pass++) {
    for (let lv = 1; lv <= maxLevel; lv++) {
      layers[lv].sort((a, b) => {
        const pa = edges.filter(([, to]) => to === a).map(([from]) => posIndex.get(from) ?? 0);
        const pb = edges.filter(([, to]) => to === b).map(([from]) => posIndex.get(from) ?? 0);
        const ba = pa.length ? pa.reduce((s, v) => s + v, 0) / pa.length : a;
        const bb = pb.length ? pb.reduce((s, v) => s + v, 0) / pb.length : b;
        return ba !== bb ? ba - bb : a - b;
      });
      layers[lv].forEach((node, idx) => posIndex.set(node, idx));
    }
    for (let lv = maxLevel - 1; lv >= 0; lv--) {
      layers[lv].sort((a, b) => {
        const ca = edges.filter(([from]) => from === a).map(([, to]) => posIndex.get(to) ?? 0);
        const cb = edges.filter(([from]) => from === b).map(([, to]) => posIndex.get(to) ?? 0);
        const ba = ca.length ? ca.reduce((s, v) => s + v, 0) / ca.length : a;
        const bb = cb.length ? cb.reduce((s, v) => s + v, 0) / cb.length : b;
        return ba !== bb ? ba - bb : a - b;
      });
      layers[lv].forEach((node, idx) => posIndex.set(node, idx));
    }
  }

  const maxLayerLen = Math.max(...layers.map((l) => l.length));
  const width = Math.max(460, maxLayerLen * 110 + 60);
  const height = Math.max(250, (maxLevel + 1) * 78 + 44);
  const padX = 56;
  const padY = 42;
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;

  const positions = {};
  for (let lv = 0; lv <= maxLevel; lv++) {
    const layer = layers[lv];
    // Bottom layer (lv=0) at bottom of SVG
    const y =
      maxLevel === 0
        ? height / 2
        : padY + usableH * (1 - lv / maxLevel);
    const count = layer.length;
    layer.forEach((val, idx) => {
      const x =
        count === 1
          ? width / 2
          : padX + (usableW * idx) / (count - 1);
      positions[val] = { x, y, level: lv };
    });
  }

  return {
    elements,
    edges,
    minimal,
    maximal,
    min,
    max,
    isTotalOrder,
    incomparablePair,
    positions,
    layers,
    width,
    height,
  };
}

// Grade user-drawn Hasse covering edges against exact covering edges.
export function gradeHassePractice(elements, userEdges) {
  const truth = buildHasseDivisibility(elements);
  const key = (a, b) => `${Math.min(a, b)}-${Math.max(a, b)}`;
  const truthSet = new Set(truth.edges.map(([a, b]) => key(a, b)));

  const normalizedUser = [];
  const seen = new Set();
  for (const [u, v] of userEdges) {
    if (u === v) continue;
    const low = Math.min(u, v);
    const high = Math.max(u, v);
    const k = `${low}-${high}`;
    if (!seen.has(k)) {
      seen.add(k);
      normalizedUser.push([low, high]);
    }
  }

  const correct = [];
  const wrong = [];

  for (const [low, high] of normalizedUser) {
    if (truthSet.has(`${low}-${high}`)) {
      correct.push([low, high]);
    } else {
      let reason = '';
      if (high % low !== 0) {
        reason = `${low} không chia hết ${high}`;
      } else {
        const mids = truth.elements.filter(
          (z) => low < z && z < high && z % low === 0 && high % z === 0
        );
        reason = `Cạnh bắc cầu thừa (có phần tử trung gian ${mids.join(', ')})`;
      }
      wrong.push({ edge: [low, high], reason });
    }
  }

  const userSet = new Set(normalizedUser.map(([a, b]) => key(a, b)));
  const missed = truth.edges.filter(([a, b]) => !userSet.has(key(a, b)));

  const score =
    truth.edges.length === 0
      ? 100
      : Math.max(
          0,
          Math.round(((correct.length - wrong.length * 0.5) / truth.edges.length) * 100)
        );

  return {
    truth,
    correct,
    wrong,
    missed,
    perfect: wrong.length === 0 && missed.length === 0,
    score,
  };
}
