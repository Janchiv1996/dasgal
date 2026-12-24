// Long problems: organic chemistry. All numbers and situations are our own.
import { hard, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const full = { name: 'Гарцыг тооцоогүй', en: 'yield ignored', why: 'Энэ бол онолын хэмжээ. Гарцаар үржүүлнэ.' };
export default {
  alkanes: { mistakes: {}, problems: {
    longfind: hard(['carbononly', 'half', 'waterless'], r => {
      const k = r.pick([2, 3, 4, 5, 6, 7, 8]), n = r.pick([0.1, 0.2, 0.5]), q = (3 * k + 1) / 2, V = round(q * n * 24.8, 3);
      return { ask: `${fmt(n)} моль алкан бүрэн шатахад ${fmt(V)} дм³ O₂ зарцуулагдав. Нэг молекулд хэдэн C атом бий вэ?`, given: 'Vₘ = 24.8 дм³/моль, алканы томьёо CₙH₂ₙ₊₂', unit: 'атом', answer: k, wrong: { carbononly: q, half: 2 * q, waterless: round(q / 1.5, 2) },
        steps: [s('O₂-ын моль', 'moles of oxygen', `n(O₂) = {${fmt(V)}|24.8} = ${fmt(q * n)} моль`), s('1 моль алканд', 'per mole of alkane', `{${fmt(q * n)}|${fmt(n)}} = ${fmt(q)} моль O₂`), s('Тэгшитгэл', 'equation', `CₙH₂ₙ₊₂ + {3n + 1|2} O₂ → nCO₂ + (n + 1)H₂O`), s('n-ийг олох', 'solve for n', `{3n + 1|2} = ${fmt(q)},  3n = ${3 * k}`), s('Хариу', 'answer', `n = **${k} атом**, C${String(k).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])}H${String(2 * k + 2).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])}`)] };
    }),
  } },
  alcohols: { mistakes: { full, novol: { name: 'Эзлэхүүнд хуваагаагүй', en: 'volume ignored', why: 'Энэ бол моль. Концентрац олохын тулд дм³-д хуваана.' } }, problems: {
    longwine: hard(['nocoef', 'full', 'novol'], r => {
      const n = r.pick([0.5, 1, 1.5, 2]), y = r.pick([75, 80, 85, 90]), V = r.pick([0.5, 2, 2.5, 4]), e = round(2 * n * y / 100, 4), a = sig(e / V);
      return { ask: `${fmt(180 * n)} г глюкозыг исгэхэд гарц ${y} % байв. Үүссэн этанол ${fmt(V)} дм³ уусмалд бий. Этанолын концентрацыг ол.`, given: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, M(глюкоз) = 180 г/моль', unit: 'моль/дм³', answer: a, wrong: { nocoef: sig(a / 2), full: sig(2 * n / V), novol: sig(e) },
        steps: [s('Глюкозын моль', 'moles of glucose', `n = {${fmt(180 * n)}|180} = ${fmt(n)} моль`), s('Молийн харьцаа', 'mole ratio', `n(этанол) = 2 · ${fmt(n)} = ${fmt(2 * n)} моль`), s('Гарц', 'yield', `${fmt(2 * n)} · ${fmt(y / 100)} = ${fmt(e)} моль`), s('Концентрац', 'concentration', `c = {${fmt(e)}|${fmt(V)}} = **${fmt(a)} моль/дм³**`)] };
    }),
  } },
  esters: { mistakes: { excess: { name: 'Илүүдэл урвалжаар тооцсон', en: 'used the excess reagent', why: 'Онолын массыг хязгаарлагч урвалжаар, цөөн молиор тооцно.' }, masses: { name: 'Массуудыг шууд хуваасан', en: 'compared the masses', why: 'Хүчил, эфирийн молийн масс өөр. Эхлээд моль руу шилжүүлнэ.' }, upside: { name: 'Хуваарь, хүртвэрийг сольсон', en: 'fraction upside down', why: 'Гарц = туршилтын масс / онолын масс. Гарц 100 %-иас их байхгүй.' } }, problems: {
    longyield: hard(['excess', 'masses', 'upside'], r => {
      const n = r.pick([0.1, 0.2, 0.25, 0.5]), more = r.pick([1.2, 1.5, 2]), acid = r.pick([true, false]), na = round(acid ? n : n * more, 4), nb = round(acid ? n * more : n, 4), y = r.pick([55, 60, 65, 70, 75]), th = round(n * 88, 3), m = round(th * y / 100, 2), a = sig(m / th * 100), L = acid ? 'CH₃COOH' : 'C₂H₅OH';
      return { ask: `${fmt(round(na * 60, 3))} г CH₃COOH, ${fmt(round(nb * 46, 3))} г C₂H₅OH-ыг H₂SO₄-тэй халаахад ${fmt(m)} г эфир гарав. Гарцыг ол.`, given: 'CH₃COOH + C₂H₅OH ⇄ CH₃COOC₂H₅ + H₂O. M: 60, 46, 88 г/моль', unit: '%', answer: a, wrong: { excess: sig(a / more), masses: sig(m / (n * (acid ? 60 : 46)) * 100), upside: sig(th / m * 100) },
        steps: [s('Моль', 'moles', `n(хүчил) = {${fmt(round(na * 60, 3))}|60} = ${fmt(na)}, n(спирт) = {${fmt(round(nb * 46, 3))}|46} = ${fmt(nb)} моль`), s('Хязгаарлагч урвалж', 'limiting reagent', `Харьцаа 1 : 1. Цөөн нь ${L}, ${fmt(n)} моль`), s('Онолын масс', 'theoretical mass', `${fmt(n)} · 88 = ${fmt(th)} г`), s('Гарц', 'yield', `{${fmt(m)}|${fmt(th)}} · 100 % = **${fmt(a)} %**`)] };
    }),
  } },
};
