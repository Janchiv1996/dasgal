// Limiting reagent. A reaction: a A + b B -> c C with molar masses
import { fmt } from '../../js/core/num.js';

const REACTIONS = [
  { A: 'H₂', B: 'O₂', C: 'H₂O', a: 2, b: 1, c: 2, MA: 2, MB: 32, MC: 18 },
  { A: 'N₂', B: 'H₂', C: 'NH₃', a: 1, b: 3, c: 2, MA: 28, MB: 2, MC: 17 },
  { A: 'Mg', B: 'O₂', C: 'MgO', a: 2, b: 1, c: 2, MA: 24, MB: 32, MC: 40 },
  { A: 'Al', B: 'O₂', C: 'Al₂O₃', a: 4, b: 3, c: 2, MA: 27, MB: 32, MC: 102 },
  { A: 'Al', B: 'Cl₂', C: 'AlCl₃', a: 2, b: 3, c: 2, MA: 27, MB: 71, MC: 133.5 },
];
const num = k => (k === 1 ? '' : k);
const line = x => `${num(x.a)}${x.A} + ${num(x.b)}${x.B} → ${num(x.c)}${x.C}`;

// k sets really react; one reagent has some left
function amounts(r, x, sets) {
  const k = r.pick(sets), extra = r.pick([0.5, 1, 2, 3]) * (sets[0] < 1 ? 0.1 : 1), aShort = r.next() < 0.5;
  const nA = x.a * k + (aShort ? 0 : extra), nB = x.b * k + (aShort ? extra : 0);
  return { k, nA, nB, extra, short: aShort ? x.A : x.B, over: aShort ? x.B : x.A, overN: aShort ? nB : nA, overC: aShort ? x.b : x.a, shortN: aShort ? nA : nB, shortC: aShort ? x.a : x.b };
}
const find = (x, q) => ({ mn: 'Хязгаарлагч урвалж', en: 'limiting reagent', text: `${x.A}: {${fmt(q.nA)}|${x.a}} = ${fmt(q.nA / x.a)},  ${x.B}: {${fmt(q.nB)}|${x.b}} = ${fmt(q.nB / x.b)}. Бага нь [r:${q.short}]` });

export default {
  product: {
    level: 1, mistakes: ['excess', 'sum', 'nocoef'],
    make(r) {
      const x = r.pick(REACTIONS), q = amounts(r, x, [1, 2, 3, 4]);
      return {
        ask: `${line(x)} урвалд ${fmt(q.nA)} моль ${x.A}, ${fmt(q.nB)} моль ${x.B} авав. Хэдэн моль ${x.C} үүсэх вэ?`,
        unit: 'моль', answer: q.k * x.c,
        wrong: { excess: (q.overN / q.overC) * x.c, sum: q.nA + q.nB, nocoef: q.shortN * x.c },
        steps: [find(x, q), { mn: 'Бүтээгдэхүүн', en: 'product', text: `n(${x.C}) = ${fmt(q.k)} · ${x.c} = **${fmt(q.k * x.c)} моль**` }],
      };
    },
  },

  left: {
    level: 2, mistakes: ['used', 'start', 'diff'],
    make(r) {
      const x = r.pick(REACTIONS);
      let q; do q = amounts(r, x, [1, 2, 3, 4]); while (q.nA === q.nB);
      return {
        ask: `${line(x)} урвалд ${fmt(q.nA)} моль ${x.A}, ${fmt(q.nB)} моль ${x.B} авав. Хэдэн моль ${q.over} илүүдэж үлдэх вэ?`,
        unit: 'моль', answer: q.extra,
        wrong: { used: q.k * q.overC, start: q.overN, diff: Math.abs(q.nA - q.nB) },
        steps: [find(x, q),
          { mn: 'Зарцуулагдсан', en: 'used', text: `n(${q.over}) = ${fmt(q.k)} · ${q.overC} = [b:${fmt(q.k * q.overC)} моль]` },
          { mn: 'Үлдэгдэл', en: 'left over', text: `${fmt(q.overN)} − [b:${fmt(q.k * q.overC)}] = **${fmt(q.extra)} моль**` }],
      };
    },
  },

  mass: {
    level: 3, mistakes: ['excess', 'nomass', 'nocoef'],
    make(r) {
      const x = r.pick(REACTIONS), q = amounts(r, x, [0.1, 0.2, 0.3]), n = q.k * x.c;
      return {
        ask: `${line(x)} урвалд ${fmt(q.nA * x.MA)} г ${x.A}, ${fmt(q.nB * x.MB)} г ${x.B} авав. Хэдэн грамм ${x.C} үүсэх вэ?`,
        given: `M: ${x.A} = ${x.MA}, ${x.B} = ${x.MB}, ${x.C} = ${x.MC} г/моль _(molar mass)_`,
        unit: 'г', answer: n * x.MC,
        wrong: { excess: (q.overN / q.overC) * x.c * x.MC, nomass: n, nocoef: q.shortN * x.c * x.MC },
        steps: [
          { mn: 'Моль', en: 'mole', text: `n(${x.A}) = {${fmt(q.nA * x.MA)}|${x.MA}} = ${fmt(q.nA)},  n(${x.B}) = {${fmt(q.nB * x.MB)}|${x.MB}} = ${fmt(q.nB)}` }, find(x, q),
          { mn: 'Масс', en: 'mass', text: `n(${x.C}) = ${fmt(n)} моль,  m = ${fmt(n)} · ${x.MC} = **${fmt(n * x.MC)} г**` }],
      };
    },
  },
};
