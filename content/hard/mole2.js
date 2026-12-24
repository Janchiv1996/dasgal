// Second long problems of the mole unit. All numbers and situations are our own. Joined to the first ones in content/hard/index.js
import { hard, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
import { mul } from '../common.js';
// equation, two dissolved salts with coefficients, the precipitate and its M
const DROP = [['BaCl₂ + Na₂SO₄ → BaSO₄ + 2NaCl', 'BaCl₂', 1, 'Na₂SO₄', 1, 'BaSO₄', 233], ['AgNO₃ + NaCl → AgCl + NaNO₃', 'AgNO₃', 1, 'NaCl', 1, 'AgCl', 143.5], ['Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃', 'Pb(NO₃)₂', 1, 'KI', 2, 'PbI₂', 461], ['CuSO₄ + 2NaOH → Cu(OH)₂ + Na₂SO₄', 'CuSO₄', 1, 'NaOH', 2, 'Cu(OH)₂', 98]];
const ALLOY = [['Mg', 'Магни', 24, 'Mg + 2HCl → MgCl₂ + H₂', 1, 1], ['Zn', 'Цайр', 65, 'Zn + 2HCl → ZnCl₂ + H₂', 1, 1], ['Al', 'Хөнгөнцагаан', 27, '2Al + 6HCl → 2AlCl₃ + 3H₂', 2, 3]];
const ORE = [['Fe₂O₃', 160, 'Fe', 56, 2, 'Fe₂O₃ + 3CO → 2Fe + 3CO₂'], ['CuO', 80, 'Cu', 64, 1, 'CuO + CO → Cu + CO₂'], ['ZnO', 81, 'Zn', 65, 1, 'ZnO + CO → Zn + CO₂']];
const ACID = [['HCl', 36.5, 36.5, 1.18], ['H₂SO₄', 98, 98, 1.84], ['HNO₃', 63, 63, 1.38]];

export default {
  limiting: { mistakes: { sumv: { name: 'Хоёр молийг нэмсэн', en: 'added the moles', why: 'Тунадасны моль хязгаарлагч урвалжаас л хамаарна. Молиудыг нэмэхгүй.' } }, problems: {
    longdrop: hard(['excess', 'sumv', 'nomass'], r => {
      const [e, A, a, B, b, P, M] = r.pick(DROP), u = r.pick([0.002, 0.004, 0.005, 0.01, 0.015]), more = r.pick([1.2, 1.5, 2]), first = r.pick([true, false]), ua = first ? u : u * more, ub = first ? u * more : u, V1 = r.pick([50, 100, 200]), V2 = r.pick([50, 100, 250]), na = round(ua * a, 6), nb = round(ub * b, 6), c1 = round(na / V1 * 1000, 6), c2 = round(nb / V2 * 1000, 6), m = sig(u * M);
      return { ask: `${V1} см³ ${fmt(c1)} моль/дм³ ${A}, ${V2} см³ ${fmt(c2)} моль/дм³ ${B} уусмалыг хольов. Хэдэн грамм ${P} тунадас буух вэ?`, given: `${e}, M(${P}) = ${fmt(M)} г/моль`, unit: 'г', answer: m, wrong: { excess: sig(m * more), sumv: sig((na + nb) * M), nomass: u },
        steps: [s(`n(${A})`, 'moles', `n(${A}) = ${fmt(V1 / 1000)} · ${fmt(c1)} = ${fmt(na)} моль`), s(`n(${B})`, 'moles', `n(${B}) = ${fmt(V2 / 1000)} · ${fmt(c2)} = ${fmt(nb)} моль`), s('Хязгаарлагч урвалж', 'limiting reagent', `{${fmt(na)}|${a}} = ${fmt(ua)}, {${fmt(nb)}|${b}} = ${fmt(ub)}. Бага нь ${first ? A : B}`), s('Тунадасны моль', 'moles of precipitate', `n(${P}) = ${fmt(u)} моль`), s('Масс', 'mass', `m = ${fmt(u)} · ${fmt(M)} = **${fmt(m)} г**`)] };
    }),
  } },
  gasvolume: { mistakes: { cu: { name: 'Зэсийн хувийг олсон', en: 'percent of copper', why: 'Энэ бол Cu-ийн эзлэх хувь. Хүчилтэй урвалд орсон металлын хувийг асуусан.' }, noratio: { name: 'Молийн харьцааг орхисон', en: 'mole ratio ignored', why: 'Тэгшитгэлийн коэффициентоор H₂-ын молиос металлын молийг олно.' }, molpart: { name: 'Массын оронд моль хуваасан', en: 'moles over mass', why: 'Эзлэх хувь бол массын харьцаа. Молийг эхлээд грамм болгоно.' } }, problems: {
    longalloy: hard(['cu', 'noratio', 'molpart'], r => {
      const [f, nm, M, e, k, j] = r.pick(ALLOY), n = r.pick([0.02, 0.03, 0.04, 0.05, 0.1]), h2 = round(n * j / k, 5), V = round(h2 * 24.8, 4), m = round(n * M, 4), S = round(m / r.pick([0.35, 0.4, 0.54, 0.6, 0.72, 0.8]), 2), p = sig(m / S * 100);
      return { ask: `${nm}, зэсээс тогтсон ${fmt(S)} г хайлшийг илүүдэл HCl-д хийхэд ${fmt(V)} дм³ H₂ ялгарав. Зэс урвалд ороогүй. Хайлшид ${f} хэдэн хувь эзлэх вэ?`, given: `${e}. Vₘ = 24.8 дм³/моль, M(${f}) = ${M} г/моль`, unit: '%', answer: p, wrong: { cu: sig(100 - p), noratio: j === k ? sig(p / 2) : sig(h2 * M / S * 100), molpart: sig(n / S * 100) },
        steps: [s('Хийн моль', 'moles of gas', `n(H₂) = {${fmt(V)}|24.8} = ${fmt(h2)} моль`), s('Молийн харьцаа', 'mole ratio', `n(${f}) = {${k}|${j}} · ${fmt(h2)} = ${fmt(n)} моль`), s('Масс', 'mass', `m(${f}) = ${fmt(n)} · ${M} = ${fmt(m)} г`), s('Эзлэх хувь', 'percent', `{${fmt(m)}|${fmt(S)}} · 100 % = **${fmt(p)} %**`)] };
    }),
  } },
  yield: { mistakes: { nopure: { name: 'Хольцыг хасаагүй', en: 'impurity not removed', why: 'Хүдэр бүхэлдээ оксид биш. Эхлээд цэвэр оксидын массыг олно.' } }, problems: {
    longore: hard(['nopure', 'full', 'nocoef'], r => {
      const [O, MO, X, MX, k, e] = r.pick(ORE), S = r.pick([100, 200, 250, 500]), p = r.pick([60, 64, 75, 80]), y = r.pick([70, 85, 90, 95]), o = round(S * p / 100, 3), n = o / MO, th = n * k * MX, a = sig(th * y / 100);
      return { ask: `${S} кг хүдэрт ${O} ${p} % эзэлнэ. Гарц ${y} % бол хэдэн кг ${X} гарах вэ?`, given: `${e}. M(${O}) = ${MO} г/моль, M(${X}) = ${MX} г/моль`, unit: 'кг', answer: a, wrong: { nopure: sig(a / p * 100), full: sig(th), nocoef: k > 1 ? sig(a / k) : sig(a * 2) },
        steps: [s('Цэвэр оксид', 'pure oxide', `m(${O}) = ${S} · ${fmt(p / 100)} = ${fmt(o)} кг`), s('Моль', 'moles', `n(${O}) = {${fmt(o)}|${MO}} = ${fmt(sig(n, 4))} кмоль`), s('Молийн харьцаа', 'mole ratio', `n(${X}) = ${k} · ${fmt(sig(n, 4))} = ${fmt(sig(n * k, 4))} кмоль`), s('Онолын масс', 'theoretical mass', `${fmt(sig(n * k, 4))} · ${MX} = ${fmt(sig(th, 4))} кг`), s('Туршилтын масс', 'actual mass', `${fmt(sig(th, 4))} · ${fmt(y / 100)} = **${fmt(a)} кг**`)] };
    }),
  } },
  conc: { mistakes: { nodens: { name: 'Нягтыг орхисон', en: 'density ignored', why: '1 дм³ уусмал 1000 г биш. Массыг нягтаар үржүүлж олно.' }, nopct: { name: 'Массын хувийг орхисон', en: 'mass percent ignored', why: 'Уусмал бүхэлдээ хүчил биш. Нийт массаас хүчлийн хэсгийг олно.' }, vswap: { ...mul, name: 'Шингэлэлтийг эсрэг бодсон', why: 'Өтгөн уусмалаас бага эзлэхүүн авна. c₁V₁ = c₂V₂-оос V₁ = c₂V₂ / c₁.' } }, problems: {
    longbottle: hard(['nodens', 'nopct', 'vswap'], r => {
      const [f, w0, M, d] = r.pick(ACID), w = f === 'HCl' ? 36.5 : f === 'H₂SO₄' ? 98 : 63, c2 = r.pick([0.1, 0.2, 0.5, 1, 2]), V2 = r.pick([0.25, 0.5, 1, 2]), m = d * 1000, c1 = m * w / 100 / M, V = sig(c2 * V2 / c1 * 1000);
      return { ask: `Өтгөн ${f}-ийн массын хувь ${fmt(w)} %, нягт ${d} г/см³. ${fmt(V2)} дм³ ${fmt(c2)} моль/дм³ уусмал бэлтгэхэд хэдэн см³ өтгөн хүчил авах вэ?`, given: `M(${f}) = ${fmt(M)} г/моль`, unit: 'см³', answer: V, wrong: { nodens: sig(V * d), nopct: sig(V * w / 100), vswap: sig(V2 * c1 / c2 * 1000) },
        steps: [s('1 дм³ өтгөн хүчил', 'mass of 1 dm³', `m = 1000 · ${d} = ${fmt(m)} г`), s('Цэвэр хүчил', 'pure acid', `${fmt(m)} · ${fmt(w / 100)} = ${fmt(sig(m * w / 100, 4))} г`), s('Өтгөн хүчлийн концентрац', 'concentration', `c₁ = {${fmt(sig(m * w / 100, 4))}|${fmt(M)}} = ${fmt(sig(c1, 4))} моль/дм³`), s('Хэрэгтэй моль', 'moles needed', `n = ${fmt(V2)} · ${fmt(c2)} = ${fmt(c2 * V2)} моль`), s('Эзлэхүүн', 'volume', `V₁ = {${fmt(c2 * V2)}|${fmt(sig(c1, 4))}} = ${fmt(sig(V / 1000, 3))} дм³ = **${fmt(V)} см³**`)] };
    }),
  } },
};
