// Weak acids: Ka, conjugate pairs, degree of dissociation
import { calc, bank, s, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const two = x => x.toFixed(2);
export default {
  pairs: bank(1, [
    ['NH₃-ын коньюгат хүчил аль нь вэ?', 'NH₄⁺', { conj: ['NH₂⁻', 'NH₃', 'OH⁻'] }, s('Коньюгат хүчил', 'conjugate acid', 'H⁺ нэмнэ'), s('Хариу', 'answer', '**NH₄⁺**')],
    ['CH₃COOH-ийн коньюгат суурь аль нь вэ?', 'CH₃COO⁻', { conj: ['CH₃COOH₂⁺', 'H₃O⁺', 'CH₃COOH'] }, s('Коньюгат суурь', 'conjugate base', 'H⁺ хасна'), s('Хариу', 'answer', '**CH₃COO⁻**')],
    ['NH₃ + H₂O ⇄ NH₄⁺ + OH⁻. Ус ямар үүрэгтэй вэ?', 'Хүчил', { role: ['Суурь', 'Катализатор', 'Уусгагч л'] }, s('H⁺', 'proton', 'H₂O-оос NH₃ руу шилжсэн'), s('Бренстед-Лоури', 'Brønsted-Lowry', '**H⁺ өгсөн нь хүчил**')],
    ['Бренстед-Лоуригийн онолоор суурь гэж юу вэ?', 'H⁺ авдаг бодис', { role: ['H⁺ өгдөг бодис', 'OH⁻ агуулсан бодис', 'Электрон өгдөг бодис'] }, s('Хүчил', 'acid', 'H⁺ өгнө'), s('Суурь', 'base', '**H⁺ авна**')],
    ['Аль нь сул хүчил вэ?', 'CH₃COOH', { strongw: ['HCl', 'HNO₃', 'H₂SO₄'] }, s('Хүчтэй хүчил', 'strong', 'Бүрэн диссоциацилагдана'), s('Сул хүчил', 'weak', '**Хэсэгчлэн: CH₃COOH ⇄ CH₃COO⁻ + H⁺**')],
  ]),
  phweak: calc(2, ['asstrong', 'noroot', 'halfpka'], r => {
    const [a, K, t] = r.pick([['CH₃COOH', 1.8e-5, '1.8 · 10⁻⁵'], ['HCOOH', 1.8e-4, '1.8 · 10⁻⁴'], ['HCN', 6.2e-10, '6.2 · 10⁻¹⁰'], ['HClO', 3e-8, '3.0 · 10⁻⁸']]), c = r.pick([0.1, 0.2, 0.5, 0.05]), h = Math.sqrt(K * c), p = -Math.log10(h);
    return { ask: `${fmt(c)} моль/дм³ ${a}-ийн pH-ийг ол.`, given: `Ka = ${t} моль/дм³`, answer: two(p), wrong: { asstrong: two(-Math.log10(c)), noroot: two(-Math.log10(K * c)), halfpka: two(-Math.log10(K)) },
      steps: [s('Тэнцвэр', 'equilibrium', 'Ka = {[H⁺]²|c}'), s('[H⁺]', 'hydrogen ion', `√(${t} · ${fmt(c)}) = ${fmt(sig(h, 2))}`), s('pH', 'pH', `pH = **${two(p)}**`)] };
  }),
  ka: calc(3, ['asstrong', 'nosquare', 'upside'], r => {
    const p = r.pick([2, 3, 4]), c = r.pick([0.1, 0.2, 0.5]), h = 10 ** -p, K = sig(h * h / c, 3);
    return { ask: `${fmt(c)} моль/дм³ сул хүчлийн pH = ${p}.00. Ka-г ол.`, unit: 'моль/дм³', answer: K, wrong: { asstrong: h, nosquare: sig(h / c, 3), upside: sig(c / (h * h), 3) }, steps: [s('[H⁺]', 'hydrogen ion', `10⁻${'⁰¹²³⁴'[p]} моль/дм³`), s('Томьёо', 'formula', 'Ka = {[H⁺]²|c}'), s('Тооцоо', 'calculation', `Ka = **${fmt(K)} моль/дм³**`)] };
  }),
  compare: bank(3, [
    ['0.1 моль/дм³ HCl, CH₃COOH. Аль нь NaOH-ийг илүү ихийг саармагжуулах вэ?', 'Ижил', { capacity: ['HCl', 'CH₃COOH', 'Аль нь ч биш'] }, s('Моль', 'moles', 'Ижил'), s('Диссоциаци', 'dissociation', 'NaOH нэмэхэд CH₃COOH үргэлжлүүлэн задарна'), s('Үр дүн', 'result', '**NaOH ижил зарцуулагдана**')],
    ['Ka их байх тусам хүчил ямар вэ?', 'Хүчтэй', { pka: ['Сул', 'pH нь их', 'pKa нь их'] }, s('Ka', 'constant', '{[H⁺][A⁻]|[HA]}'), s('Их Ka', 'large', '**H⁺ олон: хүчтэй**, pKa бага')],
    ['Аль хүчил хамгийн хүчтэй вэ?', 'pKa 3.2', { pka: ['pKa 4.8', 'pKa 7.5', 'pKa 9.2'] }, s('pKa', 'pKa', '−lg Ka'), s('Дүрэм', 'rule', '**pKa бага: хүчтэй**')],
    ['Сул хүчлийг шингэлэхэд диссоциацийн зэрэг хэрхэн өөрчлөгдөх вэ?', 'Ихэснэ', { dilution: ['Буурна', 'Өөрчлөгдөхгүй', 'Тэг болно'] }, s('Ле Шателье', 'Le Chatelier', 'Жижиг хэсэг олон тал руу шилжинэ'), s('Зэрэг', 'degree', '**Ихэснэ**, [H⁺] харин буурна')],
    ['CH₃COONa уусмалын орчин ямар вэ?', 'Суурилаг', { salt: ['Хүчиллэг', 'Саармаг', 'Тодорхойгүй'] }, s('CH₃COO⁻', 'ethanoate', 'Сул хүчлийн коньюгат суурь'), s('Гидролиз', 'hydrolysis', '**CH₃COO⁻ + H₂O ⇄ CH₃COOH + OH⁻**')],
  ]),
};
