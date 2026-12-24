// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'ksp' },
  { mn: 'Уусах чанарын үржвэр', en: 'solubility product', big: 'Ksp = [Ag⁺] · [Cl⁻]', show: { kind: 'split', whole: 8, ions: 1 }, say: ['Ханасан уусмал дахь ионуудын концентрацын үржвэр.', 'AgCl: Ksp = 1.8 · 10⁻¹⁰.  s = √Ksp = 1.3 · 10⁻⁵ моль/дм³', 'PbCl₂: Ksp = [Pb²⁺] · [Cl⁻]² = 4s³'] },
  { mn: 'Тунадас буух уу?', en: 'will it precipitate', show: { kind: 'tube', color: '#E8F3FF' }, to: { kind: 'tube', color: '#E8F3FF', solid: '#fff' }, say: ['Q: одоо байгаа ионуудын үржвэр.', 'Q < Ksp: тунадас буухгүй.', 'Q > Ksp: тунадас бууна.'] },
  { sum: ['Ksp зөвхөн температураас хамаарна.', 'Ижил ион нэмэхэд уусах чанар буурна.', 'Q-г Ksp-тэй харьцуулж тунадсыг урьдчилан хэлнэ.'] },
];
