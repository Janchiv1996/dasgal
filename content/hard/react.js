// Long problems: isotopes, solutions, titration, redox titration. All numbers and situations are our own.
import { hard, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const ISO = [['Cl', 35, 37, 35.5], ['Cu', 63, 65, 63.5], ['Ga', 69, 71, 69.8], ['B', 10, 11, 10.8], ['Ag', 107, 109, 107.9], ['Rb', 85, 87, 85.5], ['Sb', 121, 123, 121.8]];
const ION = [['CaCl₂', 2], ['MgCl₂', 2], ['BaCl₂', 2], ['AlCl₃', 3]];

export default {
  atom: { mistakes: { divide: { name: 'Массуудыг хуваасан', en: 'divided the masses', why: 'Атом массыг массын тоонд хуваахад эзлэх хувь гарахгүй. Дундаж массын тэгшитгэл зохионо.' } }, problems: {
    longshare: hard(['swapped', 'simple', 'divide'], r => {
      const [e, l, h, A] = r.pick(ISO), x = round((h - A) / (h - l) * 100, 1);
      return { ask: `${e} хоёр изотоптой _(isotopes)_: ${e}-${l}, ${e}-${h}. Харьцангуй атом масс нь ${A}. Хөнгөн изотоп хэдэн хувь эзлэх вэ?`, unit: '%', answer: x, wrong: { swapped: round(100 - x, 1), simple: 50, divide: sig(A / h * 100) },
        steps: [s('Үл мэдэгдэгч', 'unknown', `${e}-${l}-ийн хувь x, ${e}-${h}-ийн хувь 100 − x`), s('Тэгшитгэл', 'equation', `{${l} · x + ${h} · (100 − x)|100} = ${A}`), s('Хялбарчлах', 'simplify', `${h * 100} − ${h - l} · x = ${fmt(round(A * 100, 1))}`), s('Хариу', 'answer', `x = {${fmt(round((h - A) * 100, 1))}|${h - l}} = **${fmt(x)} %**`)] };
    }),
  } },
  conc: { mistakes: { ions: { name: 'Ионы тоог орхисон', en: 'ions per formula ignored', why: 'Нэг CaCl₂-оос 2 Cl⁻, нэг AlCl₃-оос 3 Cl⁻ гарна. Индексээр үржүүлнэ.' }, avgc: { name: 'Концентрацыг дундажласан', en: 'averaged the concentrations', why: 'Эзлэхүүн, ионы тоо өөр тул дундажлахгүй. Нийт молийг нийт эзлэхүүнд хуваана.' }, onevol: { name: 'Нийт эзлэхүүнийг аваагүй', en: 'total volume ignored', why: 'Хольсны дараа эзлэхүүн нэмэгдэнэ. V₁ + V₂-т хуваана.' } }, problems: {
    longions: hard(['ions', 'avgc', 'onevol'], r => {
      const [f, k] = r.pick(ION), V1 = r.pick([100, 200, 300]), V2 = r.pick([100, 150, 200, 400]), c1 = r.pick([0.1, 0.2, 0.4]), c2 = r.pick([0.1, 0.15, 0.25, 0.3]), n1 = round(V1 * c1 / 1000, 5), n2 = round(V2 * c2 / 1000, 5), n = round(n1 + k * n2, 5), V = (V1 + V2) / 1000, a = sig(n / V);
      return { ask: `${V1} см³ ${fmt(c1)} моль/дм³ NaCl, ${V2} см³ ${fmt(c2)} моль/дм³ ${f} уусмалыг хольов. Cl⁻ ионы концентрацыг ол.`, unit: 'моль/дм³', answer: a, wrong: { ions: sig((n1 + n2) / V), avgc: sig((c1 + c2) / 2), onevol: sig(n / (V2 / 1000)) },
        steps: [s('NaCl-ээс', 'from NaCl', `n₁(Cl⁻) = ${fmt(V1 / 1000)} · ${fmt(c1)} = ${fmt(n1)} моль`), s(`${f}-оос`, `from ${f}`, `n₂(Cl⁻) = ${k} · ${fmt(V2 / 1000)} · ${fmt(c2)} = ${fmt(k * n2)} моль`), s('Нийт моль', 'total moles', `${fmt(n1)} + ${fmt(k * n2)} = ${fmt(n)} моль`), s('Нийт эзлэхүүн', 'total volume', `${fmt(V1 / 1000)} + ${fmt(V2 / 1000)} = ${fmt(V)} дм³`), s('Концентрац', 'concentration', `c(Cl⁻) = {${fmt(n)}|${fmt(V)}} = **${fmt(a)} моль/дм³**`)] };
    }),
  } },
  titration: { mistakes: { nosub: { name: 'Үлдсэн хүчлийг хасаагүй', en: 'excess acid not subtracted', why: 'Нийт хүчлийн нэг хэсэг NaOH-той урвалд орсон. Түүнийг хасна.' }, left: { name: 'Үлдсэн хүчлээр бодсон', en: 'used the excess acid', why: 'NaOH-той урвалд орсон нь илүүдэл хүчил. CaCO₃-тай урвалд орсон нь нийтээс үлдсэнийг хассан зөрүү.' }, nodil: { name: 'Шингэлэлтийг тооцоогүй', en: 'dilution ignored', why: 'Энэ бол шингэлсэн уусмалын концентрац. Анхных нь шингэлсэн дахинаар их.' } }, problems: {
    longback: hard(['nocoef', 'nosub', 'left'], r => {
      const V1 = r.pick([40, 50]), c1 = r.pick([0.5, 0.6, 1]), V2 = r.pick([10, 12, 15, 20]), c2 = r.pick([0.2, 0.25, 0.5]), n0 = round(V1 * c1 / 1000, 5), l = round(V2 * c2 / 1000, 5), u = round(n0 - l, 5), m = round(u * 50, 4), S = round(m / r.pick([0.72, 0.8, 0.85, 0.9, 0.94]), 2), a = sig(m / S * 100);
      return { ask: `Өндөгний хальсны ${fmt(S)} г нунтгийг ${V1} см³ ${fmt(c1)} моль/дм³ HCl-д уусгав. Илүүдэл хүчлийг титрлэхэд ${V2} см³ ${fmt(c2)} моль/дм³ NaOH зарцуулагдав. Хальсанд CaCO₃ хэдэн хувь эзлэх вэ?`, given: 'CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O, M(CaCO₃) = 100 г/моль', unit: '%', answer: a, wrong: { nocoef: sig(a * 2), nosub: sig(n0 * 50 / S * 100), left: sig(l * 50 / S * 100) },
        steps: [s('Нийт хүчил', 'total acid', `n(HCl) = ${fmt(V1 / 1000)} · ${fmt(c1)} = ${fmt(n0)} моль`), s('Илүүдэл хүчил', 'excess acid', `n(HCl) = n(NaOH) = ${fmt(V2 / 1000)} · ${fmt(c2)} = ${fmt(l)} моль`), s('Урвалд орсон', 'acid used', `${fmt(n0)} − ${fmt(l)} = ${fmt(u)} моль`), s('CaCO₃-ын моль', 'mole ratio', `n(CaCO₃) = {1|2} · ${fmt(u)} = ${fmt(u / 2)} моль`), s('Масс', 'mass', `${fmt(u / 2)} · 100 = ${fmt(m)} г`), s('Эзлэх хувь', 'percent', `{${fmt(m)}|${fmt(S)}} · 100 % = **${fmt(a)} %**`)] };
    }),
    longdilute: hard(['nodil', 'invert', 'molonly'], r => {
      const v = r.pick([10, 20, 25]), V = r.pick([100, 250]), c = r.pick([0.08, 0.1, 0.12]), t = r.pick([16.5, 18, 20.5, 21, 22.4]), n = round(c * t / 1000, 7), d = sig(n / 0.025, 4), k = V / v, a = sig(c * t / 25 * k);
      return { ask: `Цууны ${v} см³-ийг усаар шингэлж ${V} см³ болгов. Шингэлсэн уусмалын 25.0 см³-ийг титрлэхэд ${fmt(t)} см³ ${fmt(c)} моль/дм³ NaOH зарцуулагдав. Анхны цуун дахь CH₃COOH-ийн концентрацыг ол.`, given: 'CH₃COOH + NaOH → CH₃COONa + H₂O', unit: 'моль/дм³', answer: a, wrong: { nodil: sig(c * t / 25), invert: sig(25 * c / t * k), molonly: sig(n) },
        steps: [s('NaOH-ийн моль', 'moles of base', `n(NaOH) = ${fmt(c)} · ${fmt(t / 1000)} = ${fmt(n)} моль`), s('Хүчлийн моль', 'moles of acid', `n(CH₃COOH) = ${fmt(n)} моль`), s('Шингэлсэн уусмал', 'diluted solution', `c = {${fmt(n)}|0.025} = ${fmt(d)} моль/дм³`), s('Шингэлэлт', 'dilution', `{${V}|${v}} = ${fmt(k)} дахин`), s('Анхны цуу', 'original', `${fmt(d)} · ${fmt(k)} = **${fmt(a)} моль/дм³**`)] };
    }),
  } },
  oxidation: { mistakes: { inv5: { name: 'Харьцааг эсрэг авсан', en: 'ratio upside down', why: 'Нэг MnO₄⁻ 5 Fe²⁺-тай урвалд орно. 5-аар үржүүлнэ, хуваахгүй.' }, stopg: { name: 'Массыг олоод зогссон', en: 'stopped at the mass', why: 'Энэ бол Fe-ийн масс, граммаар. Хувь олохын тулд дээжийн массад хувааж, 100-аар үржүүлнэ.' } }, problems: {
    longiron: hard(['ratio', 'inv5', 'stopg'], r => {
      const S = r.pick([0.4, 0.5, 0.6, 0.8]), V = r.pick([18, 20, 22.5, 24, 26]), c = r.pick([0.01, 0.015, 0.02]), n = round(V * c / 1000, 7), m = sig(n * 5 * 56, 4), a = sig(n * 280 / S * 100);
      return { ask: `Төмрийн хүдрийн ${fmt(S)} г дээжийг хүчилд уусгаж, бүх төмрийг Fe²⁺ болгов. Титрлэхэд ${fmt(V)} см³ ${fmt(c)} моль/дм³ KMnO₄ зарцуулагдав. Дээжид Fe хэдэн хувь эзлэх вэ?`, given: 'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O, M(Fe) = 56 г/моль', unit: '%', answer: a, wrong: { ratio: sig(a / 5), inv5: sig(a / 25), stopg: sig(m) },
        steps: [s('KMnO₄-ын моль', 'moles of permanganate', `n(MnO₄⁻) = ${fmt(V / 1000)} · ${fmt(c)} = ${fmt(n)} моль`), s('Молийн харьцаа', 'mole ratio', `n(Fe²⁺) = 5 · ${fmt(n)} = ${fmt(5 * n)} моль`), s('Масс', 'mass', `m(Fe) = ${fmt(5 * n)} · 56 = ${fmt(m)} г`), s('Эзлэх хувь', 'percent', `{${fmt(m)}|${fmt(S)}} · 100 % = **${fmt(a)} %**`)] };
    }),
  } },
};
