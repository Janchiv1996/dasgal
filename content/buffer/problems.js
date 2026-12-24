// Buffer solutions and titration curves
import { calc, bank, s, round } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const two = x => x.toFixed(2), PK = [['CH₃COOH / CH₃COO⁻', 4.74], ['HCOOH / HCOO⁻', 3.74], ['NH₄⁺ / NH₃', 9.25], ['H₂PO₄⁻ / HPO₄²⁻', 7.21]];
export default {
  what: bank(1, [
    ['Буфер уусмал ямар шинжтэй вэ?', 'pH нь бараг өөрчлөгддөггүй', { def: ['pH нь үргэлж 7', 'Цахилгаан дамжуулдаггүй', 'pH нь хурдан өөрчлөгддөг'] }, s('Бага хүчил, шүлт', 'small amounts', 'Нэмэхэд'), s('pH', 'pH', '**Бараг тогтмол**')],
    ['Аль хос буфер уусмал үүсгэх вэ?', 'CH₃COOH ба CH₃COONa', { pair: ['HCl ба NaCl', 'NaOH ба NaCl', 'HNO₃ ба KNO₃'] }, s('Шаардлага', 'needs', 'Сул хүчил, түүний коньюгат суурь'), s('Хос', 'pair', '**CH₃COOH, CH₃COO⁻**')],
    ['Цусны pH-ийг ямар буфер тогтоодог вэ?', 'H₂CO₃ / HCO₃⁻', { pair: ['HCl / Cl⁻', 'H₂SO₄ / HSO₄⁻', 'NaOH / Na⁺'] }, s('Цус', 'blood', 'pH 7.35–7.45'), s('Буфер', 'buffer', '**Нүүрсхүчил, гидрокарбонат**')],
    ['Ацетатын буферт H⁺ нэмэв. Аль нь түүнийг барих вэ?', 'CH₃COO⁻', { catcher: ['CH₃COOH', 'Na⁺', 'H₂O'] }, s('Урвал', 'reaction', 'CH₃COO⁻ + H⁺ → CH₃COOH'), s('pH', 'pH', '**Бараг хэвээр**')],
    ['Ацетатын буферт OH⁻ нэмэв. Аль нь түүнийг барих вэ?', 'CH₃COOH', { catcher: ['CH₃COO⁻', 'Na⁺', 'Cl⁻'] }, s('Урвал', 'reaction', 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O'), s('pH', 'pH', '**Бараг хэвээр**')],
  ]),
  value: calc(2, ['pkaonly', 'swapped', 'natural'], r => {
    const [p, k] = r.pick(PK), q = r.pick([2, 4, 5, 10]), acid = r.pick([0.05, 0.1]), base = round(acid * q, 3), a = k + Math.log10(q);
    return { ask: 'Буфер уусмалын pH-ийг ол.', given: `${p}: хүчил ${fmt(acid)}, суурь ${fmt(base)} моль/дм³, pKa = ${two(k)}`, answer: two(a), wrong: { pkaonly: two(k), swapped: two(k - Math.log10(q)), natural: two(k + Math.log(q)) },
      steps: [s('Томьёо', 'formula', 'pH = pKa + lg {[суурь]|[хүчил]}'), s('Тооцоо', 'calculation', `pH = ${two(k)} + lg ${q} = **${two(a)}**`)] };
  }),
  curve: bank(2, [
    ['Сул хүчлийн хагас титрлэлтийн цэгт pH юутай тэнцүү вэ?', 'pKa-тай', { half: ['7-той', 'Ka-тай', '0-тэй'] }, s('Хагас цэг', 'half-equivalence', '[HA] = [A⁻]'), s('pH', 'pH', 'pH = pKa + lg 1 = **pKa**')],
    ['CH₃COOH-ийг NaOH уусмалаар титрлэв. Эквивалент цэгт pH ямар байх вэ?', '7-оос их', { eq: ['7', '7-оос бага', '0'] }, s('Уусмал', 'solution', 'CH₃COONa'), s('Гидролиз', 'hydrolysis', '**CH₃COO⁻ суурилаг орчин үүсгэнэ**')],
    ['HCl-ийг NaOH уусмалаар титрлэв. Эквивалент цэгт pH хэд вэ?', '7', { eq: ['4.7', '9', '1'] }, s('Уусмал', 'solution', 'NaCl, саармаг давс'), s('pH', 'pH', '**7**')],
    ['CH₃COOH, NaOH титрлэлтэд ямар индикатор тохирох вэ?', 'Фенолфталейн', { indicator: ['Метилоранж', 'Лакмус', 'Индикатор хэрэггүй'] }, s('Эквивалент цэг', 'equivalence', 'pH 9 орчим'), s('Индикатор', 'indicator', '**Фенолфталейн 8.2–10.0**')],
    ['NH₃-ыг HCl уусмалаар титрлэхэд ямар индикатор тохирох вэ?', 'Метилоранж', { indicator: ['Фенолфталейн', 'Лакмус', 'Индикатор хэрэггүй'] }, s('Эквивалент цэг', 'equivalence', 'pH 5 орчим, NH₄Cl'), s('Индикатор', 'indicator', '**Метилоранж 3.1–4.4** ойр')],
  ]),
  make: calc(3, ['pkaonly', 'novol', 'swapped'], r => {
    const va = r.pick([60, 80, 100]), vb = r.pick([20, 40]), n1 = va * 0.1, n2 = vb * 0.1, left = round(n1 - n2, 3), a = 4.74 + Math.log10(n2 / left);
    return { ask: `${va} см³ 0.10 моль/дм³ CH₃COOH-д ${vb} см³ 0.10 моль/дм³ NaOH нэмэв. pH-ийг ол.`, given: 'pKa = 4.74', answer: two(a), wrong: { pkaonly: two(n2 === left ? 7 : 4.74), novol: two(4.74 + Math.log10(n2 / n1)), swapped: two(n2 === left ? 9.26 : 4.74 - Math.log10(n2 / left)) },
      steps: [s('Үүссэн CH₃COO⁻', 'made', `${fmt(n2)} ммоль`), s('Үлдсэн CH₃COOH', 'left', `${fmt(n1)} − ${fmt(n2)} = ${fmt(left)} ммоль`), s('pH', 'pH', `4.74 + lg {${fmt(n2)}|${fmt(left)}} = **${two(a)}**`)] };
  }),
};
