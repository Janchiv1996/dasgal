// A real 3D molecule that the student turns with a finger or the mouse. molecule('ethanol') gives an element.
// Shapes: content/molecules.js. Atom colours are the same as in the clips and drawings: one line in LOOK.
import { h } from '../core/h.js';
import { calm } from '../core/prefs.js';
import { MOLECULES } from '../../content/molecules.js';
import { T } from '../../content/text.js';

//             colour, light side, dark side, size
const LOOK = { H: ['#FF2D3F', '#FF9AA3', '#C40F27', 0.3], C: ['#344054', '#8593A8', '#1A2230', 0.46], O: ['#1E7BFF', '#9CC6FF', '#0F55C4', 0.44], N: ['#8CC1FF', '#E3F0FF', '#4A8FE0', 0.44], F: ['#2ED158', '#B4F3C5', '#17963A', 0.42], Cl: ['#14A34A', '#93E3AF', '#0B6B2F', 0.55], S: ['#FFC21A', '#FFEAA8', '#C98B00', 0.56], P: ['#FF8A1F', '#FFD0A3', '#C25F00', 0.56], B: ['#C98B4A', '#EFD2B0', '#8C5A28', 0.48] };

const cache = {};
function read(id) {
  const m = MOLECULES[id]; if (!m) throw new Error(`no molecule "${id}" in content/molecules.js`);
  return cache[id] ||= {
    ...m, P: m.atoms.split(' ').map(a => { const [s, ...x] = a.split(','); return { s, x: x.map(Number) }; }),
    B: m.bonds ? m.bonds.split(' ').map(b => { const [, i, j, k] = b.match(/^(\d+)-(\d+)([=#]?)$/); return [+i, +j, k === '=' ? 2 : k === '#' ? 3 : 1]; }) : [],
  };
}
const times = (a, b) => a.map(r => [0, 1, 2].map(j => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]));
const turnX = t => [[1, 0, 0], [0, Math.cos(t), -Math.sin(t)], [0, Math.sin(t), Math.cos(t)]], turnY = t => [[Math.cos(t), 0, Math.sin(t)], [0, 1, 0], [-Math.sin(t), 0, Math.cos(t)]];

export function molecule(id, { labels = true, name } = {}) {
  const m = read(id), can = h('canvas', { tabindex: 0, role: 'img', 'aria-label': `${name || `${m.mn} (${m.en})`}, ${m.f}. ${T.mol.turn}` });
  const far = Math.max(...m.P.map(p => Math.hypot(...p.x) + LOOK[p.s][3])), kinds = [...new Set(m.P.map(p => p.s))];
  let R = times(turnX(-0.35), turnY(0.5)), spin = !calm(), held = null, last = 0, seen = false;

  function draw() {
    const w = can.clientWidth, hh = can.clientHeight, dpr = Math.min(2, devicePixelRatio || 1); if (!w) return;
    if (can.width !== Math.round(w * dpr)) { can.width = Math.round(w * dpr); can.height = Math.round(hh * dpr); }
    const g = can.getContext('2d'), k = Math.min(w, hh) / 2 / (far * 1.08); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, hh);
    const Q = m.P.map(p => { const [x, y, z] = R.map(r => r[0] * p.x[0] + r[1] * p.x[1] + r[2] * p.x[2]), f = 1 + z / far * 0.16; return { s: p.s, x: w / 2 + x * k * f, y: hh / 2 - y * k * f, z, r: LOOK[p.s][3] * k * f }; });
    const parts = Q.map(q => ({ z: q.z, go: () => ball(g, q, labels) }));
    for (const [i, j, n] of m.B) {                       // each bond in two halves, coloured like its atoms, hidden behind what is in front
      const a = Q[i], b = Q[j], mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, l = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / l, ny = (b.x - a.x) / l, wide = k * (n > 1 ? 0.13 : 0.2);
      for (const e of [a, b]) parts.push({ z: (a.z + b.z) / 2 * 0.5 + e.z * 0.5 - 0.02, go: () => { for (let q = 0; q < n; q++) { const d = (q - (n - 1) / 2) * k * 0.27; stick(g, e.x + nx * d, e.y + ny * d, mid.x + nx * d, mid.y + ny * d, wide, n > 1); } } });
    }
    parts.sort((a, b) => a.z - b.z).forEach(p => p.go());
  }
  const loop = t => { if (!can.isConnected) { if (seen) return; } else seen = true; if (spin && !held) { R = times(turnY(Math.min(40, t - last) * 0.0005), R); draw(); requestAnimationFrame(loop); } last = t; };
  const turn = (dx, dy) => { R = times(times(turnX(dy), turnY(dx)), R); draw(); };
  can.addEventListener('pointerdown', e => { held = [e.clientX, e.clientY]; spin = false; can.setPointerCapture(e.pointerId); el.classList.add('touched'); });
  can.addEventListener('pointermove', e => { if (!held) return; turn((e.clientX - held[0]) * 0.011, (e.clientY - held[1]) * 0.011); held = [e.clientX, e.clientY]; });
  for (const up of ['pointerup', 'pointercancel']) can.addEventListener(up, () => { held = null; });
  can.addEventListener('keydown', e => { const d = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }[e.key]; if (d) { e.preventDefault(); spin = false; turn(...d); } });
  const el = h('figure.molecule', can, h('figcaption', name ? h('b', name) : [h('b', m.mn), ' ', h('span.en', `(${m.en})`)], ' ', h('span.f', m.f), h('span.key', kinds.map(s => h('span', h('i', { style: { background: LOOK[s][0] } }), s)))));
  new ResizeObserver(() => requestAnimationFrame(draw)).observe(can); requestAnimationFrame(loop);
  return el;
}

function ball(g, q, label) {
  const [c, light, dark] = LOOK[q.s], s = g.createRadialGradient(q.x - q.r * 0.35, q.y - q.r * 0.4, q.r * 0.08, q.x, q.y, q.r);
  s.addColorStop(0, light); s.addColorStop(0.45, c); s.addColorStop(1, dark); g.fillStyle = s; g.beginPath(); g.arc(q.x, q.y, q.r, 0, 6.2832); g.fill();
  if (label && q.r > 11) { g.fillStyle = q.s === 'N' || q.s === 'S' ? '#101828' : '#fff'; g.font = `800 ${Math.round(q.r * (q.s.length > 1 ? 0.85 : 1))}px Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q.s, q.x, q.y + q.r * 0.06); }
}
// double and triple bonds are green, as in the clips
function stick(g, x1, y1, x2, y2, w, more) {
  g.lineCap = 'butt';
  for (const [k, c] of more ? [[1, '#0F8A3B'], [0.62, '#2ED158'], [0.22, '#C9F3D5']] : [[1, '#7B8798'], [0.62, '#A9B4C4'], [0.22, '#E1E7EF']]) { g.strokeStyle = c; g.lineWidth = w * k; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
}
