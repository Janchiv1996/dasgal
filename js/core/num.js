// Numbers: repeatable random choices, and how a number is written.

// The same seed always gives the same problem, so any problem can be opened again from its code.
export function rng(seed) {
  let a = (seed * 2654435761) >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    pick: list => list[Math.floor(next() * list.length)],
    shuffle: list => list.map(x => [next(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]),
  };
}

export const newSeed = () => 1000 + Math.floor(Math.random() * 9000);

// 0.2 -> "0.20", 0.0002 -> "0.0002", 32 -> "32", 58.5 -> "58.5", 0.000018 -> "1.8 · 10⁻⁵"
export function fmt(x) {
  if (!Number.isFinite(x)) return '?';
  if (x < 0) return '−' + fmt(-x);
  const r = Number(x.toPrecision(4));
  if (r === 0) return '0';
  if (r < 1e-4 || r >= 1e7) { const [m, e] = r.toExponential().split('e'); return (m.length > 4 ? Number(m).toFixed(2) : m.length === 1 ? m + '.0' : m) + '\u00a0·\u00a010' + String(+e).replace(/[-\d]/g, c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])); }
  if (Math.abs(r) < 1 && String(r).replace(/^-?0\.0*/, '').length === 1 && Math.abs(r) >= 0.01) return r + '0';
  return r.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 9 });
}
