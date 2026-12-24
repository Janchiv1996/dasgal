// Long problems: equilibrium, pH, buffers, solubility product. All numbers and situations are our own.
import { hard, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
import { nomass } from '../common.js';
const lg = Math.log10, WEAK = [['CH₃COOH', 60, 1.8e-5], ['HCOOH', 46, 1.8e-4], ['C₆H₅COOH', 122, 6.3e-5]], MX2 = [['PbI₂', 'KI', 'I⁻', 7.1e-9], ['CaF₂', 'NaF', 'F⁻', 3.9e-11], ['Mg(OH)₂', 'NaOH', 'OH⁻', 1.8e-11], ['PbCl₂', 'NaCl', 'Cl⁻', 1.7e-5]];
export default {
  kc: { mistakes: { half2: { name: 'x-ийг хариулсан', en: 'gave x, not 2x', why: 'Энэ бол урвалд орсон H₂. 1 моль H₂-оос 2 моль HI үүснэ.' }, allgone: { name: 'Бүрэн урвалд орсон гэж бодсон', en: 'assumed complete reaction', why: 'Эргэх урвал дуустал явагдахгүй. Тэнцвэрт H₂, I₂ үлдэнэ.' } }, problems: {
    longice: hard(['nopower', 'half2', 'allgone'], r => {
      const q = r.pick([2, 3, 4, 6, 7, 8]), K = q * q, c = r.pick([0.2, 0.5, 1, 2]), x = q * c / (2 + q), a = sig(2 * x);
      return { ask: `1.0 дм³ саванд ${fmt(c)} моль H₂, ${fmt(c)} моль I₂ хийв. H₂ + I₂ ⇄ 2HI, Kc = ${K}. Тэнцвэрт HI-ийн концентрац хэд болох вэ?`, unit: 'моль/дм³', answer: a, wrong: { nopower: sig(2 * K * c / (2 + K)), half2: sig(x), allgone: 2 * c },
        steps: [s('Өөрчлөлт', 'change', `[H₂] = [I₂] = ${fmt(c)} − x, [HI] = 2x`), s('Kc-ийн томьёо', 'expression', `Kc = {(2x)²|(${fmt(c)} − x)²} = ${K}`), s('Язгуур авах', 'square root', `{2x|${fmt(c)} − x} = ${q}`), s('x-ийг олох', 'solve for x', `2x = ${fmt(q * c)} − ${q}x,  x = ${fmt(sig(x, 4))}`), s('Тэнцвэрийн концентрац', 'equilibrium concentration', `[HI] = 2 · ${fmt(sig(x, 4))} = **${fmt(a)} моль/дм³**`)] };
    }),
  } },
  ph: { mistakes: {}, problems: {
    longneutral: hard(['nosub', 'poh', 'novolume'], r => {
      const V = r.pick([200, 250, 400, 500]), m = r.pick([0.2, 0.4, 0.8, 1.2, 1.6, 2]), all = [0.02, 0.05, 0.1, 0.2].filter(c => Math.abs(V * c / 1000 - m / 40) > 0.002), c = r.pick(all), b = m / 40, ac = V * c / 1000, base = b > ac, ex = round(Math.abs(b - ac), 6), conc = ex / (V / 1000), pH = x => (base ? 14 + lg(x) : -lg(x)), t = x => x.toFixed(2);
      return { ask: `${fmt(m)} г NaOH-ийг ${V} см³ ${fmt(c)} моль/дм³ HCl уусмалд уусгав. Эзлэхүүн өөрчлөгдөөгүй. Уусмалын pH-ийг ол.`, given: 'M(NaOH) = 40 г/моль, 25 °C, pH + pOH = 14', answer: t(pH(conc)), wrong: { nosub: t(pH(Math.max(b, ac) / (V / 1000))), poh: t(14 - pH(conc)), novolume: t(pH(ex)) },
        steps: [s('Суурийн моль', 'moles of base', `n(OH⁻) = {${fmt(m)}|40} = ${fmt(b)} моль`), s('Хүчлийн моль', 'moles of acid', `n(H⁺) = ${fmt(V / 1000)} · ${fmt(c)} = ${fmt(ac)} моль`), s('Илүүдэл', 'excess', `${base ? 'OH⁻' : 'H⁺'}: ${fmt(Math.max(b, ac))} − ${fmt(Math.min(b, ac))} = ${fmt(ex)} моль`), s('Концентрац', 'concentration', `[${base ? 'OH⁻' : 'H⁺'}] = {${fmt(ex)}|${fmt(V / 1000)}} = ${fmt(sig(conc))} моль/дм³`), s('pH', 'pH', base ? `pOH = −lg ${fmt(sig(conc))} = ${t(-lg(conc))},  pH = 14 − ${t(-lg(conc))} = **${t(pH(conc))}**` : `pH = −lg ${fmt(sig(conc))} = **${t(pH(conc))}**`)] };
    }),
  } },
  weak: { mistakes: { novol: { name: 'Эзлэхүүнд хуваагаагүй', en: 'volume ignored', why: 'Томьёонд моль биш, концентрац орно. Молийг дм³-д хуваана.' } }, problems: {
    longmass: hard(['asstrong', 'noroot', 'novol'], r => {
      const [f, M, Ka] = r.pick(WEAK), n = r.pick([0.01, 0.02, 0.025, 0.05]), V = r.pick([100, 200, 250, 500].filter(v => n / v * 1000 < 0.6)), c = n / V * 1000, h = Math.sqrt(Ka * c), t = x => (-lg(x)).toFixed(2);
      return { ask: `${fmt(round(n * M, 3))} г ${f}-ийг усанд уусгаж ${V} см³ уусмал бэлтгэв. pH-ийг ол.`, given: `M(${f}) = ${M} г/моль, Ka = ${fmt(Ka)} моль/дм³`, answer: t(h), wrong: { asstrong: t(c), noroot: t(Ka * c), novol: t(Math.sqrt(Ka * n)) },
        steps: [s('Моль', 'moles', `n = {${fmt(round(n * M, 3))}|${M}} = ${fmt(n)} моль`), s('Концентрац', 'concentration', `c = {${fmt(n)}|${fmt(V / 1000)}} = ${fmt(sig(c))} моль/дм³`), s('Сул хүчил', 'weak acid', `[H⁺] = √(Ka · c) = √(${fmt(Ka)} · ${fmt(sig(c))}) = ${fmt(sig(h))} моль/дм³`), s('pH', 'pH', `pH = −lg ${fmt(sig(h))} = **${t(h)}**`)] };
    }),
  } },
  buffer: { mistakes: { nomass }, problems: {
    longprepare: hard(['swapped', 'pkaonly', 'nomass'], r => {
      const d = r.pick([-0.6, -0.3, 0.3, 0.6]), pH = (4.74 + d).toFixed(2), k = sig(10 ** d, 3), V = r.pick([0.25, 0.5, 1, 2]), c = r.pick([0.1, 0.15, 0.2]), n0 = round(V * c, 5), n = sig(n0 * k), a = sig(n0 * k * 82);
      return { ask: `pH ${pH} буфер хэрэгтэй. ${fmt(V)} дм³ ${fmt(c)} моль/дм³ CH₃COOH-д хэдэн грамм CH₃COONa уусгах вэ?`, given: 'pKa = 4.74, M(CH₃COONa) = 82 г/моль. Эзлэхүүн өөрчлөгдөхгүй.', unit: 'г', answer: a, wrong: { swapped: sig(n0 / k * 82), pkaonly: sig(n0 * 82), nomass: n },
        steps: [s('Томьёо', 'buffer equation', `lg {n(суурь)|n(хүчил)} = pH − pKa = ${pH} − 4.74 = ${d < 0 ? '−' : ''}${Math.abs(d).toFixed(2)}`), s('Харьцаа', 'ratio', `{n(суурь)|n(хүчил)} = 10^(${d < 0 ? '−' : ''}${Math.abs(d).toFixed(2)}) = ${fmt(k)}`), s('Хүчлийн моль', 'moles of acid', `n(CH₃COOH) = ${fmt(V)} · ${fmt(c)} = ${fmt(n0)} моль`), s('Давсны моль', 'moles of salt', `n(CH₃COONa) = ${fmt(k)} · ${fmt(n0)} = ${fmt(n)} моль`), s('Масс', 'mass', `m = ${fmt(n)} · 82 = **${fmt(a)} г**`)] };
    }),
  } },
  ksp: { mistakes: { sq: { name: 'Квадратыг орхисон', en: 'square ignored', why: 'MX₂-ийн Ksp = [M²⁺][X⁻]². Анионы концентрацыг квадрат зэрэгт дэвшүүлнэ.' }, nofour: { name: '4-ийг орхисон', en: 'the factor 4 is missing', why: '[X⁻] = 2s тул Ksp = s · (2s)² = 4s³.' }, sqrt2: { name: 'Квадрат язгуур авсан', en: 'square root, not cube root', why: 'Ksp = 4s³ тул куб язгуур авна.' } }, problems: {
    longcommon: hard(['sq', 'nofour', 'sqrt2'], r => {
      const [f, salt, ion, K] = r.pick(MX2), c = r.pick([0.1, 0.2, 0.5]), s0 = Math.cbrt(K / 4), s1 = K / c / c, a = sig(s0 / s1);
      return { ask: `Цэвэр устай харьцуулахад ${f}-ийн уусах чанар ${fmt(c)} моль/дм³ ${salt} уусмалд хэд дахин бага вэ?`, given: `Ksp(${f}) = ${fmt(K)}, 25 °C`, unit: 'дахин', answer: a, wrong: { sq: sig(s0 / (K / c)), nofour: sig(Math.cbrt(K) / s1), sqrt2: sig(Math.sqrt(K) / s1) },
        steps: [s('Цэвэр усанд', 'in pure water', `Ksp = s · (2s)² = 4s³`), s('Уусах чанар', 'solubility', `s = ∛({${fmt(K)}|4}) = ${fmt(sig(s0))} моль/дм³`), s(`${salt}-д`, 'with a common ion', `[${ion}] = ${fmt(c)} моль/дм³`), s('Уусах чанар', 'solubility', `s = {${fmt(K)}|${fmt(c)}²} = ${fmt(sig(s1))} моль/дм³`), s('Харьцуулах', 'compare', `{${fmt(sig(s0))}|${fmt(sig(s1))}} = **${fmt(a)} дахин**`)] };
    }),
  } },
};
