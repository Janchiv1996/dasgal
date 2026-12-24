// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'gaslaws' },
  { mn: 'Хийн төлөвийн хэмжигдэхүүн', en: 'two states of a gas', big: '{p₁V₁|T₁} = {p₂V₂|T₂}', show: { kind: 'piston', v: 50, n: 12 }, to: { kind: 'piston', v: 85, n: 12, hot: 0.8 }, say: ['T тогтмол бол p, V урвуу хамааралтай.', 'p тогтмол бол V, T шууд хамааралтай.', 'T-г кельвинээр авна: T = t + 273.'] },
  { mn: 'Хийн ерөнхий тэгшитгэл', en: 'ideal gas equation', big: 'pV = nRT', say: ['p: Па,  V: м³,  T: K,  R = 8.31 Ж/(моль·K)', '0.50 моль, 300 K, 100 000 Па:', 'V = {0.50 · 8.31 · 300|100 000} = 0.0125 м³ = **12.5 дм³**'] },
  { sum: ['Даралт: молекулууд хананд мөргөх мөргөлт.', 'Температурыг кельвинээр авна.', '1 м³ = 1000 дм³.'] },
];
