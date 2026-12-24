// Biology drawings for lessons. Same rules as scenes.js: a function gets the numbers and returns SVG text, 220 x 250.
const R = '#FF2D3F', B = '#1E7BFF', G = '#2ED158', INK = '#101828', EDGE = '#17963A';
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2.5"/>`;
const label = (x, y, t, c = INK, size = 17, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" fill="${c}" ${more}>${t}</text>`;
const arrow = (x1, y1, x2, y2, c, w = 7) => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 + 15 * Math.cos(a + d)).toFixed(1)} ${(y2 + 15 * Math.sin(a + d)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(2.5)} L${x2} ${y2} L${p(-2.5)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
const tank = (fill, inside) => `<rect x="12" y="24" width="196" height="212" rx="24" fill="${fill}" stroke="${INK}" stroke-width="6"/>${inside}`;

// enzyme body with a wedge-shaped active site; bent: 0 normal, 1 completely changed
const enzyme = (cx, cy, bent) => {
  const w = 34 - 26 * bent, d = 44 - 34 * bent, k = 14 * bent;
  return `<path d="M${cx - w} ${cy - 40 + k} L${cx} ${cy - 40 + d + k} L${cx + w} ${cy - 40 - k} C${cx + 78} ${cy - 52 + k * 2} ${cx + 88 - k * 2} ${cy + 10} ${cx + 62} ${cy + 42 - k} C${cx + 30} ${cy + 66} ${cx - 40 - k} ${cy + 62 - k} ${cx - 66 + k} ${cy + 36} C${cx - 90} ${cy + 8} ${cx - 76 + k} ${cy - 54} ${cx - w} ${cy - 40 + k}Z" fill="${G}" stroke="${EDGE}" stroke-width="6" stroke-linejoin="round"/>`;
};
const wedge = (cx, cy) => `<path d="M${cx - 32} ${cy - 22} H${cx + 32} L${cx} ${cy + 20}Z" fill="${R}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;

export const BIO = {
  // shape: 'wedge' fits the enzyme, 'round' does not
  lock: ({ shape }) => enzyme(110, 168, 0) + (shape === 'wedge' ? wedge(110, 62) : `<circle cx="110" cy="62" r="30" fill="${R}"/>`) + arrow(110, 98, 110, 112, INK, 5),

  // t in °C, rate in %
  heat({ t, rate }) {
    const bent = t <= 40 ? 0 : Math.min(1, (t - 40) / 30), fits = rate > 25, h = Math.round(176 * t / 80);
    return `<rect x="18" y="26" width="24" height="196" rx="12" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="24" y="${214 - h}" width="12" height="${h}" rx="6" fill="${R}"/><circle cx="30" cy="222" r="17" fill="${R}" stroke="${INK}" stroke-width="5"/>` +
      `<g transform="translate(38 14) scale(.86)">${enzyme(110, 176, bent)}${wedge(110, fits ? 154 : 70)}</g>` +
      `<rect x="62" y="24" width="146" height="18" rx="9" fill="#E6EBF2"/>` + (rate ? `<rect x="62" y="24" width="${Math.max(18, 1.46 * rate).toFixed(0)}" height="18" rx="9" fill="${B}"/>` : '');
  },

  // red blood cell in water; salt: number of dots outside
  blood({ salt }) {
    const spots = []; for (let i = 0; i < 60 && spots.length < salt; i++) { const x = 28 + (i * 47) % 166, y = 42 + (i * 71) % 180; if (Math.hypot(x - 110, y - 132) > 66) spots.push([x, y]); }
    return tank('#A8D8FF', spots.map(([x, y]) => dot(x, y, 6, G)).join('') + `<ellipse cx="110" cy="132" rx="50" ry="36" fill="${R}" stroke="#C40F27" stroke-width="6"/><ellipse cx="110" cy="132" rx="22" ry="12" fill="#C40F27" opacity=".45"/>`);
  },

  // plant cell; c: concentration outside, change: mass change in %, positive = water comes in
  plant({ c, change }) {
    const s = 1 - Math.max(0, -change) * 0.016, w = 122 * s, h = 134 * s, v = change > 0 ? 0.74 : 0.62, n = Math.round(c * 24), cx = 110, cy = 130, out = [];
    for (let i = 0; i < n; i++) { const p = 720 * (i + 0.5) / n; out.push(p < 170 ? [25 + p, 39] : p < 360 ? [194, 39 + p - 170] : p < 530 ? [194 - (p - 360), 222] : [25, 222 - (p - 530)]); }
    const box = (bw, bh, r, fill, stroke, sw) => `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(cy - bh / 2).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
    const a = change > 0 ? [arrow(26, cy, 62, cy, B), arrow(194, cy, 158, cy, B)] : change < 0 ? [arrow(62, cy, 26, cy, B), arrow(158, cy, 194, cy, B)] : [arrow(26, cy - 18, 60, cy - 18, B, 5), arrow(60, cy + 18, 26, cy + 18, B, 5), arrow(160, cy - 18, 194, cy - 18, B, 5), arrow(194, cy + 18, 160, cy + 18, B, 5)];
    return tank('#E8F3FF', out.map(([x, y]) => dot(Math.round(x), Math.round(y), 5.5, R)).join('') + box(136, 148, 14, '#fff', EDGE, 9) + box(w, h, 18, '#DCF8E4', G, 5) + box(w * v, h * v, 20, '#74BFFF', B, 4) + a.join(''));
  },

  // body cell with a mitochondrion; g glucose, o oxygen, atp made (left out = not shown)
  cell({ g, o, atp }) {
    const works = o >= 6, sugar = Array.from({ length: g }, (_, i) => { const x = 40 + i * 26; return `<path d="M${x - 10} 62 l5 -9 h10 l5 9 l-5 9 h-10Z" fill="${R}" stroke="#fff" stroke-width="2"/>`; }).join('');
    const air = Array.from({ length: o }, (_, i) => { const x = 34 + (i % 12) * 13.6, y = 88 + Math.floor(i / 12) * 15; return `<circle cx="${x - 2.6}" cy="${y}" r="4.200" fill="${B}"/><circle cx="${x + 2.6}" cy="${y}" r="4.200" fill="${B}"/>`; }).join('');
    return `<path d="M60 24 H160 C200 24 210 50 208 100 V170 C208 218 190 236 150 236 H66 C24 236 12 214 12 170 V84 C12 44 26 24 60 24Z" fill="#E4FAEA" stroke="${INK}" stroke-width="6"/>${sugar}${air}` +
      `<g opacity="${works ? 1 : 0.35}"><rect x="34" y="122" width="152" height="62" rx="31" fill="${works ? '#FFD3D8' : '#E6EBF2'}" stroke="${works ? R : '#98A2B3'}" stroke-width="6"/><path d="M56 170 V140 Q63 130 70 140 V160 Q77 172 84 160 V140 Q91 130 98 140 V160 Q105 172 112 160 V140 Q119 130 126 140 V160 Q133 172 140 160 V140 Q147 130 154 140 V168" fill="none" stroke="${works ? R : '#98A2B3'}" stroke-width="5" stroke-linecap="round"/></g>` +
      (atp === undefined ? '' : `<rect x="54" y="196" width="112" height="30" rx="15" fill="${G}"/>${label(110, 218, atp + ' ГФА', '#06280F', 19)}`);
  },

  // the filter of the glomerulus from the side: big things stay above, small ones pass
  filter({ big }) {
    const wall = [28, 69, 110, 151, 192].map(x => `<rect x="${x - 13}" y="126" width="26" height="16" rx="8" fill="${INK}"/>`).join('');
    const up = big ? `<ellipse cx="62" cy="76" rx="27" ry="19" fill="${R}" stroke="#C40F27" stroke-width="5"/><ellipse cx="62" cy="76" rx="11" ry="6" fill="#C40F27" opacity=".45"/><path d="M118 92 q-16 -30 12 -34 q8 -22 30 -6 q28 2 20 26 q6 24 -20 20 q-26 16 -42 -6Z" fill="${G}" stroke="${EDGE}" stroke-width="5"/>`
      : [[40, 70, B], [70, 92, R], [100, 62, B], [126, 94, G], [158, 72, B], [184, 94, R]].map(([x, y, c]) => dot(x, y, 9, c)).join('');
    return `<rect x="12" y="24" width="196" height="106" rx="24" fill="#FFE9EB"/><rect x="12" y="138" width="196" height="98" rx="24" fill="#E8F3FF"/>${wall}${up}<path d="M12 130 V48 Q12 24 36 24 H184 Q208 24 208 48 V212 Q208 236 184 236 H36 Q12 236 12 212Z" fill="none" stroke="${INK}" stroke-width="6"/>`;
  },

  // one nephron with a blood vessel (red); back: % of the water taken back into the blood (90 to 100), more arrows = more water
  nephron({ back }) {
    const w = Math.max(3, Math.min(20, (100 - back) * 2.2)), up = Math.max(1, Math.round((back - 88) / 3));
    const tube = 'M66 84 C72 112 100 92 92 74 C88 56 112 52 116 72 V172 Q116 196 130 196 Q144 196 144 172 V96 C144 70 170 72 170 96 C170 112 188 108 188 96';
    return `<rect x="12" y="24" width="196" height="212" rx="24" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="${tube}" fill="none" stroke="${B}" stroke-width="19" stroke-linecap="round"/><path d="${tube}" fill="none" stroke="#A8D8FF" stroke-width="9" stroke-linecap="round"/>` +
      `<path d="M188 60 V206" stroke="${B}" stroke-width="24" stroke-linecap="round"/><path d="M188 60 V206" stroke="#A8D8FF" stroke-width="14" stroke-linecap="round"/>` +
      `<circle cx="54" cy="66" r="30" fill="#A8D8FF" stroke="${B}" stroke-width="6"/><path d="M40 60 q10 -16 18 0 t12 6 q-4 16 -16 8 t-18 -2 q-4 -10 4 -12" fill="none" stroke="${R}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 44 L38 58 M20 90 L38 74" stroke="${R}" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M58 122 V214" stroke="${R}" stroke-width="15" stroke-linecap="round"/>` + Array.from({ length: up }, (_, i) => arrow(100, 124 + i * 26, 76, 124 + i * 26, EDGE, 5)).join('') +
      `<path d="M188 210 v14" stroke="#F2B200" stroke-width="${w.toFixed(1)}" stroke-linecap="round"/>`;
  },
};
