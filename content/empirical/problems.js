// Empirical formula. Answers are formulas, so wrong answers are the formulas a student gets by each mistake.
import { concept } from '../concept.js';
import { formula, AR } from '../substances.js';
import { fmt } from '../../js/core/num.js';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const MOLECULAR = [['C', 2, 'H', 4], ['C', 2, 'H', 6], ['C', 3, 'H', 6], ['C', 4, 'H', 10], ['N', 2, 'O', 4], ['P', 4, 'O', 10], ['Al', 2, 'Cl', 6], ['C', 4, 'H', 8]];
const OXIDES = [['Fe', 2, 3], ['Al', 2, 3], ['P', 2, 5], ['Cr', 2, 3], ['Fe', 3, 4], ['Mn', 2, 3]];
const SMALL = [[['C', 1, 'H', 2], [2, 3, 4, 5, 6]], [['C', 1, 'H', 3], [2]], [['C', 2, 'H', 5], [2]], [['C', 1, 'H', 1], [2, 6]], [['N', 1, 'O', 2], [2]], [['P', 2, 'O', 5], [2]]];

export default {
  reduce: {
    level: 1, mistakes: ['unreduced', 'onlyone', 'noindex'],
    make(r) {
      const [a, x, b, y] = r.pick(MOLECULAR), g = [x, y].reduce(gcd);
      return {
        ask: `Молекулын томьёо _(molecular formula)_ нь ${formula(a, x, b, y)}. Эмпирик томьёог ол.`,
        answer: formula(a, x / g, b, y / g),
        wrong: { unreduced: formula(a, x, b, y), onlyone: formula(a, x / g, b, y), noindex: a + b },
        steps: [
          { mn: 'Атомын харьцаа', en: 'atom ratio', text: `${a} : ${b} = ${x} : ${y}` },
          { mn: 'Хамгийн бага бүхэл тоо', en: 'simplest whole numbers', text: `${x} : ${y} = ${x / g} : ${y / g}, хоёуланг ${g}-т хуваана` },
          { mn: 'Эмпирик томьёо', en: 'empirical formula', text: `**${formula(a, x / g, b, y / g)}**` }],
      };
    },
  },

  masses: {
    level: 2, mistakes: ['massratio', 'swapped', 'rounded'],
    make(r) {
      const [a, x, y] = r.pick(OXIDES), k = r.pick([0.05, 0.1, 0.2]), na = x * k, no = y * k, ma = na * AR[a], mo = no * 16, small = Math.min(ma, mo);
      return {
        ask: `Исэлд ${fmt(ma)} г ${a}, ${fmt(mo)} г O агуулагдана. Эмпирик томьёог ол.`,
        given: `Aᵣ: ${a} = ${AR[a]}, O = 16 _(relative atomic mass)_`,
        answer: formula(a, x, 'O', y),
        wrong: { massratio: formula(a, Math.round(ma / small), 'O', Math.round(mo / small)), swapped: formula(a, y, 'O', x), rounded: formula(a, 1, 'O', Math.round(y / x)) },
        steps: [
          { mn: 'Моль', en: 'mole', text: `n(${a}) = {${fmt(ma)}|${AR[a]}} = [r:${fmt(na)}],  n(O) = {${fmt(mo)}|16} = [b:${fmt(no)}]` },
          { mn: 'Молийн харьцаа', en: 'mole ratio', text: `[r:${fmt(na)}] : [b:${fmt(no)}] = 1 : ${fmt(y / x)} = ${x} : ${y}` },
          { mn: 'Эмпирик томьёо', en: 'empirical formula', text: `**${formula(a, x, 'O', y)}**` }],
      };
    },
  },

  molecular: {
    level: 3, mistakes: ['stopped', 'onlyone', 'added'],
    make(r) {
      const [[a, x, b, y], ks] = r.pick(SMALL), k = r.pick(ks), m = x * AR[a] + y * AR[b], e = formula(a, x, b, y);
      return {
        ask: `Эмпирик томьёо ${e}, молийн масс ${m * k} г/моль. Молекулын томьёог ол.`,
        given: `Aᵣ: ${a} = ${AR[a]}, ${b} = ${AR[b]}`,
        answer: formula(a, x * k, b, y * k),
        wrong: { stopped: e, onlyone: formula(a, x * k, b, y), added: formula(a, x + k, b, y + k) },
        steps: [
          { mn: 'Эмпирик томьёоны масс', en: 'empirical formula mass', text: `M(${e}) = ${m} г/моль` },
          { mn: 'Хам үржигдэхүүн', en: 'multiplier', text: `k = {${m * k}|${m}} = ${k}` },
          { mn: 'Молекулын томьёо', en: 'molecular formula', text: `Индекс бүр · ${k}: **${formula(a, x * k, b, y * k)}**` }],
      };
    },
  },
};
