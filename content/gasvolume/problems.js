// Molar gas volume 24.8 dm3/mol at 298 K, 100 kPa
import { calc, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const V = 24.8, given = 'Vₘ = 24.8 дм³/моль (298 K, 100 кПа)', GAS = [['O₂', 32], ['CO₂', 44], ['N₂', 28], ['NH₃', 17], ['H₂', 2], ['CH₄', 16]];
const EQ = [['Zn + 2HCl → ZnCl₂ + H₂', 'Zn', 65, 1, 'H₂', 1], ['CaCO₃ → CaO + CO₂', 'CaCO₃', 100, 1, 'CO₂', 1], ['2KClO₃ → 2KCl + 3O₂', 'KClO₃', 122.5, 2, 'O₂', 3], ['2Al + 6HCl → 2AlCl₃ + 3H₂', 'Al', 27, 2, 'H₂', 3], ['2Na + 2H₂O → 2NaOH + H₂', 'Na', 23, 2, 'H₂', 1]];
export default {
  volume: calc(1, ['div', 'old', 'nomol'], r => {
    const [g, M] = r.pick(GAS), n = r.pick([0.1, 0.25, 0.5, 2, 3, 5]), a = round(n * V, 3);
    return { ask: `${fmt(n)} моль ${g} хий ямар эзлэхүүнтэй вэ?`, given, unit: 'дм³', answer: a, wrong: { div: sig(n / V, 3), old: round(n * M, 3), nomol: V }, steps: [s('Томьёо', 'formula', 'V = n · Vₘ'), s('Тооцоо', 'calculation', `V = ${fmt(n)} · 24.8 = **${fmt(a)} дм³**`)] };
  }),
  mole: calc(1, ['mul', 'cm3', 'invert'], r => {
    const [g] = r.pick(GAS), n = r.pick([0.01, 0.02, 0.05, 0.1, 0.2]), v = round(n * V * 1000);
    return { ask: `${v} см³ ${g} хийд хэдэн моль байх вэ?`, given, unit: 'моль', answer: n, wrong: { mul: round(v / 1000 * V, 3), cm3: round(v / V), invert: round(V / (v / 1000), 2) },
      steps: [s('Нэгж', 'unit', `${v} см³ = ${fmt(v / 1000)} дм³`), s('Тооцоо', 'calculation', `n = {${fmt(v / 1000)}|24.8} = **${fmt(n)} моль**`)] };
  }),
  massgas: calc(2, ['nomol', 'nomass', 'div'], r => {
    const [g, M] = r.pick(GAS), n = r.pick([0.1, 0.25, 0.5, 1.5, 2]), v = round(n * V, 2), a = round(n * M, 3);
    return { ask: `${fmt(v)} дм³ ${g} хийн массыг ол.`, given: `${given}, M(${g}) = ${M} г/моль`, unit: 'г', answer: a, wrong: { nomol: round(v * M, 2), nomass: n, div: sig(n / M, 3) },
      steps: [s('Моль', 'moles', `n = {${fmt(v)}|24.8} = ${fmt(n)} моль`), s('Масс', 'mass', `m = ${fmt(n)} · ${M} = **${fmt(a)} г**`)] };
  }),
  reaction: calc(3, ['nocoef', 'nomol', 'invert'], r => {
    const [e, x, M, a, g, b] = r.pick(EQ.filter(q => q[3] !== q[5])), n = r.pick([0.1, 0.2, 0.4]), m = round(n * M, 3), k = round(n * b / a, 4), v = round(k * V, 3);
    return { ask: `${e}. ${fmt(m)} г ${x} урвалд ороход хэдэн дм³ ${g} ялгарах вэ?`, given: `${given}, M(${x}) = ${fmt(M)} г/моль`, unit: 'дм³', answer: v, wrong: { nocoef: round(n * V, 3), nomol: k, invert: round(n * a / b * V, 3) },
      steps: [s('Моль', 'moles', `n(${x}) = {${fmt(m)}|${fmt(M)}} = ${fmt(n)} моль`), s('Харьцаа', 'ratio', `n(${g}) = {${b}|${a}} · ${fmt(n)} = ${fmt(k)} моль`), s('Эзлэхүүн', 'volume', `V = ${fmt(k)} · 24.8 = **${fmt(v)} дм³**`)] };
  }),
};
