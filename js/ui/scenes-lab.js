// Drawings of apparatus and mixtures. Same rules as scenes.js.
import { dot, text, frame } from './scenes-atom.js';
import { scatter } from './scatter.js';
const R = '#FF2D3F', B = '#1E7BFF', G = '#2ED158', INK = '#101828', GREY = '#98A2B3';
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const PH = ['#E5122A', '#F0322E', '#F75A2B', '#FF8A1F', '#FFB31A', '#FFD52E', '#D9E021', '#2ED158', '#1DB87A', '#14A3A0', '#1E8FE0', '#1E6BE0', '#3A4FD0', '#5538BE', '#6A25A8'];
const glass = `<path d="M18 14 L30 26 V236 H190 V26 L202 14" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;

export const LAB = {
  // element, compound, mixture: three boxes one under the other
  kinds: () => { const box = y => `<rect x="14" y="${y}" width="192" height="54" rx="14" fill="#fff" stroke="${INK}" stroke-width="4"/>`, mol = (x, y) => dot(x + 11, y, 9, R, 2) + dot(x - 4, y, 12, B, 2);
    return box(8) + times(6, i => dot(36 + i * 30, 35, 11, B)) + text(110, 80, 'элемент', 15) + box(90) + times(4, i => mol(38 + i * 46, 117)) + text(110, 162, 'нэгдэл', 15) + box(172) + dot(36, 199, 11, '#2ED158') + mol(72, 199) + dot(108, 199, 11, '#2ED158') + mol(144, 199) + dot(182, 199, 11, '#2ED158') + text(110, 244, 'холимог', 15); },
  // solid, liquid or gas in a box
  particles({ state }) {
    const P = state === 'solid' ? times(24, i => dot(47 + (i % 6) * 25, 144 + Math.floor(i / 6) * 25, 12, B)) : state === 'liquid' ? scatter(24, [30, 126, 160, 94], 11.5, { gap: 1 }).map(([x, y]) => dot(x, y, 11.5, B)).join('') : times(10, i => { const [x, y] = scatter(10, [38, 50, 144, 160], 17)[i]; return `<path d="M${x} ${y} l${14 - (i % 3) * 14} ${i % 2 ? 17 : -17}" stroke="#A8D8FF" stroke-width="5" stroke-linecap="round"/>` + dot(x, y, 11, B); });
    return frame(state === 'gas' ? '#fff' : '#F6FAFF') + P;
  },
  // heating curve: x 0-100 along solid, melting, liquid, boiling, gas
  heating({ x }) {
    const P = [[0, 200], [20, 160], [42, 160], [62, 90], [88, 90], [100, 56]], X = v => 34 + v * 1.66;
    let y = 0; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, b] = [P[i - 1], P[i]]; y = a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); break; }
    return `<path d="M28 30 V222 H208" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${P.map(([a, b]) => `${X(a)} ${b}`).join(' L')}" fill="none" stroke="#C5CFDB" stroke-width="7" stroke-linejoin="round"/><path d="M34 160 H${X(42)} M34 90 H${X(88)}" stroke="#A8D8FF" stroke-width="3" stroke-dasharray="3 8"/>` + dot(X(x), y, 13, R, 4) + text(112, 246, 'дулаан', 15) + text(44, 24, '°C', 16);
  },
  // sand and salt water before and after a filter
  sieve({ on }) {
    const sand = (n, y) => times(n, i => dot(66 + (i * 17) % 88, y + (i % 3) * 9, 6.5, '#C98B4A', 1)), salt = (n, x, y, w, h) => times(n, i => dot(x + (i * 41) % w, y + (i * 23) % h, 4.5, R, 1));
    return on ? `<path d="M46 40 L104 118 V150 H116 V118 L174 40Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M62 52 L110 112 L158 52Z" fill="#E8F3FF" stroke="#C5CFDB" stroke-width="4"/>${times(9, i => dot(84 + (i % 5) * 13, 66 + Math.floor(i / 5) * 13, 6.5, '#C98B4A', 1))}<path d="M58 170 V236 H162 V170" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><rect x="62" y="190" width="96" height="43" fill="#A8D8FF"/>${salt(8, 72, 198, 78, 28)}` : `<rect x="30" y="96" width="160" height="140" fill="#A8D8FF"/>${salt(12, 44, 110, 132, 84)}${sand(18, 206)}${glass}`;
  },
  // two pans: l and r are atom counts, the lower side has more
  balance({ l, r }) {
    const t = Math.max(-1, Math.min(1, (r - l) / 4)) * 26, pan = (x, y, n, c) => `<path d="M${x} ${y - 58} L${x - 40} ${y} M${x} ${y - 58} L${x + 40} ${y}" stroke="${INK}" stroke-width="3"/><path d="M${x - 46} ${y} Q${x} ${y + 34} ${x + 46} ${y}Z" fill="#CFE4FF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` + times(Math.min(n, 15), i => dot(x - 30 + (i % 5) * 15, y - 9 - Math.floor(i / 5) * 15, 7, c, 1.5));
    return `<path d="M110 74 V222 M70 226 H150" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M56 ${74 - t} L164 ${74 + t}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` + pan(56, 136 - t, l, R) + pan(164, 136 + t, r, B) + dot(110, 74, 10, l === r ? G : GREY, 3);
  },
  // gas under a piston: v 20-100 volume, n particles, hot 0-1
  piston({ v, n, hot = 0 }) {
    const h = 1.72 * v, top = 232 - h;
    return `<rect x="30" y="${top}" width="160" height="${h}" fill="${hot > 0.5 ? '#FFE3E6' : '#E8F3FF'}"/>` + scatter(n, [44, top + 12, 132, Math.max(2, h - 25)], 8, { gap: 1 }).map(([x, y], i) => { return (hot ? `<path d="M${x} ${y} l${(i % 2 ? 1 : -1) * 15 * hot} ${(i % 3 - 1) * 13 * hot}" stroke="#FF9AA5" stroke-width="4" stroke-linecap="round"/>` : '') + dot(x, y, 8, B); }).join('') +
      `<path d="M26 30 V236 H194 V30" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><rect x="32" y="${top - 14}" width="156" height="15" rx="4" fill="${GREY}" stroke="${INK}" stroke-width="4"/><path d="M110 ${top - 14} V12 M84 12 H136" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  },
  // burette over a flask; v: % used, color of the flask
  burette({ v, color }) {
    return `<rect x="97" y="${16 + v * 0.9}" width="26" height="${96 - v * 0.9}" fill="#A8D8FF"/><path d="M95 10 V112 L106 126 V140 H114 V126 L125 112 V10" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M92 122 H128" stroke="${R}" stroke-width="7" stroke-linecap="round"/>` + times(5, i => `<path d="M95 ${24 + i * 18} h9" stroke="${INK}" stroke-width="3"/>`) + dot(110, 154, 5, '#74BFFF', 1) +
      `<path d="M70 214 L62 226 Q58 238 72 238 H148 Q162 238 158 226 L150 214 L138 196 H82Z" fill="${color}"/><path d="M96 164 V178 L62 226 Q58 240 72 240 H148 Q162 240 158 226 L124 178 V164" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  },
  // pH scale with a tube of universal indicator
  scale({ ph }) {
    const k = Math.max(0, Math.min(14, Math.round(ph)));
    return times(15, i => `<rect x="${14 + i * 12.8}" y="44" width="12.900" height="34" fill="${PH[i]}"/>`) + `<rect x="14" y="44" width="192" height="34" rx="6" fill="none" stroke="${INK}" stroke-width="5"/><path d="M${20.4 + ph * 12.8} 84 l-9 15 h18Z" fill="${INK}"/>` + text(20, 36, '0', 15) + text(110, 36, '7', 15) + text(199, 36, '14', 15) +
      `<path d="M86 156 H134 V212 Q134 236 110 236 Q86 236 86 212Z" fill="${PH[k]}"/><path d="M80 114 H140 M86 114 V212 Q86 238 110 238 Q134 238 134 212 V114" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  },
  // test tube: solution color, solid at the bottom, gas bubbles, a metal strip with a coat
  tube({ color, solid, gas, metal, coat }) {
    return `<path d="M72 92 H148 V196 Q148 234 110 234 Q72 234 72 196Z" fill="${color}"/>` + (solid ? `<path d="M74 186 Q92 176 110 186 T146 184 V196 Q146 232 110 232 Q74 232 74 196Z" fill="${solid}" stroke="${GREY}" stroke-width="3"/>` + scatter(9, [82, 104, 56, 66], 4.5, { gap: 5 }).map(([x, y]) => dot(x, y, 4.5, solid === '#fff' ? '#C5CFDB' : solid, 1)).join('') : '') + (metal ? `<rect x="98" y="52" width="24" height="152" rx="4" fill="${metal}" stroke="${INK}" stroke-width="4"/>` + (coat ? `<rect x="96" y="104" width="28" height="102" rx="6" fill="${coat}" stroke="${INK}" stroke-width="4"/>` : '') : '') +
      (gas ? scatter(9, [84, 104, 52, 72], [4, 6, 8, 4, 6, 8, 4, 6, 8], { gap: 4 }).map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${4 + i % 3 * 2}" fill="#fff" stroke="${B}" stroke-width="2.500"/>`).join('') : '') + `<path d="M62 28 H158 M72 28 V196 Q72 236 110 236 Q148 236 148 196 V28" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  },
  // burner flame of a colour
  flame: ({ color }) => `<path d="M110 26 C150 80 166 116 152 152 C144 174 128 182 110 182 C92 182 76 174 68 152 C54 116 70 80 110 26Z" fill="${color}"/><path d="M110 96 C128 122 134 142 126 158 C122 168 116 172 110 172 C104 172 98 168 94 158 C86 142 92 122 110 96Z" fill="#fff" opacity=".6"/><path d="M96 186 H124 V226 H96Z M70 230 H150" fill="${GREY}" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`,
  // electrons jump from a to b
  jump: ({ n, a, b }) => dot(56, 150, 40, R, 4) + dot(164, 150, 40, B, 4) + text(56, 158, a, 22, '#fff') + text(164, 158, b, 20, '#fff') + `<path d="M62 100 Q110 34 156 98 m-16 -4 l16 5 l3 -16" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + times(n, i => dot(110 + (i - (n - 1) / 2) * 25, 62, 11, G, 2) + text(110 + (i - (n - 1) / 2) * 25, 68, '−', 17, '#06280F')),
  // closed reactor with a red and b blue particles
  reactor({ a, b }) {
    const n = a + b, reds = new Set(Array.from({ length: a }, (_, i) => Math.floor(i * n / a)));
    return frame('#F6FAFF') + times(n, i => dot(36 + (i % 5) * 37 + ((i * 7) % 5 - 2) * 2.5, 50 + Math.floor(i / 5) * (170 / Math.max(1, Math.ceil(n / 5) - 0.4)) + ((i * 5) % 7 - 3) * 2, 11, reds.has(i) ? R : B));
  },
  // acid molecules: whole ones (pairs) and split ones (ions)
  split({ whole, ions }) {
    const radii = [...Array(whole).fill(16), ...Array(ions).fill([9, 13]).flat()], P = scatter(radii.length, [48, 78, 124, 138], radii);
    return `<rect x="30" y="58" width="160" height="178" fill="#DDEEFF"/>` + P.map(([x, y], i) => (i < whole ? dot(x + 11, y - 9, 7.5, R) + dot(x - 3, y + 2, 12, B) : (i - whole) % 2 ? dot(x, y, 12, B) : dot(x, y, 8, R))).join('') + glass;
  },
  // galvanic cell: metal a (left, gives electrons) and b, voltmeter v
  cellpair: ({ a, b, v }) => `<path d="M50 96 V44 H88 M132 44 H170 V96" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="110" cy="44" r="25" fill="#fff" stroke="${INK}" stroke-width="5"/>${text(110, 50, v, v.length > 4 ? 13 : 16)}<rect x="17" y="150" width="68" height="80" fill="#E8F3FF"/><rect x="135" y="150" width="68" height="80" fill="#74BFFF"/><rect x="28" y="92" width="32" height="112" rx="3" fill="${GREY}" stroke="${INK}" stroke-width="4"/><rect x="160" y="92" width="32" height="112" rx="3" fill="#C96A3B" stroke="${INK}" stroke-width="4"/><path d="M14 132 V232 H88 V132 M132 132 V232 H206 V132" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M74 186 V120 Q74 108 86 108 H134 Q146 108 146 120 V186" fill="none" stroke="${G}" stroke-width="13" stroke-linecap="round"/>${text(44, 128, a, 17, '#fff')}${text(176, 128, b, 17, '#fff')}${dot(22, 88, 8, B)}<path d="M22 72 v-28 m-7 8 l7 -8 l7 8" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round"/>`,
  // electrolysis: gas `left` at the anode, `right` on the cathode (a metal coat, or bubbles when it is H₂), n = amount
  electro: ({ left, right, n, gas = right === 'H₂' }) => `<path d="M62 100 V40 H92 M128 40 H158 V100" fill="none" stroke="${INK}" stroke-width="5"/><path d="M98 22 V58 M120 30 V50" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>${text(84, 28, '+', 22, '#C40F27')}${text(140, 28, '−', 26, '#1160E0')}<rect x="30" y="130" width="160" height="104" fill="#DDEEFF"/><rect x="52" y="96" width="20" height="112" rx="3" fill="${GREY}" stroke="${INK}" stroke-width="4"/><rect x="${148 - n * 1.5}" y="${142 - n}" width="${20 + n * 3}" height="${66 + n}" rx="6" fill="${right === 'Cu' ? '#C96A3B' : '#D5DCE6'}" stroke="${INK}" stroke-width="3" opacity="${n && !gas ? 1 : 0}"/><rect x="148" y="96" width="20" height="112" rx="3" fill="${GREY}" stroke="${INK}" stroke-width="4"/>${scatter(n, [40, 138, 44, 62], 7, { gap: 2 }).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#fff" stroke="${B}" stroke-width="3"/>`).join('')}${gas ? scatter(n, [136, 138, 44, 62], 7, { gap: 2 }).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#fff" stroke="${B}" stroke-width="3"/>`).join('') : ''}<path d="M22 112 V236 H198 V112" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>${text(48, 228, left, 17)}${text(170, 228, right, 17)}`,
};
