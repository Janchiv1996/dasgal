// Glassware in real proportions: burette, conical flask, beakers. The level is computed from the volume. How parts work: js/ui/show.js
import { C, p, t, l, box, path, arrow, ball } from './show.js';

const PX = 5.4, H = 50 * PX, W = 24;      // 50 cm³ burette: a line for every 1 cm³, 0 on top
function burette(x, y, used) {
  const top = y + used * PX - 4, L = x - W / 2, R = x + W / 2, s = y + H + 32; let marks = '';
  for (let v = 0; v <= 50; v++) marks += l(R, y + v * PX, R - (v % 10 ? v % 5 ? 6 : 10 : 14), y + v * PX, { w: v % 5 ? 1 : 1.8, cap: 'butt' }) + (v % 10 ? '' : t(L - 8, y + v * PX + 6, v, { a: 'end', z: 16, w: 700, f: C.grey }));
  return path(`M${L + 2} ${top}Q${x} ${top + 8} ${R - 2} ${top}V${y + H + 10}L${x + 5} ${y + H + 22}H${x - 5}L${L + 2} ${y + H + 10}Z`, { f: '#CFE4FF', w: 0 }) + path(`M${L} ${y - 22}V${y + H + 10}L${x - 5} ${y + H + 22}M${R} ${y - 22}V${y + H + 10}L${x + 5} ${y + H + 22}`) + marks + box(x - 20, s - 6, 40, 8, { r: 4, f: C.ink, c: C.ink, w: 0 }) + path(`M${x - 4} ${s + 6}L${x - 2} ${s + 26}H${x + 2}L${x + 4} ${s + 6}`, { f: '#CFE4FF', w: 2 });
}
const CM = 17, Rb = 3.1, Rn = 1.1, Hc = 7.5, Hf = 10.5, A = (Rb - Rn) / Hc, level = v => (Rb - Math.cbrt(Rb ** 3 - 3 * A * v / Math.PI)) / A;      // 100 cm³ flask, cm
const flask = (x, y, v, c, k = CM) => { const h = level(v), r = Rb - A * h; return path(`M${x - Rb * k + 3} ${y - 3}L${x - r * k + 2} ${y - h * k}Q${x} ${y - h * k + 5} ${x + r * k - 2} ${y - h * k}L${x + Rb * k - 3} ${y - 3}Z`, { f: c, w: 0 }) + path(`M${x - Rn * k - 5} ${y - Hf * k}H${x - Rn * k}V${y - Hc * k}L${x - Rb * k} ${y - 8}Q${x - Rb * k - 2} ${y} ${x - Rb * k + 8} ${y}H${x + Rb * k - 8}Q${x + Rb * k + 2} ${y} ${x + Rb * k} ${y - 8}L${x + Rn * k} ${y - Hc * k}V${y - Hf * k}H${x + Rn * k + 5}`); };
function lens(cx, cy, r, v) {      // the reading, 0.1 cm³ between the lines
  const k = r * 0.56, a = r * 0.52, m = cy + 4; let marks = '';
  for (let i = -20; i <= 20; i++) { const u = Math.round(v * 10 + i) / 10, y = m + i * k / 10, big = Number.isInteger(u); if (Math.abs(y - cy) < r) marks += l(cx + a, y, cx + a - (big ? 46 : i % 5 ? 20 : 32), y, { w: big ? 3 : 1.6, cap: 'butt' }) + (big ? t(cx - a - 6, y + 7, u, { a: 'end', z: 20 }) : ''); }
  return `<clipPath id="lens"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/><g clip-path="url(#lens)">` + path(`M${cx - a} ${m - 28}Q${cx - a + 8} ${m} ${cx} ${m}Q${cx + a - 8} ${m} ${cx + a} ${m - 28}V${cy + r}H${cx - a}Z`, { f: '#CFE4FF', w: 0 }) + path(`M${cx - a} ${m - 28}Q${cx - a + 8} ${m} ${cx} ${m}Q${cx + a - 8} ${m} ${cx + a} ${m - 28}`, { c: '#5B9BF0', w: 4 }) + l(cx - a, cy - r, cx - a, cy + r, { w: 4 }) + l(cx + a, cy - r, cx + a, cy + r, { w: 4 }) + marks + `</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
}
const beaker = (x, y, w, h, fill, f) => path(`M${x - w / 2} ${y - fill}H${x + w / 2}V${y}H${x - w / 2}Z`, { f, w: 0 }) + path(`M${x - w / 2 - 8} ${y - h - 8}L${x - w / 2} ${y - h}V${y}H${x + w / 2}V${y - h - 6}`, { w: 4 });
const dots = (n, x, y, w, h, a = 'dot', r = 9) => Array.from({ length: n }, (_, i) => ball(x - w / 2 + 16 + ((i * 0.618034) % 1) * (w - 32), y - 14 - ((i + 0.5) / n) * (h - 26), r, a)).join('');      // spread evenly, never on top of each other

export default {
  titr: () => p('bur', burette(150, 44, 23.5) + t(204, 44 + 23.5 * PX / 2, 'NaOH', { a: 'start', z: 24, f: C.blue }) + path(`M168 44h14V${44 + 23.5 * PX}h-14`, { c: C.blue, w: 2.5 })) + p('flask', flask(150, 546, 48.5, '#FFC4DC') + t(262, 500, 'HCl', { a: 'start', z: 24, f: C.red }) + t(262, 528, 'цайвар ягаан', { a: 'start', z: 20, w: 700, f: C.grey }))
    + path('M164 170L560 96M164 172L560 372', { c: C.line, w: 1.5, d: '5 7' }) + p('edge', lens(660, 232, 166, 23.5) + l(752, 236, 890, 236, { c: C.red, d: '8 7' }) + path('M900 236q22 -22 48 0q-26 22 -48 0Z', { c: C.red, f: '#fff' }) + `<circle cx="922" cy="236" r="7" fill="${C.red}"/>` + t(660, 448, 'Шингэний доод ирмэг', { z: 25 }) + t(660, 492, '23.50 см³', { z: 36, f: C.blue })),

  mix: () => p('v', beaker(120, 430, 150, 220, 130, '#DCEBFF') + beaker(340, 430, 150, 220, 190, '#DCEBFF') + beaker(800, 430, 230, 300, 250, '#DCEBFF') + t(120, 474, '0.10 дм³', { z: 24, f: C.blue }) + t(340, 474, '0.15 дм³', { z: 24, f: C.blue }) + t(800, 474, 'нийт 0.25 дм³', { z: 26, f: C.blue })) + p('n', dots(8, 120, 430, 150, 130, 'dot') + dots(12, 340, 430, 150, 190, 'dot') + dots(20, 800, 430, 230, 250, 'dot') + t(230, 82, 'моль + моль', { z: 26 }) + t(800, 82, 'нийт моль', { z: 26 })) + t(230, 350, '+', { z: 54 }) + arrow(480, 330, 610, 330),

  dilute: () => arrow(420, 330, 580, 330, C.blue, 7) + t(500, 298, '+ ус', { z: 32, f: C.blue }) + p('v', beaker(220, 440, 210, 320, 110, '#CFE4FF') + beaker(780, 440, 210, 320, 250, '#E6F2FF') + t(220, 484, '0.10 дм³', { z: 26, f: C.blue }) + t(780, 484, '0.25 дм³', { z: 26, f: C.blue })) + p('n', dots(12, 220, 440, 200, 108, 'dot') + dots(12, 780, 440, 200, 246, 'dot') + t(500, 420, '12 = 12', { z: 34 }) + t(500, 452, 'моль ижил', { z: 22, w: 700 })) + p('c', t(220, 84, 'өтгөн', { z: 30 }) + t(780, 84, 'сулавтар', { z: 30 }) + t(220, 528, '0.50 моль/дм³', { z: 24 }) + t(780, 528, '0.20 моль/дм³', { z: 24 })),

  wet: () => p('water', flask(260, 480, 40, '#CFE4FF', 32) + flask(740, 480, 65, '#CFE4FF', 32) + t(740, 78, 'нойтон колбо', { z: 26, f: C.blue }) + t(260, 78, 'хуурай колбо', { z: 26 })) + p('n', dots(10, 260, 482, 186, 52, 'acid', 7) + dots(10, 740, 482, 176, 90, 'acid', 7) + t(260, 530, '10 хэсэг HCl', { z: 26, f: C.red }) + t(740, 530, '10 хэсэг HCl', { z: 26, f: C.red }) + t(500, 340, '=', { z: 80 })),
};
