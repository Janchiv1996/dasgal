// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'ph' },
  { mn: 'pH гэж юу вэ?', en: 'definition of pH', big: 'pH = −log[H⁺]', show: { kind: 'scale', ph: 3 }, to: { kind: 'scale', ph: 2 }, say: ['[H⁺] = 0.01 = 10⁻² моль/дм³ бол pH = 2.', 'Буцааж: [H⁺] = 10⁻ᵖᴴ.', 'H₂SO₄ 2 H⁺ өгөх тул [H⁺] нь концентрацаас 2 дахин их.'] },
  { mn: 'Шүлтийн уусмал', en: 'alkaline solution', big: '[H⁺] · [OH⁻] = 10⁻¹⁴', show: { kind: 'scale', ph: 7 }, to: { kind: 'scale', ph: 12 }, say: ['298 K-д pH + pOH = 14.', '0.01 моль/дм³ NaOH: pOH = 2, pH = **12**.'] },
  { sum: ['pH нэгээр буурахад [H⁺] 10 дахин ихэснэ.', 'Шүлтэд эхлээд pOH, дараа нь 14-өөс хасна.', 'Саармаг: pH 7 (298 K).'] },
];
