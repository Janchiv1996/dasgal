// pH of strong acids and bases
import { calc, bank, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const lg = x => round(-Math.log10(x), 2), two = x => (Number.isInteger(x) ? x + '.00' : x.toFixed(2));
export default {
  strong: calc(1, ['noconvert', 'poh', 'natural'], r => {
    const a = r.pick(['HCl', 'HNO₃', 'HBr']), c = r.pick([0.1, 0.01, 0.001, 0.02, 0.05, 0.005, 0.2]), p = lg(c);
    return { ask: `${fmt(c)} моль/дм³ ${a} уусмалын pH-ийг ол.`, answer: two(p), wrong: { noconvert: fmt(c), poh: two(round(14 - p, 2)), natural: two(round(-Math.log(c), 2)) }, steps: [s('Диссоциаци', 'dissociation', `${a} бүрэн задарна: [H⁺] = ${fmt(c)}`), s('pH', 'pH', `pH = −lg ${fmt(c)} = **${two(p)}**`)] };
  }),
  conc: calc(2, ['shift', 'minus', 'poh'], r => {
    const p = r.pick([1, 2, 3, 4, 5]), a = 10 ** -p;
    return { ask: `pH = ${p}.0 уусмалын [H⁺]-ийг ол.`, unit: 'моль/дм³', answer: a, wrong: { shift: 10 ** -(p + 1), minus: p, poh: 10 ** -(14 - p) }, steps: [s('Томьёо', 'formula', '[H⁺] = 10⁻ᵖᴴ'), s('Тооцоо', 'calculation', `[H⁺] = **${fmt(a)} моль/дм³**`)] };
  }),
  base: calc(2, ['poh', 'two', 'noconvert'], r => {
    const [b, k] = r.pick([['NaOH', 1], ['KOH', 1], ['Ba(OH)₂', 2], ['Ca(OH)₂', 2]]), c = r.pick([0.01, 0.001, 0.005, 0.02]), oh = round(c * k, 4), po = lg(oh), p = round(14 - po, 2), alt = round(14 - lg(k === 2 ? c : c * 2), 2);
    return { ask: `${fmt(c)} моль/дм³ ${b} уусмалын pH-ийг ол.`, given: '25 °C, pH + pOH = 14', answer: two(p), wrong: { poh: two(po), two: two(alt), noconvert: fmt(oh) }, steps: [s('OH⁻', 'hydroxide', `[OH⁻] = ${k} · ${fmt(c)} = ${fmt(oh)} моль/дм³`), s('pOH', 'pOH', `pOH = −lg ${fmt(oh)} = ${two(po)}`), s('pH', 'pH', `pH = 14 − ${two(po)} = **${two(p)}**`)] };
  }),
  mix: calc(3, ['nosub', 'novolume', 'poh'], r => {
    const va = r.pick([30, 40, 50]), vb = r.pick([10, 20]), c = 0.1, n = (va - vb) * c, v = va + vb, h = sig(n / v, 3), p = lg(n / v);
    return { ask: `${va} см³ 0.10 моль/дм³ HCl, ${vb} см³ 0.10 моль/дм³ NaOH-ийг хольов. pH-ийг ол.`, answer: two(p), wrong: { nosub: two(lg(va * c / v)) === two(p) ? '1.00' : two(lg(va * c / v)), novolume: two(lg(n / va)), poh: two(round(14 - p, 2)) },
      steps: [s('Илүүдэл H⁺', 'excess acid', `${fmt(va * c)} − ${fmt(vb * c)} = ${fmt(n)} ммоль`), s('Концентрац', 'concentration', `{${fmt(n)}|${v}} = ${fmt(h)} моль/дм³`), s('pH', 'pH', `pH = −lg ${fmt(h)} = **${two(p)}**`)] };
  }),
  scale: bank(1, [
    ['pH 3-аас 1 болов. [H⁺] хэд дахин ихэссэн бэ?', '100', { log: ['2', '3', '20'] }, s('Ялгаа', 'difference', '3 − 1 = 2 нэгж'), s('Логарифм', 'logarithm', '10² = **100 дахин**')],
    ['Хүчлийг 10 дахин шингэлэхэд pH хэрхэн өөрчлөгдөх вэ?', '1-ээр ихэснэ', { log: ['10-аар ихэснэ', '1-ээр буурна', 'Өөрчлөгдөхгүй'] }, s('[H⁺]', 'concentration', '10 дахин бага'), s('pH', 'pH', '**1-ээр ихэснэ**')],
    ['25 °C-т [H⁺] · [OH⁻] үржвэр хэд вэ?', '1.0 · 10⁻¹⁴', { kw: ['1.0 · 10⁻⁷', '14', '1.0 · 10¹⁴'] }, s('Цэвэр ус', 'pure water', '10⁻⁷ · 10⁻⁷'), s('Kw', 'water constant', '**1.0 · 10⁻¹⁴ моль²/дм⁶**')],
    ['[H⁺] = 1 · 10⁻⁹ моль/дм³. Орчин ямар вэ?', 'Суурилаг', { log: ['Хүчиллэг', 'Саармаг'], kw: 'Тодорхойлох боломжгүй' }, s('pH', 'pH', '−lg 10⁻⁹ = 9'), s('Орчин', 'medium', '**9 > 7: суурилаг**')],
  ]),
};
