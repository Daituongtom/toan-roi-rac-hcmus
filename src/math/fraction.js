// Exact BigInt-based rational arithmetic for recurrence & linear algebra engines.

function bigAbs(n) {
  return n < 0n ? -n : n;
}

export function bigGcd(a, b) {
  let x = bigAbs(a);
  let y = bigAbs(b);
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function parseDecimalToBigFrac(value) {
  if (typeof value === 'bigint') {
    return [value, 1n];
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error('Số không hợp lệ');
    if (Number.isInteger(value)) return [BigInt(value), 1n];
    const str = value.toString();
    return parseStringToBigFrac(str);
  }
  if (typeof value === 'string') {
    return parseStringToBigFrac(value);
  }
  throw new Error('Không hỗ trợ kiểu dữ liệu cho Frac');
}

function parseStringToBigFrac(raw) {
  const s = raw.trim().replace(',', '.');
  if (!s) throw new Error('Chuỗi số rỗng');
  if (s.includes('/')) {
    const parts = s.split('/');
    if (parts.length !== 2) throw new Error(`Phân số không hợp lệ: ${raw}`);
    const [n, d] = parseStringToBigFrac(parts[0]);
    const [n2, d2] = parseStringToBigFrac(parts[1]);
    return [n * d2, d * n2];
  }
  if (/e/i.test(s)) {
    const num = Number(s);
    if (!Number.isFinite(num)) throw new Error(`Số không hợp lệ: ${raw}`);
    const fixed = num.toFixed(10).replace(/\.?0+$/, '');
    return parseStringToBigFrac(fixed);
  }
  const neg = s.startsWith('-');
  const body = neg || s.startsWith('+') ? s.slice(1) : s;
  if (!body.includes('.')) {
    const v = BigInt(body);
    return [neg ? -v : v, 1n];
  }
  const [intPart, decPart] = body.split('.');
  const scale = 10n ** BigInt(decPart.length);
  const v = BigInt((intPart || '0') + decPart);
  return [neg ? -v : v, scale];
}

export class Frac {
  constructor(num, den = 1n) {
    if (num instanceof Frac) {
      this.num = num.num;
      this.den = num.den;
      return;
    }
    let n;
    let d;
    if (typeof num === 'bigint' && typeof den === 'bigint') {
      n = num;
      d = den;
    } else {
      const [n1, d1] = parseDecimalToBigFrac(num);
      const [n2, d2] = parseDecimalToBigFrac(den);
      n = n1 * d2;
      d = d1 * n2;
    }
    if (d === 0n) throw new Error('Chia cho 0');
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    if (n === 0n) {
      this.num = 0n;
      this.den = 1n;
    } else {
      const g = bigGcd(n, d);
      this.num = n / g;
      this.den = d / g;
    }
  }

  static from(v) {
    return v instanceof Frac ? v : new Frac(v);
  }

  static zero() {
    return ZERO;
  }

  static one() {
    return ONE;
  }

  add(other) {
    const b = Frac.from(other);
    return new Frac(this.num * b.den + b.num * this.den, this.den * b.den);
  }

  sub(other) {
    const b = Frac.from(other);
    return new Frac(this.num * b.den - b.num * this.den, this.den * b.den);
  }

  mul(other) {
    const b = Frac.from(other);
    return new Frac(this.num * b.num, this.den * b.den);
  }

  div(other) {
    const b = Frac.from(other);
    if (b.num === 0n) throw new Error('Chia cho 0');
    return new Frac(this.num * b.den, this.den * b.num);
  }

  neg() {
    return new Frac(-this.num, this.den);
  }

  abs() {
    return new Frac(bigAbs(this.num), this.den);
  }

  pow(exp) {
    if (!Number.isInteger(exp) || exp < 0) {
      throw new Error('Số mũ phải là số nguyên không âm');
    }
    if (exp === 0) return ONE;
    let resNum = 1n;
    let resDen = 1n;
    for (let i = 0; i < exp; i++) {
      resNum *= this.num;
      resDen *= this.den;
    }
    return new Frac(resNum, resDen);
  }

  isZero() {
    return this.num === 0n;
  }

  isOne() {
    return this.num === 1n && this.den === 1n;
  }

  isNegOne() {
    return this.num === -1n && this.den === 1n;
  }

  isNeg() {
    return this.num < 0n;
  }

  isInt() {
    return this.den === 1n;
  }

  eq(other) {
    const b = Frac.from(other);
    return this.num === b.num && this.den === b.den;
  }

  toNumber() {
    return Number(this.num) / Number(this.den);
  }

  toString() {
    if (this.den === 1n) return this.num.toString();
    return `${this.num.toString()}/${this.den.toString()}`;
  }

  toLatex() {
    if (this.den === 1n) return this.num.toString();
    const absN = bigAbs(this.num);
    const sign = this.num < 0n ? '-' : '';
    return `${sign}\\frac{${absN.toString()}}{${this.den.toString()}}`;
  }

  toBasePowerLatex(nStr = 'n') {
    if (this.isOne()) return '';
    if (this.den === 1n && this.num > 0n) {
      return `${this.num.toString()}^{${nStr}}`;
    }
    return `\\left(${this.toLatex()}\\right)^{${nStr}}`;
  }

  toSignedLatex() {
    if (this.isNeg()) return `- ${this.abs().toLatex()}`;
    return `+ ${this.toLatex()}`;
  }

  toCoeffLatex(isFirst = false, varStr = '') {
    if (this.isZero()) return '';
    const neg = this.isNeg();
    const mag = this.abs();
    const sign = isFirst ? (neg ? '-' : '') : neg ? ' - ' : ' + ';
    if (!varStr) return `${sign}${mag.toLatex()}`;
    if (mag.isOne()) return `${sign}${varStr}`;
    return `${sign}${mag.toLatex()}${varStr}`;
  }
}

const ZERO = new Frac(0n, 1n);
const ONE = new Frac(1n, 1n);

// Exact Gaussian elimination over Frac.
export function solveLinearSystem(matrix, rhs) {
  const n = rhs.length;
  const M = matrix.map((row, i) => [
    ...row.map((v) => Frac.from(v)),
    Frac.from(rhs[i]),
  ]);

  for (let col = 0; col < n; col++) {
    let pivot = -1;
    for (let r = col; r < n; r++) {
      if (!M[r][col].isZero()) {
        pivot = r;
        break;
      }
    }
    if (pivot === -1) return null;
    if (pivot !== col) {
      const tmp = M[col];
      M[col] = M[pivot];
      M[pivot] = tmp;
    }
    const div = M[col][col];
    for (let c = col; c <= n; c++) {
      M[col][c] = M[col][c].div(div);
    }
    for (let r = 0; r < n; r++) {
      if (r !== col && !M[r][col].isZero()) {
        const fac = M[r][col];
        for (let c = col; c <= n; c++) {
          M[r][c] = M[r][c].sub(fac.mul(M[col][c]));
        }
      }
    }
  }
  return M.map((row) => row[n]);
}

// Format a polynomial [c0, c1, c2, ...] in variable n (ascending degree).
export function polyToLatex(coeffs, varName = 'n') {
  const terms = [];
  for (let d = coeffs.length - 1; d >= 0; d--) {
    const c = Frac.from(coeffs[d]);
    if (c.isZero()) continue;
    const v = d === 0 ? '' : d === 1 ? varName : `${varName}^{${d}}`;
    terms.push(c.toCoeffLatex(terms.length === 0, v));
  }
  return terms.length ? terms.join('') : '0';
}

export function isPerfectSquareBigInt(n) {
  if (n < 0n) return null;
  if (n === 0n) return 0n;
  let x = n;
  let y = (x + 1n) / 2n;
  while (y < x) {
    x = y;
    y = (x + n / x) / 2n;
  }
  return x * x === n ? x : null;
}
