// Molar concentration. Each recipe: level, mistakes it can reveal, make(r) -> numbers and text.
// wrong: { mistake id: the number a student gets by making it }. Ids are explained in mistakes.js
import { SALTS } from '../substances.js';
import { fmt } from '../../js/core/num.js';

const VOLUMES = [100, 200, 250, 400, 500];                // cm3
const V = cm => ({ mn: 'Эзлэхүүн', en: 'volume', text: `V = ${cm} см³ = [b:${fmt(cm / 1000)} дм³]` });

export default {
  prepare: {
    level: 1, mistakes: ['cm3', 'mass', 'mul'],
    make(r) {
      const s = r.pick(SALTS), cm = r.pick(VOLUMES), v = cm / 1000;
      const n = r.pick([0.05, 0.1, 0.2, 0.25, 0.4].filter(x => x / v <= s.sol)) ?? 0.05, m = n * s.M;
      return {
        ask: `${fmt(m)} г ${s.f}-ийг усанд уусгаж ${cm}\u00a0см³ уусмал _(solution)_ бэлтгэв. Молийн концентрацыг ол.`,
        given: `M(${s.f}) = ${s.M} г/моль _(molar mass)_`,
        unit: 'моль/дм³', answer: n / v,
        wrong: { cm3: n / cm, mass: m / v, mul: n * v },
        steps: [V(cm),
          { mn: 'Моль', en: 'mole', text: `n = {${fmt(m)}|${s.M}} = [r:${fmt(n)} моль]` },
          { mn: 'Концентрац', en: 'concentration', text: `c = {[r:${fmt(n)}]|[b:${fmt(v)}]} = **${fmt(n / v)} моль/дм³**` }],
      };
    },
  },

  findmoles: {
    level: 2, mistakes: ['cm3', 'swap', 'shift'],
    make(r) {
      const s = r.pick(SALTS), cm = r.pick(VOLUMES), v = cm / 1000, c = r.pick([0.1, 0.2, 0.4, 0.5, 0.8, 1.5].filter(x => x <= s.sol)), n = c * v;
      return {
        ask: `${fmt(c)} моль/дм³ концентрацтай ${cm}\u00a0см³ ${s.f}-ийн уусмалд хэдэн моль ${s.f} ууссан бэ?`,
        unit: 'моль', answer: n,
        wrong: { cm3: c * cm, swap: c / v, shift: n * 10 },
        steps: [V(cm),
          { mn: 'Томьёо', en: 'formula', text: 'c = {n|V}, эндээс n = c · V' },
          { mn: 'Моль', en: 'mole', text: `n = ${fmt(c)} · [b:${fmt(v)}] = **${fmt(n)} моль**` }],
      };
    },
  },

  findmass: {
    level: 3, mistakes: ['cm3', 'nomass', 'swap'],
    make(r) {
      const s = r.pick(SALTS), cm = r.pick(VOLUMES), v = cm / 1000, c = r.pick([0.1, 0.2, 0.4, 0.5, 0.8, 1.5].filter(x => x <= s.sol)), n = c * v;
      return {
        ask: `${fmt(c)} моль/дм³ концентрацтай ${cm}\u00a0см³ уусмал бэлтгэхэд хэдэн грамм ${s.f} хэрэгтэй вэ?`,
        given: `M(${s.f}) = ${s.M} г/моль _(molar mass)_`,
        unit: 'г', answer: n * s.M,
        wrong: { cm3: c * cm * s.M, nomass: n, swap: (c / v) * s.M },
        steps: [V(cm),
          { mn: 'Моль', en: 'mole', text: `n = c · V = ${fmt(c)} · [b:${fmt(v)}] = [r:${fmt(n)} моль]` },
          { mn: 'Масс', en: 'mass', text: `m = n · M = [r:${fmt(n)}] · ${s.M} = **${fmt(n * s.M)} г**` }],
      };
    },
  },
};
