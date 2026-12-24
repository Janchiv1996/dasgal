// Mole and molar mass. Same shape as conc/problems.js
import { PURE, MOLECULES } from '../substances.js';
import { fmt } from '../../js/core/num.js';

const AMOUNTS = [0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 1.5, 2, 3];

export default {
  frommass: {
    level: 1, mistakes: ['invert', 'mul', 'shift'],
    make(r) {
      const s = r.pick(PURE), n = r.pick(AMOUNTS), m = n * s.M;
      return {
        ask: `${fmt(m)} г ${s.f} хэдэн моль _(mole)_ вэ?`, given: `M(${s.f}) = ${s.M} г/моль _(molar mass)_`,
        unit: 'моль', answer: n,
        wrong: { invert: s.M / m, mul: m * s.M, shift: n * 10 },
        steps: [
          { mn: 'Томьёо', en: 'formula', text: 'n = {m|M}' },
          { mn: 'Моль', en: 'mole', text: `n = {${fmt(m)}|${s.M}} = **${fmt(n)} моль**` }],
      };
    },
  },

  tomass: {
    level: 2, mistakes: ['div', 'invert', 'shift'],
    make(r) {
      const s = r.pick(PURE), n = r.pick(AMOUNTS);
      return {
        ask: `${fmt(n)} моль ${s.f} хэдэн грамм вэ?`, given: `M(${s.f}) = ${s.M} г/моль _(molar mass)_`,
        unit: 'г', answer: n * s.M,
        wrong: { div: n / s.M, invert: s.M / n, shift: n * s.M * 10 },
        steps: [
          { mn: 'Томьёо', en: 'formula', text: 'n = {m|M}, эндээс m = n · M' },
          { mn: 'Масс', en: 'mass', text: `m = ${fmt(n)} · ${s.M} = **${fmt(n * s.M)} г**` }],
      };
    },
  },

  atoms: {
    level: 3, mistakes: ['molecule', 'allatoms', 'divindex'],
    make(r) {
      const s = r.pick(MOLECULES), n = r.pick([0.1, 0.2, 0.25, 0.5, 1.5, 2]);
      return {
        ask: `${fmt(n)} моль ${s.f}-д хэдэн моль ${s.el} атом _(atom)_ агуулагдах вэ?`,
        unit: 'моль', answer: n * s.k,
        wrong: { molecule: n, allatoms: n * s.all, divindex: n / s.k },
        steps: [
          { mn: 'Нэг молекулд', en: 'in one molecule', text: `1 ${s.f} → ${s.k} ${s.el} атом` },
          { mn: 'Моль', en: 'mole', text: `n(${s.el}) = ${fmt(n)} · ${s.k} = **${fmt(n * s.k)} моль**` }],
      };
    },
  },
};
