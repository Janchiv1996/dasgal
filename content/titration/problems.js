// Dilution and titration
import { calc, bank, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const PAIR = [['HCl', 1, 'NaOH', 1, 'HCl + NaOH → NaCl + H₂O'], ['H₂SO₄', 1, 'NaOH', 2, 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O'], ['HCl', 2, 'Ca(OH)₂', 1, '2HCl + Ca(OH)₂ → CaCl₂ + 2H₂O'], ['CH₃COOH', 1, 'NaOH', 1, 'CH₃COOH + NaOH → CH₃COONa + H₂O'], ['H₂SO₄', 1, 'KOH', 2, 'H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O']];
export default {
  dilute: calc(1, ['invert', 'added', 'mul'], r => {
    const c1 = r.pick([0.5, 1, 2, 4]), v1 = r.pick([10, 20, 25, 50]), k = r.pick([4, 5, 10]), v2 = v1 * k, c2 = round(c1 / k, 4);
    return { ask: `${fmt(c1)} моль/дм³ уусмалын ${v1} см³-ийг ус нэмж ${v2} см³ болгов. Шинэ концентрацыг ол.`, unit: 'моль/дм³', answer: c2, wrong: { invert: round(c1 * k), added: sig(c1 * v1 / (v1 + v2), 3), mul: round(c1 * v1 / 1000, 5) },
      steps: [s('Моль хэвээр', 'moles stay', 'c₁V₁ = c₂V₂'), s('Тооцоо', 'calculation', `c₂ = {${fmt(c1)} · ${v1}|${v2}} = **${fmt(c2)} моль/дм³**`)] };
  }),
  titrate: calc(2, ['invert', 'cm3', 'molonly'], r => {
    const p = r.pick(PAIR.filter(x => x[1] === x[3])), ca = r.pick([0.05, 0.08, 0.1, 0.12]), va = 25, k = r.pick([0.8, 1.2, 1.6, 0.6]), vb = round(va * k, 2), cb = round(ca * k * 1, 4), nb = round(ca * vb / 1000, 7);
    return { ask: `${va} см³ ${p[0]} уусмалыг ${fmt(ca)} моль/дм³ ${p[2]} уусмалаар титрлэхэд ${fmt(vb)} см³ зарцуулагдав. c(${p[0]})-ийг ол.`, given: p[4], unit: 'моль/дм³', answer: cb, wrong: { invert: sig(ca * va / vb, 3), cm3: sig(cb / 1000, 3), molonly: nb },
      steps: [s('Шүлтийн моль', 'moles of base', `n = ${fmt(ca)} · ${fmt(vb / 1000)} = ${fmt(nb)} моль`), s('Харьцаа', 'ratio', `1 : 1, n(${p[0]}) = ${fmt(nb)} моль`), s('Концентрац', 'concentration', `c = {${fmt(nb)}|0.025} = **${fmt(cb)} моль/дм³**`)] };
  }),
  ratio: calc(3, ['nocoef', 'invert', 'molonly'], r => {
    const p = r.pick(PAIR.filter(x => x[1] !== x[3])), cb = r.pick([0.05, 0.1, 0.2]), vb = r.pick([20, 25, 30, 40]), nb = round(cb * vb / 1000, 6), na = round(nb * p[1] / p[3], 7), ca = round(na / 0.025, 5);
    return { ask: `25.0 см³ ${p[0]} уусмалыг ${fmt(cb)} моль/дм³ ${p[2]} уусмалаар титрлэхэд ${vb} см³ зарцуулагдав. c(${p[0]})-ийг ол.`, given: p[4], unit: 'моль/дм³', answer: ca, wrong: { nocoef: round(nb / 0.025, 5), invert: round(nb * p[3] / p[1] / 0.025, 5), molonly: na },
      steps: [s('Суурийн моль', 'moles of base', `n = ${fmt(cb)} · ${fmt(vb / 1000)} = ${fmt(nb)} моль`), s('Харьцаа', 'ratio', `n(${p[0]}) = {${p[1]}|${p[3]}} · ${fmt(nb)} = ${fmt(na)} моль`), s('Концентрац', 'concentration', `c = {${fmt(na)}|0.025} = **${fmt(ca)} моль/дм³**`)] };
  }),
  tools: bank(1, [
    ['25.0 см³ уусмалыг нарийн хэмжиж авах багаж аль нь вэ?', 'Пипетка', { tool: ['Шилэн аяга', 'Бюретка', 'Шувтан колбо'] }, s('Пипетка', 'pipette', 'Тогтмол эзлэхүүн, ±0.05 см³'), s('Бюретка', 'burette', 'Хувьсах эзлэхүүн нэмэхэд')],
    ['Титрлэлтийн төгсгөлийн цэгийг юугаар мэдэх вэ?', 'Индикаторын өнгөөр', { tool: ['Уусмалын массаар', 'Хийн бөмбөлгөөр', 'Бюреткийн өндрөөр'] }, s('Индикатор', 'indicator', 'Орчин өөрчлөгдөхөд өнгөө солино'), s('Цэг', 'end point', '**Нэг дуслаар өнгө солигдоно**')],
    [['Дундаж эзлэхүүнийг ол.', 'Титрлэлт: 25.80, 24.50, 24.60 см³'], '24.55 см³', { mean: ['24.97 см³', '25.15 см³', '24.50 см³'] }, s('Зэрэгцээ үр дүн', 'concordant results', '24.50, 24.60: зөрүү ±0.1'), s('Дундаж', 'mean', '{24.50 + 24.60|2} = **24.55 см³**')],
    ['Титрлэх колбыг нэрмэл усаар зайлав. Үр дүнд нөлөөлөх үү?', 'Нөлөөгүй, моль хэвээр', { water: ['Концентрац их гарна', 'Концентрац бага гарна', 'Урвал явагдахгүй'] }, s('Ус', 'water', 'Хүчлийн молийг өөрчлөхгүй'), s('Зарцуулалт', 'volume used', '**Титрантын эзлэхүүн хэвээр**')],
  ]),
};
