// Drawings of graphs, energy diagrams and organic formulas. Same rules as scenes.js.
import { dot, text } from './scenes-atom.js';
const R = '#FF2D3F', B = '#1E7BFF', G = '#2ED158', INK = '#101828', GREY = '#98A2B3';
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const axes = `<path d="M30 28 V222 H208" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const sig = (x, m, k) => 1 / (1 + Math.exp(-(x - m) * k));

// curves: x and y from 0 to 1. A new curve = one line; names of the axes in the second place
const CURVES = {
  rate: [x => 0.92 * (1 - Math.exp(-4 * x)), 'хугацаа', 'V(хий)'],
  half: [x => 0.95 * 0.5 ** (x * 4), 'хугацаа', 'c'],
  titration: [x => x < 0.5 ? 0.2 + 0.16 * sig(x, 0.12, 22) + 0.12 * x + 0.5 * sig(x, 0.5, 60) : 0.42 + 0.5 * sig(x, 0.5, 60) - 0.11 * (1 - x), 'V(NaOH)', 'pH'],
  exp: [x => 0.06 * Math.exp(2.75 * x), 'T', 'хурд'],
  solubility: [x => 0.12 + 0.75 * x ** 1.8, 'T', 'УЧ'],
  strong: [x => 0.06 + 0.1 * x + 0.8 * sig(x, 0.5, 70), 'V(NaOH)', 'pH'],
};
export const curveNames = Object.keys(CURVES);
const NARROW = new Set(['H', 'O', 'S', 'N', 'C']);

export const GRAPH = {
  // a curve from CURVES with a point at x
  plot({ id, x }) {
    const [f, xl, yl] = CURVES[id], X = v => 34 + v * 168, Y = v => 218 - v * 180;
    return axes + `<path d="M${Array.from({ length: 61 }, (_, i) => `${X(i / 60).toFixed(1)} ${Y(f(i / 60)).toFixed(1)}`).join(' L')}" fill="none" stroke="${B}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M${X(x)} 218 V${Y(f(x))} H34" fill="none" stroke="${R}" stroke-width="3" stroke-dasharray="4 7"/>` + dot(X(x), Y(f(x)), 12, R, 4) + text(200, 244, xl, 15, INK, 'end') + text(38, 24, yl, 15, INK, 'start');
  },
  // bars: v heights (any numbers), l labels, hot index is red
  bars({ v, l = [], hot = -1 }) {
    const top = Math.max(...v), w = 176 / v.length;
    return axes + v.map((x, i) => { const h = Math.max(4, 172 * x / top); return `<rect x="${(40 + i * w).toFixed(1)}" y="${(218 - h).toFixed(1)}" width="${(w * 0.74).toFixed(1)}" height="${h.toFixed(1)}" rx="5" fill="${i === hot ? R : B}"/>` + text((40 + i * w + w * 0.37).toFixed(1), 243, l[i] ?? '', w < 30 ? 13 : 16); }).join('');
  },
  // energy profile: a reactants, b products, top of the hill (0-100), cat: a lower hill with a catalyst
  profile({ a, b, top, cat }) {
    const y = v => 218 - v * 1.75, hill = (t, c, d) => `<path d="M36 ${y(a)} H64 C92 ${y(a)} 92 ${y(t)} 116 ${y(t)} S142 ${y(b)} 164 ${y(b)} H204" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" ${d}/>`, down = b < a, c = down ? R : B;
    return axes + (cat ? hill(top, '#C5CFDB', '') + hill(cat, G, '') : hill(top, B, '')) + `<path d="M64 ${y(a)} H176" stroke="${GREY}" stroke-width="3" stroke-dasharray="3 8"/><path d="M180 ${y(a)} V${y(b) - (down ? 12 : -12)} m-8 ${down ? -9 : 9} l8 ${down ? 11 : -11} l8 ${down ? -11 : 11}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + text(204, y((a + b) / 2) + 6, '∆H', 16, down ? '#C40F27' : '#1160E0') + text(40, 24, 'E', 17);
  },
  // energy levels as steps, list from left to right, names under them
  levels({ list, l = [] }) {
    const w = 164 / list.length, y = v => 214 - v * 1.75;
    return axes + list.map((v, i) => `<path d="M${40 + i * w} ${y(v)} h${w - 10}" stroke="${i === list.length - 1 ? G : B}" stroke-width="9" stroke-linecap="round"/>` + (i ? `<path d="M${35 + i * w} ${y(list[i - 1])} V${y(v)}" stroke="${R}" stroke-width="4" stroke-dasharray="4 7"/>` : '') + text(40 + i * w + (w - 10) / 2, y(v) - 12, l[i] ?? '', 14)).join('');
  },
  // organic formula as a zigzag: parts, bonds (1, 2, 3), up: side groups { index: text }, ups: their bond, hot: marked parts
  chain({ parts, bonds = [], up = {}, ups = {}, hot = [] }) {
    const n = parts.length, w = n > 1 ? Math.min(84, 158 / (n - 1)) : 0, X = i => 110 + (i - (n - 1) / 2) * w, Y = i => (Object.keys(up).length ? 158 : 130) + (n > 2 ? (i % 2 ? -17 : 17) : 0), s = n > 5 ? 14 : n > 4 ? 16 : n > 3 ? 19 : n > 2 ? 23 : 28;
    const bond = (x1, y1, x2, y2, k) => { const a = Math.atan2(y2 - y1, x2 - x1) + 1.57; return times(k, j => { const d = (j - (k - 1) / 2) * 8, ox = d * Math.cos(a), oy = d * Math.sin(a); return `<path d="M${(x1 + ox).toFixed(1)} ${(y1 + oy).toFixed(1)} L${(x2 + ox).toFixed(1)} ${(y2 + oy).toFixed(1)}" stroke="${INK}" stroke-width="5"/>`; }); };
    const box = (x, y, t, on) => { const bw = Math.max(26, [...t].reduce((a, c) => a + (/[₀-₉⁺⁻]/.test(c) ? 0.36 : 0.66), 0) * s + 14); return `<rect x="${(x - bw / 2).toFixed(1)}" y="${(y - s * 0.85).toFixed(1)}" width="${bw.toFixed(1)}" height="${(s * 1.7).toFixed(1)}" rx="${s * 0.6}" fill="${on ? R : '#CFE4FF'}" stroke="${on ? '#C40F27' : B}" stroke-width="3"/>` + text(x.toFixed(1), (y + s * 0.35).toFixed(1), t, s, on ? '#fff' : INK); };
    // long groups at the ends must stay inside the drawing: the whole formula is made smaller when it is too wide
    const half = t => Math.max(26, [...t].reduce((a, c) => a + (/[₀-₉⁺⁻]/.test(c) ? 0.36 : 0.66), 0) * s + 14) / 2, left = Math.min(...parts.map((t, i) => X(i) - half(t))) - 3, right = Math.max(...parts.map((t, i) => X(i) + half(t))) + 3, k = Math.min(1, 220 / (right - left));
    let out = '';
    for (let i = 1; i < n; i++) out += bond(X(i - 1), Y(i - 1), X(i), Y(i), bonds[i - 1] || 1);
    for (const [i, t] of Object.entries(up)) out += bond(X(+i), Y(+i), X(+i), Y(+i) - 66, ups[i] || 1) + box(X(+i), Y(+i) - 66, t, hot.includes('up' + i) || (NARROW.has(t) && hot.includes(+i)));
    return `<g transform="translate(${(110 - (left + right) / 2 * k).toFixed(1)} ${(130 - 130 * k).toFixed(1)}) scale(${k.toFixed(3)})">${out + parts.map((t, i) => box(X(i), Y(i), t, hot.includes(i))).join('')}</g>`;
  },
  // benzene; sub: a group on the ring; single: drawn with separate double bonds
  benzene({ sub, single }) {
    const P = times => Array.from({ length: 6 }, (_, i) => [110 + times * Math.cos(i * 1.0472 - 1.5708), 146 + times * Math.sin(i * 1.0472 - 1.5708)]), p = P(66), q = P(50);
    return `<path d="M${p.map(a => a.map(v => v.toFixed(1)).join(' ')).join(' L')}Z" fill="#E8F3FF" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + (single ? [0, 2, 4].map(i => `<path d="M${q[i].map(v => v.toFixed(1)).join(' ')} L${q[i + 1].map(v => v.toFixed(1)).join(' ')}" stroke="${R}" stroke-width="7" stroke-linecap="round"/>`).join('') : `<circle cx="110" cy="146" r="38" fill="none" stroke="${R}" stroke-width="7"/>`) + (sub ? `<path d="M110 80 V52" stroke="${INK}" stroke-width="7"/>` + `<rect x="70" y="20" width="80" height="36" rx="16" fill="${R}"/>` + text(110, 45, sub, 20, '#fff') : '');
  },
  // polymer: n beads; two: two kinds of monomers in turn
  beadchain({ n, two }) {
    const at = i => [36 + (i % 4) * 50, 74 + Math.floor(i / 4) * 62 + (i % 2) * 14], order = i => Math.floor(i / 4) % 2 ? Math.floor(i / 4) * 4 + 3 - (i % 4) : i, P = Array.from({ length: n }, (_, i) => at(order(i)));
    return `<path d="M${P.map(a => a.join(' ')).join(' L')}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + P.map(([x, y], i) => dot(x, y, 18, two && i % 2 ? R : B, 3)).join('');
  },
  // two blocks of numbers side by side, e.g. before and after dilution
  cups({ list }) {
    const w = 196 / list.length;
    return list.map(([fill, color, name], i) => { const x = 12 + i * w, b = w - 14, h = 130 * fill / 100; return `<rect x="${x + 4}" y="${206 - h}" width="${b - 4}" height="${h}" fill="${color}"/><path d="M${x} 66 V208 H${x + b} V66" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>` + text(x + b / 2, 234, name, 15); }).join('');
  },
  // plus and minus blocks that show a sum, e.g. enthalpy of bonds broken and made
  tower: ({ up, down, l = ['', ''] }) => `<path d="M14 214 H206" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><rect x="38" y="${214 - up * 1.7}" width="56" height="${up * 1.7}" rx="7" fill="${B}"/><rect x="126" y="${214 - down * 1.7}" width="56" height="${down * 1.7}" rx="7" fill="${R}"/>` + text(66, 238, l[0], 15) + text(154, 238, l[1], 15) + text(66, 206 - up * 1.7, '+', 24, '#1160E0') + text(154, 206 - down * 1.7, '−', 26, '#C40F27'),
};
