// Masses from an equation: mass -> mole -> mole ratio -> mass
import { calc, s, round } from '../concept.js';
import { fmt } from '../../js/core/num.js';
// equation, given substance (M, coefficient), wanted substance (M, coefficient)
const EQ = [
  ['2Mg + O₂ → 2MgO', ['O₂', 32, 1], ['MgO', 40, 2]], ['2H₂ + O₂ → 2H₂O', ['O₂', 32, 1], ['H₂O', 18, 2]], ['CaCO₃ → CaO + CO₂', ['CaCO₃', 100, 1], ['CO₂', 44, 1]], ['CH₄ + 2O₂ → CO₂ + 2H₂O', ['CH₄', 16, 1], ['H₂O', 18, 2]],
  ['Fe₂O₃ + 3CO → 2Fe + 3CO₂', ['Fe₂O₃', 160, 1], ['Fe', 56, 2]], ['4Al + 3O₂ → 2Al₂O₃', ['Al', 27, 4], ['Al₂O₃', 102, 2]], ['N₂ + 3H₂ → 2NH₃', ['N₂', 28, 1], ['NH₃', 17, 2]], ['Zn + 2HCl → ZnCl₂ + H₂', ['HCl', 36.5, 2], ['ZnCl₂', 136, 1]], ['C₃H₈ + 5O₂ → 3CO₂ + 4H₂O', ['C₃H₈', 44, 1], ['CO₂', 44, 3]],
];
const N = [0.2, 0.4, 0.5, 2, 3, 4];
const ratio = (g, w, n, m) => s('Молийн харьцаа', 'mole ratio', `n(${w[0]}) = {${w[2]}|${g[2]}} · ${fmt(n)} = ${fmt(m)} моль`);
export default {
  ratio: calc(1, ['nocoef', 'invert', 'add'], r => {
    const [e, g, w] = r.pick(EQ.filter(x => x[1][2] !== x[2][2])), n = r.pick([0.4, 0.6, 2, 6, 12]), a = round(n * w[2] / g[2], 4);
    return { ask: `${e}. ${fmt(n)} моль ${g[0]} урвалд ороход хэдэн моль ${w[0]} үүсэх вэ?`, unit: 'моль', answer: a, wrong: { nocoef: n, invert: round(n * g[2] / w[2], 4), add: round(n + w[2], 4) },
      steps: [s('Коэффициент', 'coefficients', `${g[0]} : ${w[0]} = ${g[2]} : ${w[2]}`), ratio(g, w, n, a)] };
  }),
  mass: calc(2, ['nocoef', 'nomass', 'massratio'], r => {
    const [e, g, w] = r.pick(EQ), n = r.pick(N), m = round(n * g[1], 3), k = round(n * w[2] / g[2], 4), a = round(n * w[2] / g[2] * w[1], 3);
    return { ask: `${e}. ${fmt(m)} г ${g[0]} урвалд ороход хэдэн грамм ${w[0]} үүсэх вэ?`, given: `M(${g[0]}) = ${fmt(g[1])} г/моль, M(${w[0]}) = ${fmt(w[1])} г/моль`, unit: 'г', answer: a, wrong: { nocoef: g[2] === w[2] ? round(n * w[1] * 2, 3) : round(n * w[1], 3), nomass: k, massratio: round(m * w[2] / g[2], 3) },
      steps: [s('Моль', 'moles', `n(${g[0]}) = {${fmt(m)}|${fmt(g[1])}} = ${fmt(n)} моль`), ratio(g, w, n, k), s('Масс', 'mass', `m = ${fmt(k)} · ${fmt(w[1])} = **${fmt(a)} г**`)] };
  }),
  back: calc(3, ['invert', 'nomass', 'massratio'], r => {
    const [e, g, w] = r.pick(EQ.filter(x => x[1][2] !== x[2][2])), k = r.pick([0.4, 0.8, 2, 4]), m = round(k * w[1], 3), n = round(k * g[2] / w[2], 4), a = round(k * g[2] / w[2] * g[1], 3);
    return { ask: `${e}. ${fmt(m)} г ${w[0]} гаргахад хэдэн грамм ${g[0]} хэрэгтэй вэ?`, given: `M(${g[0]}) = ${fmt(g[1])} г/моль, M(${w[0]}) = ${fmt(w[1])} г/моль`, unit: 'г', answer: a, wrong: { invert: round(k * w[2] / g[2] * g[1], 3), nomass: n, massratio: round(m * g[2] / w[2], 3) },
      steps: [s('Моль', 'moles', `n(${w[0]}) = {${fmt(m)}|${fmt(w[1])}} = ${fmt(k)} моль`), s('Молийн харьцаа', 'mole ratio', `n(${g[0]}) = {${g[2]}|${w[2]}} · ${fmt(k)} = ${fmt(n)} моль`), s('Масс', 'mass', `m = ${fmt(n)} · ${fmt(g[1])} = **${fmt(a)} г**`)] };
  }),
};
