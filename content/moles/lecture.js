// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'dozen' },
  { clip: 'samecount' },
  { mn: 'Молийн масс', en: 'molar mass', big: 'n = {m|M}', show: { kind: 'molecules', n: 2 }, to: { kind: 'molecules', n: 4 }, say: ['M: 1 моль бодисын масс, г/моль.', 'M(H₂O) = 2 · 1 + 16 = 18 г/моль', '36 г ус: n = {36|18} = 2 моль'] },
  { clip: 'weigh' },
  { clip: 'inside' },
  { mn: 'Жижиг хэсгийн тоо', en: 'number of particles', big: 'N = n · 6.02 · 10²³', show: { kind: 'molecules', n: 4 }, say: ['2 моль H₂O: 1.204 · 10²⁴ молекул.', 'H атом 2 дахин олон: 4 моль. O атом 2 моль.'] },
  { sum: ['1 моль = 6.02 · 10²³ жижиг хэсэг.', 'n = {m|M}: массыг молийн масст хуваана.', 'Атомын моль = молекулын моль · индекс.'] },
];
