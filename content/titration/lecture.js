// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'titration' },
  { mn: 'Титрлэлтийн тооцоо', en: 'titration calculation', big: 'NaOH + HCl → NaCl + H₂O', show: { kind: 'burette', v: 8, color: '#EAF4FF' }, to: { kind: 'burette', v: 44, color: '#FFD3E4' }, say: ['25.0 см³ HCl-д 20.0 см³ 0.10 моль/дм³ NaOH зарцуулав.', 'n(NaOH) = 0.10 · 0.0200 = 0.0020 моль', '1 : 1 тул n(HCl) = 0.0020 моль', 'c(HCl) = {0.0020|0.0250} = **0.080 моль/дм³**'] },
  { mn: 'Шингэлэлт', en: 'dilution', big: 'c₁V₁ = c₂V₂', show: { kind: 'beaker', n: 12, v: 40 }, to: { kind: 'beaker', n: 12, v: 80 }, say: ['Ус нэмэхэд ууссан бодисын моль хэвээр.', 'Эзлэхүүн 2 дахин ихсэхэд концентрац 2 дахин буурна.'] },
  { sum: ['n = c · V, эзлэхүүн дм³-ээр.', 'Молийн харьцааг тэгшитгэлээс авна.', 'Төгсгөлийн цэгийг индикаторын өнгөөр мэднэ.'] },
];
