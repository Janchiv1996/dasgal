// Calculations as a road: grams -> moles -> moles -> grams. Every stop is a part, the sign above the arrow comes with the next stop.
import { C, p, t, l, box, arrow } from './show.js';
import { ICON, sum } from './show-sum.js';

// stops: [part, icon, name, number, unit], ops: what is done between two stops
export const road = (title, stops, ops) => () => {
  const n = stops.length, w = n > 3 ? 186 : 236, gap = (964 - n * w) / (n - 1);
  return t(500, 58, title, { z: 30 }) + stops.map(([id, icon, name, num, unit], i) => {
    const x = 18 + i * (w + gap), last = i === n - 1, mid = x + w / 2;
    return p(id, (i ? arrow(x - gap + 8, 300, x - 8, 300, C.ink, 4) + t(x - gap / 2, 274, ops[i - 1], { z: n > 3 ? 22 : 28, f: C.heat }) : '') + box(x, 110, w, 370, { f: last ? '#F2FBF4' : '#F7FAFF', c: last ? C.green : C.line })
      + ICON[icon](mid, 278) + t(mid, 330, name, { z: 20, w: 700, f: C.grey }) + t(mid, 394, num, { z: num.length > 6 ? 32 : 44, f: last ? C.green : C.ink }) + t(mid, 438, unit, { z: 25 }), i > 0);
  }).join('');
};
// two reactants, each turned into moles; the smaller one decides
const two = (title, a, b, prod) => () => t(500, 50, title, { z: 30 }) + [a, b].map(([name, m, op, n, small], i) => { const y = 86 + i * 158, mid = y + 82; return box(30, y, 940, 138, { f: i ? '#FFF8F2' : '#F4F9FF' }) + t(60, mid, name, { a: 'start', z: 36 }) + p('m', t(310, mid, m, { z: 34 })) + p('n', arrow(420, mid - 12, 540, mid - 12, C.ink, 4) + t(480, mid - 30, op, { z: 24, f: C.heat }) + t(664, mid, n, { z: 34 }), true) + (small ? p('small', box(784, y + 26, 176, 86, { f: C.rose, c: C.red }) + t(872, y + 64, 'хязгаарлагч', { z: 24, f: C.red }) + t(872, y + 94, 'урвалж', { z: 24, f: C.red }), true) : ''); }).join('')
  + p('prod', box(30, 410, 940, 126, { f: C.mint, c: C.green }) + t(500, 488, prod, { z: 36, f: C.green }), true);
// one bar that is cut into the useful part and the rest
const share = (title, all, good, rest, k, pct) => () => t(500, 66, title, { z: 30 }) + p('all', box(60, 110, 880, 96, { f: '#F4F7FB' }) + t(500, 170, all, { z: 32 })) + p('good', box(60, 236, 880 * k, 120, { f: C.mint, c: C.green }) + (k > 0.3 ? t(60 + 440 * k, 306, good, { z: 30, f: C.green }) : t(60, 392, good, { z: 28, f: C.green, a: 'start' }))) + p('rest', box(60 + 880 * k + 8, 236, 880 * (1 - k) - 8, 120, { f: '#EEF1F5' }) + (k < 0.7 ? t(64 + 880 * (k + (1 - k) / 2), 306, rest, { z: 30, f: C.grey }) : t(940, 392, rest, { z: 28, f: C.grey, a: 'end' }))) + p('pct', box(270, 424, 460, 100, { f: '#F2FBF4', c: C.green }) + t(500, 490, pct, { z: 38, f: C.green }), true);

export default {
  road: road('N₂ + 3H₂ → 2NH₃', [['ma', 'mass', 'H₂-ын масс', '6.0', 'г'], ['na', 'mol', 'H₂-ын моль', '3.0', 'моль'], ['nb', 'mol', 'NH₃-ын моль', '2.0', 'моль'], ['mb', 'mass', 'NH₃-ын масс', '34', 'г']], ['÷ 2', '÷3 ×2', '× 17']),
  n4: road('H₂O', [['m', 'mass', 'масс', '3.6', 'г'], ['n', 'mol', 'моль', '0.20', 'моль'], ['N', 'index', 'молекул', '1.2·10²³', 'ширхэг'], ['at', 'mol', 'H атом', '2.4·10²³', 'ширхэг']], ['÷ 18', '× Nₐ', '× 2']),
  y2: road('2Mg + O₂ → 2MgO', [['m', 'mass', 'Mg-ийн масс', '2.4', 'г'], ['n', 'mol', 'MgO-ийн моль', '0.10', 'моль'], ['th', 'mass', 'онолын масс', '4.0', 'г'], ['re', 'mass', 'туршилтын масс', '2.8', 'г']], ['÷ 24', '× 40', '× 0.70']),
  ore: road('Fe₂O₃ хүдрээс төмөр гаргах', [['ore', 'mass', 'хүдэр', '1000', 'кг'], ['pure', 'mass', 'цэвэр Fe₂O₃', '800', 'кг'], ['fe', 'mass', 'онолын Fe', '560', 'кг'], ['re', 'mass', 'гарсан Fe', '504', 'кг']], ['× 0.80', '112 : 160', '× 0.90']),
  gm: road('CO₂', [['v', 'gas', 'эзлэхүүн', '6.2', 'дм³'], ['n', 'mol', 'моль', '0.25', 'моль'], ['m', 'mass', 'масс', '11', 'г']], ['÷ 24.8', '× 44']),
  groad: road('2Al + 6HCl → 2AlCl₃ + 3H₂', [['m', 'mass', 'Al-ийн масс', '5.4', 'г'], ['n', 'mol', 'Al-ийн моль', '0.20', 'моль'], ['h', 'mol', 'H₂-ын моль', '0.30', 'моль'], ['v', 'gas', 'H₂-ын эзлэхүүн', '7.44', 'дм³']], ['÷ 27', '÷2 ×3', '× 24.8']),
  gback: road('CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O', [['v', 'gas', 'CO₂-ын эзлэхүүн', '4.96', 'дм³'], ['n', 'mol', 'CO₂-ын моль', '0.20', 'моль'], ['c', 'mol', 'CaCO₃-ын моль', '0.20', 'моль'], ['m', 'mass', 'цэвэр CaCO₃', '20', 'г']], ['÷ 24.8', '1 : 1', '× 100']),
  cvm: road('NaOH уусмал', [['c', 'conc', 'концентрац', '0.20', 'моль/дм³'], ['n', 'mol', 'моль', '0.10', 'моль'], ['m', 'mass', 'масс', '4.0', 'г']], ['× 0.50', '× 40']),
  cb: road('CaCO₃ + 2HCl', [['h', 'acid', 'орсон хүчил', '0.038', 'моль HCl'], ['n', 'mol', 'CaCO₃-ын моль', '0.019', 'моль'], ['m', 'mass', 'CaCO₃-ын масс', '1.9', 'г']], ['÷ 2', '× 100']),
  dil5: road('20 см³-ийг 100 см³ болгов', [['two', 'vol', 'шингэлсэн', '0.020', 'моль/дм³'], ['one', 'conc', 'анхны', '0.10', 'моль/дм³']], ['100 : 20 = 5,  × 5']),
  y1: sum('Гарц', [['re', 'mass', 'туршилтын масс', '36', 'г'], ['th', 'mass', 'онолын масс', '50', 'г'], ['pct', 'pct', 'гарц', '72', '%']], ['÷', '=']),
  v1: sum('Хий, 298 K, 100 кПа', [['n', 'mol', 'молийн тоо', '2.0', 'моль'], ['vm', 'gas', 'молийн эзлэхүүн', '24.8', 'дм³/моль'], ['v', 'gas', 'эзлэхүүн', '49.6', 'дм³']], ['×', '=']),
  v2: sum('Хий, 298 K, 100 кПа', [['v', 'gas', 'эзлэхүүн', '12.4', 'дм³'], ['vm', 'gas', 'молийн эзлэхүүн', '24.8', 'дм³/моль'], ['n', 'mol', 'молийн тоо', '0.50', 'моль']], ['÷', '=']),
  d6: sum('Өтгөн HCl, 1 дм³', [['m', 'mass', 'цэвэр хүчил', '434', 'г'], ['M', 'one', 'молийн масс', '36.5', 'г/моль'], ['c', 'conc', 'концентрац', '11.9', 'моль/дм³']], ['÷', '=']),
  limm: two('Fe + S → FeS', ['Fe', '11.2 г', '÷ 56', '0.20 моль'], ['S', '4.8 г', '÷ 32', '0.15 моль', 1], 'FeS: 0.15 моль · 88 = 13.2 г'),
  limc: two('AgNO₃ + NaCl → AgCl + NaNO₃', ['AgNO₃', '0.200 дм³', '× 0.10', '0.020 моль', 1], ['NaCl', '0.300 дм³', '× 0.10', '0.030 моль'], 'AgCl: 0.020 моль · 143.5 = 2.87 г'),
  pure: share('Шохойн чулууны дээж', 'дээж 25 г', 'CaCO₃ 20 г', 'хольц 5 г', 0.8, '20 : 25 = 80 %'),
  econ: share('CH₄ + 2H₂O → CO₂ + 4H₂', 'бүх урвалж 16 + 36 = 52 г', 'H₂ 8 г', 'CO₂ 44 г, хаягдал', 8 / 52, '8 : 52 = 15 %'),
  stages: () => [['s0', 100, 'эхлэл', '#1E7BFF'], ['s1', 60, '1-р шат', '#F2A51B'], ['s2', 45, '2-р шат', '#1F9D3D']].map(([id, v, name, f], i) => { const x = 90 + i * 310; return p(id, (i ? arrow(x - 118, 250, x - 14, 250, C.ink, 4) + t(x - 66, 224, i === 1 ? '× 0.60' : '× 0.75', { z: 28, f: C.heat }) : '') + box(x, 390 - v * 3, 190, v * 3, { r: 10, f, c: C.ink }) + t(x + 95, 372, v, { z: 46, f: '#fff' }) + t(x + 95, 430, name, { z: 26 }), i > 0); }).join('') + l(60, 390, 940, 390) + p('mult', t(500, 508, '0.60 · 0.75 = 0.45, өөрөөр хэлбэл 45 %', { z: 34, f: C.green }), true),
};
