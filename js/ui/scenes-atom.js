// Drawings of atoms, ions, bonds and lattices. Same rules as scenes.js: numbers in, SVG text out, 220 x 250.
import { scatter } from './scatter.js';
const R = '#FF2D3F', B = '#1E7BFF', G = '#2ED158', INK = '#101828', EDGE = '#17963A', GREY = '#98A2B3';
export const dot = (x, y, r, c, w = 2.5) => `<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="${c}" stroke="#fff" stroke-width="${w}"/>`;
export const text = (x, y, t, size = 20, c = INK, anchor = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="${anchor}" fill="${c}">${t}</text>`;
export const frame = (fill = '#fff') => `<rect x="12" y="24" width="196" height="212" rx="24" fill="${fill}" stroke="${INK}" stroke-width="6"/>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const SYMBOLS = ' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const ion = (x, y, r, name, q, sign, c) => dot(x, y, r, c, 3) + `<text x="${x}" y="${y + r * 0.32}" font-size="${(r * (name.length > 1 ? 0.74 : 0.95)).toFixed(1)}" font-weight="800" text-anchor="middle" fill="#fff">${name}<tspan dy="${-r * 0.4}" font-size="${r * 0.62}">${q > 1 ? q : ''}${sign}</tspan></text>`;

// electrons of element z over the subshells, in filling order; Cr and Cu as they really are
export function config(z) {
  const order = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6]], out = [];
  let left = z;
  for (const [name, max] of order) { if (left <= 0) break; out.push([name, Math.min(left, max), max / 2]); left -= max; }
  if (z === 24 || z === 29) { out.find(o => o[0] === '4s')[1] = 1; out.find(o => o[0] === '3d')[1] += 1; }
  return out;
}

export const ATOM = {
  // nucleus with p protons and n neutrons, e electrons around (e left out = same as p)
  nucleus({ p, n, e = p }) {
    const all = p + n, r = all > 40 ? 5 : all > 24 ? 7 : all > 14 ? 9 : 12, kinds = [], out = [];
    for (let i = 0; i < all; i++) kinds.push(Math.floor((i + 1) * p / all) > Math.floor(i * p / all));
    scatter(all, [40, 60, 140, 140], r, { gap: -0.5, pull: [110, 130] }).forEach(([x, y], i) => out.push(dot(x, y, r, kinds[i] ? R : GREY, 1.5)));
    return `<circle cx="110" cy="130" r="92" fill="#E8F3FF" stroke="#C5CFDB" stroke-width="3" stroke-dasharray="5 9"/>` + out.join('') + times(e, i => dot(110 + 92 * Math.cos(i * 6.283 / e - 1.57), 130 + 92 * Math.sin(i * 6.283 / e - 1.57), e > 14 ? 5 : 7, B));
  },
  // shells, e.g. [2, 8, 1]; lose / gain: electrons shown leaving or arriving on the outer shell
  shells({ list, name = '', lose = 0, gain = 0 }) {
    const k = list.length, step = k > 3 ? 20 : k > 2 ? 26 : 34, last = 26 + step * k - step / 3, out = list.map((n, i) => {
      const r = 26 + step * (i + 1) - step / 3;
      return `<circle cx="110" cy="130" r="${r}" fill="none" stroke="#A8D8FF" stroke-width="4"/>` + times(n, j => { const a = j * 6.283 / n - 1.57, out2 = i === k - 1 && j < lose, d = out2 ? r + 17 : r; return dot(110 + d * Math.cos(a), 130 + d * Math.sin(a), 7, out2 ? R : B); });
    });
    return out.join('') + times(gain, j => dot(110 + (last + 16) * Math.cos(0.6 + j * 0.5), 130 + (last + 16) * Math.sin(0.6 + j * 0.5), 7, G)) + dot(110, 130, 20, R, 3) + (name ? text(110, name.length > 3 ? 135 : 137, name, name.length > 3 ? 13 : name.length > 2 ? 16 : 19, '#fff') : '');
  },
  // small periodic table, one column or row marked. hot: column 1-18, row: period 1-7
  table({ hot, row }) {
    let out = '';
    for (let r = 1; r <= 5; r++) for (let c = 1; c <= 18; c++) {
      if ((r === 1 && c > 1 && c < 18) || (r < 4 && c > 2 && c < 13)) continue;
      const on = c === hot || r === row;
      out += `<rect x="${(9 + (c - 1) * 11.3).toFixed(1)}" y="${70 + (r - 1) * 24}" width="9.800" height="21" rx="2.500" fill="${on ? R : c < 3 ? '#CFE4FF' : c > 12 ? '#C9F3D5' : '#E1E7EF'}"/>`;
    }
    return out;
  },
  // na ions a(p+) and nb ions b(q-); a bar below shows whether the charges cancel
  ions({ a, p, b, q, na, nb }) {
    const row = (n, y, f) => times(n, i => f(110 + (i - (n - 1) / 2) * Math.min(62, 176 / n), y)), r = Math.max(na, nb) > 3 ? 21 : 27, plus = na * p, minus = nb * q, ok = plus === minus;
    return row(na, 62, (x, y) => ion(x, y, r, a, p, '+', R)) + row(nb, 132, (x, y) => ion(x, y, r, b, q, '−', B)) +
      `<rect x="22" y="188" width="176" height="42" rx="21" fill="${ok ? '#DCF8E4' : '#FFE3E6'}" stroke="${ok ? EDGE : '#E5122A'}" stroke-width="4"/>` + text(110, 216, `+${plus} − ${minus} = ${ok ? 0 : plus > minus ? '+' + (plus - minus) : '−' + (minus - plus)}`, 21);
  },
  // two atoms with shared pairs in the middle and lone pairs outside
  pair({ a, b, shared, la = 0, lb = 0 }) {
    const lone = (cx, side, n) => times(n, i => { const an = [0, -1.25, 1.25][i], x = cx + side * 56 * Math.cos(an), y = 130 + 56 * Math.sin(an), dx = 6 * Math.sin(an), dy = 6 * Math.cos(an); return dot(x - dx, y - dy, 5.5, side < 0 ? B : R, 1.5) + dot(x + dx, y + dy, 5.5, side < 0 ? B : R, 1.5); });
    return `<circle cx="74" cy="130" r="56" fill="#CFE4FF" fill-opacity=".8" stroke="${B}" stroke-width="4"/><circle cx="146" cy="130" r="56" fill="#FFD3D8" fill-opacity=".7" stroke="${R}" stroke-width="4"/>` +
      text(56, 137, a, 24) + text(164, 137, b, 24) + times(shared, i => { const y = 130 + (i - (shared - 1) / 2) * 24; return dot(103, y, 6.5, B) + dot(117, y, 6.5, R); }) + lone(74, -1, la) + lone(146, 1, lb);
  },
  // orbital boxes of element z (1 to 36)
  boxes({ z }) {
    const c = config(z), h = Math.min(34, 200 / c.length), a = h * 0.3;
    return c.map(([name, n, boxes], i) => {
      const y = 232 - (i + 1) * h, w = Math.min(28, h - 3), x0 = 60;
      return text(32, y + h * 0.68, name, 16) + times(boxes, j => {
        const x = x0 + j * (w + 2), up = j < n, down = j + boxes < n, cy = y + h / 2;
        return `<rect x="${x}" y="${(y + 1.5).toFixed(1)}" width="${w}" height="${(h - 3).toFixed(1)}" rx="4" fill="#fff" stroke="${INK}" stroke-width="2.500"/>` + (up ? `<path d="M${x + w * 0.32} ${cy + a} V${cy - a} l-3.500 5" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round"/>` : '') + (down ? `<path d="M${x + w * 0.68} ${cy - a} V${cy + a} l3.500 -5" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/>` : '');
      });
    }).join('') + text(110, 24, SYMBOLS[z] || '', 22);
  },
  // shape of a molecule: b bonds, l lone pairs on the central atom c
  vsepr({ b, l = 0, c = 'A' }) {
    const D = { '2,0': [180, 0], '3,0': [-90, 30, 150], '4,0': [-90, 20, 100, 170], '3,1': [35, 90, 145], '2,1': [30, 150], '2,2': [38, 142], '5,0': [-90, 90, 0, 150, 210], '6,0': [-90, 90, -25, 25, 155, 205] }[`${b},${l}`], lone = { 1: [-90], 2: [-130, -50] }[l] || [], p = (deg, r) => [110 + r * Math.cos(deg * 0.01745), 130 + r * Math.sin(deg * 0.01745)];
    return D.map(d => { const [x, y] = p(d, 72); return `<path d="M110 130 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${INK}" stroke-width="9"/>`; }).join('') + lone.map(d => { const [x, y] = p(d, 52); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="24" ry="17" transform="rotate(${d} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#C9F3D5" stroke="${EDGE}" stroke-width="3"/>` + dot(x - 6, y, 5, EDGE, 1) + dot(x + 6, y, 5, EDGE, 1); }).join('') +
      D.map(d => { const [x, y] = p(d, 72); return dot(x, y, 20, R, 3); }).join('') + dot(110, 130, 28, B, 3) + text(110, 138, c, 23, '#fff');
  },
  // two atoms sharing a cloud; d: 0 = equal, 1-5 = pulled to the right atom, 6 = given away
  dipole({ d, a = '', b = '' }) {
    const s = d * 7;
    return `<ellipse cx="${110 + s}" cy="130" rx="${88 - d * 5}" ry="52" fill="#74BFFF" opacity=".55"/><ellipse cx="${116 + s * 1.3}" cy="130" rx="${52 - d * 4}" ry="38" fill="${B}" opacity=".5"/>` + dot(66, 130, 23, R, 3) + dot(154, 130, 23, R, 3) + text(66, 137, a, 19, '#fff') + text(154, 137, b, 19, '#fff') +
      (d ? text(66, 66, d > 5 ? '+' : 'δ+', 26, '#C40F27') + text(154, 66, d > 5 ? '−' : 'δ−', 26, '#1160E0') : '') + (d ? `<path d="M74 212 H${120 + d * 5} m-11 -9 l11 9 l-11 9" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : '');
  },
  // water molecules; on: hydrogen bonds between them
  hbond({ on }) {
    const w = (x, y, t) => `<g transform="translate(${x} ${y}) rotate(${t})">${dot(-20, 13, 11, R)}${dot(20, 13, 11, R)}${dot(0, -3, 18, B)}</g>`, at = on ? [[62, 74, 0], [154, 92, 40], [64, 176, -20], [158, 192, 10]] : [[52, 62, 20], [168, 82, 70], [56, 196, -50], [164, 206, 160]];
    return (on ? `<path d="M80 96 L132 96 M60 104 L62 152 M156 116 L156 168 M88 178 L134 190" stroke="${G}" stroke-width="6" stroke-dasharray="3 11" stroke-linecap="round"/>` : '') + at.map(a => w(...a)).join('');
  },
  // lattice types: ionic, metal, molecular, giant (diamond-like), layers (graphite). shift: layer moved by a hit
  lattice({ type, shift = 0 }) {
    let out = '';
    if (type === 'layers') { for (let l = 0; l < 3; l++) { const y = 62 + l * 66; for (let i = 0; i < 4; i++) { const x = 28 + i * 46, m = l === 1 ? shift * 14 : 0; out += `<path d="M${x + m} ${y} l15 -12 l24 0 l9 12 l-15 12 l-24 0Z" fill="none" stroke="${INK}" stroke-width="5"/>`; } } return out; }
    if (type === 'giant') { const P = [[110, 44], [50, 96], [170, 96], [110, 120], [50, 172], [170, 172], [110, 212]], L = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 6], [4, 6], [5, 6], [3, 4], [3, 5]]; return L.map(([a, b]) => `<path d="M${P[a]} L${P[b]}" stroke="${INK}" stroke-width="7"/>`).join('') + P.map(p => dot(...p, 17, GREY, 3)).join(''); }
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const x = 40 + c * 46 + (r < 2 ? shift * 23 : 0), y = 60 + r * 46;
      if (type === 'ionic') out += (r + c) % 2 ? dot(x, y, 24, B) + text(x, y + 9, '−', 26, '#fff') : dot(x, y, 16, R) + text(x, y + 8, '+', 22, '#fff');
      else if (type === 'metal') out += dot(x, y, 17, GREY) + text(x, y + 7, '+', 20, '#fff') + dot(x + 23, y + 22 - (c % 2) * 8, 5, B, 1.5);
      else if ((r + c) % 2 === 0) out += `<g transform="rotate(${r * 40 + c * 25} ${x + 12} ${y})">${dot(x + 1, y, 10.5, B)}${dot(x + 21, y, 10.5, B)}</g>`;
    }
    const k = 214 / (206 + shift * 23);                 // a moved layer must stay inside the drawing
    return shift ? `<g transform="translate(3 ${(125 - 125 * k).toFixed(1)}) scale(${k.toFixed(3)})">${out}</g>` : out;
  },
  // complex ion: n ligands l around the metal m, on a coloured solution
  complex({ n, m, l, color }) {
    return frame(color) + times(n, i => { const a = i * 6.283 / n - 1.57, x = 110 + 68 * Math.cos(a), y = 130 + 68 * Math.sin(a); return `<path d="M110 130 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${INK}" stroke-width="5"/>` + dot(x, y, 21, '#fff', 0) + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="21" fill="none" stroke="${B}" stroke-width="4"/>` + text(x.toFixed(1), (y + 5).toFixed(1), l, 14); }) + dot(110, 130, 28, R, 3) + text(110, 137, m, 18, '#fff');
  },
  // 64 nuclei, `left` of them not decayed yet
  decay: ({ left }) => frame() + times(64, i => { const k = (i * 37) % 64; return dot(33 + (i % 8) * 22, 48 + Math.floor(i / 8) * 24, 8.5, k < left ? R : '#D5DCE6', 1.5); }),
};
