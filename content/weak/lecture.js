// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'weak' },
  { mn: 'Хүчлийн тогтмол Ka', en: 'acid constant', big: 'Ka = {[H⁺] · [A⁻]|[HA]}', show: { kind: 'split', whole: 8, ions: 1 }, say: ['HA ⇄ H⁺ + A⁻. Тэнцвэр зүүн талдаа давамгай.', 'Ka их бол хүчил илүү хүчтэй.', 'pKa = −log Ka. pKa бага бол хүчил илүү хүчтэй.'] },
  { mn: 'Жишээ: 0.10 моль/дм³ цууны хүчил', en: 'example', big: '[H⁺] = √(Ka · c)', show: { kind: 'scale', ph: 1 }, to: { kind: 'scale', ph: 2.9 }, say: ['Ka = 1.8 · 10⁻⁵ моль/дм³', '[H⁺] = √(1.8 · 10⁻⁶) = 1.3 · 10⁻³ моль/дм³', 'pH = **2.9**. Ижил концентрацтай HCl-ийн pH 1.0.'] },
  { sum: ['Сул хүчил хэсэгчлэн диссоциацилагдана.', 'Сул гэдэг нь концентрац бага гэсэн үг биш.', '[H⁺] = √(Ka · c), дараа нь pH.'] },
];
