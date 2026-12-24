// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'conc' },
  { mn: 'Молийн концентрац', en: 'molar concentration', big: 'c = {n|V}', show: { kind: 'beaker', n: 10, v: 100 }, to: { kind: 'beaker', n: 10, v: 50 }, say: ['c: моль/дм³,  n: моль,  V: дм³', '1 дм³ = 1000 см³. 500 см³ = 0.500 дм³'] },
  { mn: 'Жишээ: 4.0 г NaOH, 500 см³', en: 'example', show: { kind: 'beaker', n: 10, v: 50 }, say: ['n = {4.0|40} = 0.10 моль', 'V = 0.500 дм³', 'c = {0.10|0.500} = **0.20 моль/дм³**'] },
  { sum: ['c = {n|V}, эзлэхүүн дм³-ээр.', 'Масс өгсөн бол эхлээд моль олно.', 'Ус нэмэхэд моль хэвээр, концентрац буурна.'] },
];
