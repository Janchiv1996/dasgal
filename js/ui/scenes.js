// Drawings used in lessons. scene({ kind: 'beaker', n: 10, v: 50 }) gives an element.
// A new drawing = one new function here, in scenes-atom.js, scenes-lab.js, scenes-graph.js or scenes-bio.js, returning SVG text for a 220 x 250 box.
import { svg } from '../core/h.js';
import { scatter } from './scatter.js';
import { BIO } from './scenes-bio.js';
import { ATOM } from './scenes-atom.js';
import { LAB } from './scenes-lab.js';
import { GRAPH } from './scenes-graph.js';

const R = '#FF2D3F', B = '#1E7BFF', INK = '#101828';

// spreads n dots evenly in a box, slightly shaken so they do not look like a table
function spread(n, x0, y0, w, height) {
  const cols = Math.max(3, Math.min(n, Math.round(Math.sqrt(n * 1.5 * w / height)))), rows = Math.ceil(n / cols), out = [];
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), c = i % cols, k = r === rows - 1 ? n - r * cols : cols;
    out.push([x0 + w * (c + 0.5) / k + ((i * 7) % 5 - 2) * 1.6, y0 + height * (r + 0.5) / rows + ((i * 5) % 7 - 3) * Math.min(2, height / rows / 14)].map(Math.round));
  }
  return out;
}
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="2.5"/>`;

const SCENES = {
  // n: dots (1 dot = 0.01 mol), v: volume in % of 1 dm3
  beaker({ n, v }) {
    const height = Math.round(196 * v / 100), top = 236 - height, c = n / v;
    const water = c < 0.15 ? '#A8D8FF' : c < 0.3 ? '#74BFFF' : c < 0.6 ? '#469FFF' : B;
    return `<rect x="30" y="${top}" width="160" height="${height}" fill="${water}"/>` +
      scatter(n, [42, top + 11, 136, Math.max(2, height - 24)], n > 14 ? 6.5 : 9).map(([x, y]) => dot(+x.toFixed(1), +y.toFixed(1), n > 14 ? 6.5 : 9, R)).join('') +
      `<path d="M18 14 L30 26 V236 H190 V26 L202 14" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
  },
  // n water molecules
  molecules({ n }) {
    const cols = n > 4 ? 3 : 2, rows = Math.ceil(n / cols);
    return frame() + Array.from({ length: n }, (_, i) => {
      const x = 14 + 192 * (i % cols + 0.5) / cols, y = 30 + 200 * (Math.floor(i / cols) + 0.5) / rows, s = n > 4 ? 0.74 : 1;
      return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s}) rotate(${(i * 37) % 30 - 15})">${dot(-22, 13, 12, R)}${dot(22, 13, 12, R)}${dot(0, -5, 20, B)}</g>`;
    }).join('');
  },
  // a red and b blue atoms; whole groups of the simplest ratio stand in a green frame
  mix({ a, b }) {
    const g = gcd(a, b), x = a / g, y = b / g, rows = Math.max(x, y), high = 200 / g, r = Math.min(g > 1 ? 11 : 15, high / 2 - 3, 160 / rows / 2.4);
    let out = frame();
    for (let i = 0; i < g; i++) {
      const top = 30 + i * high, two = high > 44, mid = top + high / 2;
      if (g > 1) out += `<rect x="24" y="${top + 3}" width="172" height="${high - 6}" rx="14" fill="#E4FAEA" stroke="#2ED158" stroke-width="4"/>`;
      const line = (n, c, cy, x0, w) => Array.from({ length: n }, (_, k) => dot(Math.round(x0 + w * (k + 0.5) / n), Math.round(cy), r, c)).join('');
      out += two ? line(x, R, mid - r - 3, 110 - x * r * 1.2, x * r * 2.4) + line(y, B, mid + r + 3, 110 - y * r * 1.2, y * r * 2.4)
        : line(x, R, mid, 34, 152 * x / (x + y)) + line(y, B, mid, 34 + 152 * x / (x + y), 152 * y / (x + y));
    }
    return out;
  },
  // h H2 (red) and o O2 (blue) molecules; plain: no hint, else finished 2 H2 + O2 sets are framed and the rest stands below
  sets({ h, o, plain }) {
    const two = (x, y, c, r) => dot(x - r * 0.97, y, r, c) + dot(x + r * 0.97, y, r, c);
    let out = frame();
    if (plain) { for (const [i, [x, y]] of spread(h + o, 26, 38, 168, 184).entries()) out += two(x, y, i % Math.ceil((h + o) / o) === 1 && i / Math.ceil((h + o) / o) < o ? B : R, 9); return out; }
    const k = Math.min(Math.floor(h / 2), o), high = k ? Math.min(50, 150 / k) : 0;
    for (let i = 0; i < k; i++) {
      const y = 32 + high * (i + 0.5), r = Math.min(9, high / 2 - 5);
      out += `<rect x="24" y="${(32 + high * i + 2).toFixed(0)}" width="172" height="${(high - 5).toFixed(0)}" rx="13" fill="#E4FAEA" stroke="#2ED158" stroke-width="4"/>` + two(56, y, R, r) + two(100, y, R, r) + two(160, y, B, r);
    }
    const rest = [...Array(h - 2 * k).fill(R), ...Array(o - k).fill(B)], top = 36 + k * high;
    return out + spread(rest.length, 26, top, 168, 228 - top).map(([x, y], i) => two(x, y, rest[i], rest.length > 6 ? 7 : 9)).join('');
  },
  // n loose H atoms
  atoms: ({ n }) => frame() + spread(n, 26, 40, 168, 180).map(([x, y]) => dot(x, y, 13, R)).join(''),
};
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const frame = () => `<rect x="12" y="24" width="196" height="212" rx="24" fill="#fff" stroke="${INK}" stroke-width="6"/>`;

const ALL = { ...SCENES, ...BIO, ...ATOM, ...LAB, ...GRAPH };
export function scene(s) {
  const draw = ALL[s.kind];
  if (!draw) throw new Error(`no drawing "${s.kind}" in js/ui/scenes.js`);
  return svg(`<svg viewBox="0 0 220 250" aria-hidden="true">${draw(s)}</svg>`, 'scene');
}
export const sceneKinds = Object.keys(ALL);

// a drawing that glides from picture a to picture b: numbers move, everything else changes at once. Gives back a function that stops it
const between = (a, b, k) => (typeof b === 'number' && typeof a === 'number' ? (Number.isInteger(a) && Number.isInteger(b) && Math.abs(b - a) < 60 ? Math.round(a + (b - a) * k) : a + (b - a) * k)
  : Array.isArray(b) && Array.isArray(a) ? b.map((x, i) => between(a[i] ?? x, x, k)) : b);
export function tween(place, a, b, ms) {
  const draw = k => place.replaceChildren(scene(Object.fromEntries(Object.keys(b).map(key => [key, a.kind === b.kind ? between(a[key] ?? b[key], b[key], k) : b[key]]))));
  if (!ms || a === b) { draw(1); return null; }
  let go = true; const t0 = performance.now(), step = t => { if (!go || !place.isConnected) return; const x = Math.min(1, (t - t0) / ms); draw(1 - (1 - x) ** 3); if (x < 1) requestAnimationFrame(step); };
  draw(0); requestAnimationFrame(step); return () => { go = false; };
}
