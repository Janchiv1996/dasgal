// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'molesize' },
  { clip: 'gasvolume' },
  { mn: 'Молийн эзлэхүүн', en: 'molar volume', big: 'V = n · 24.8', show: { kind: 'piston', v: 30, n: 6 }, to: { kind: 'piston', v: 60, n: 12 }, say: ['298 K, 100 кПа-д 1 моль хий бүр 24.8 дм³ эзэлнэ.', '0.50 моль CO₂: 0.50 · 24.8 = 12.4 дм³'] },
  { mn: 'Эзлэхүүний харьцаа', en: 'volume ratio', big: 'N₂ + 3H₂ → 2NH₃', show: { kind: 'bars', v: [10, 30, 20], l: ['N₂', 'H₂', 'NH₃'], hot: 2 }, say: ['Ижил нөхцөлд хийн эзлэхүүний харьцаа молийн харьцаатай ижил.', '10 дм³ N₂, 30 дм³ H₂-оос 20 дм³ NH₃ үүснэ.'] },
  { sum: ['1 моль хий: 24.8 дм³ (298 K, 100 кПа).', 'Хийн төрөл хамаагүй, молекулын тоо хамаатай.', 'Коэффициент эзлэхүүний харьцааг бас заана.'] },
];
