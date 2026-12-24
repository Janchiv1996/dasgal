// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'buffer' },
  { mn: 'Буферийн найрлага', en: 'what a buffer is made of', big: 'HA ⇄ H⁺ + A⁻', show: { kind: 'cups', list: [[60, '#FF8A94', 'HA'], [60, '#74BFFF', 'A⁻']] }, to: { kind: 'cups', list: [[68, '#FF8A94', 'HA'], [52, '#74BFFF', 'A⁻']] }, say: ['Сул хүчил, түүний давс хоёр их хэмжээгээр байна: CH₃COOH, CH₃COONa.', 'Нэмсэн H⁺-ыг A⁻ авна. Нэмсэн OH⁻-ыг HA саармагжуулна.'] },
  { mn: 'Буферийн pH', en: 'pH of a buffer', big: 'pH = pKa + log{[A⁻]|[HA]}', show: { kind: 'plot', id: 'titration', x: 0.05 }, to: { kind: 'plot', id: 'titration', x: 0.25 }, say: ['[A⁻] = [HA] бол log 1 = 0, pH = pKa.', 'Ацетатын буфер: pKa = 4.74.', 'A⁻ 10 дахин олон бол pH 1-ээр их.'] },
  { sum: ['Буфер pH-ийг бараг тогтмол барина.', 'Сул хүчил ба түүний давсаас бүрдэнэ.', 'Цусны буфер pH-ийг 7.4 орчим барина.'] },
];
