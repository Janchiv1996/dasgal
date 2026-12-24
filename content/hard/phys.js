// Long problems: kinetics, thermodynamics, electrochemistry, nuclear. All numbers and situations are our own.
import { hard, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const RX = [['N₂ + 3H₂ ⇄ 2NH₃', -92, -199], ['2NO₂ ⇄ N₂O₄', -57, -176], ['CO + H₂O ⇄ CO₂ + H₂', -41, -42], ['PCl₅ ⇄ PCl₃ + Cl₂', 88, 170], ['CO + 2H₂ ⇄ CH₃OH', -91, -219]];
const CELL = [['Zn', 'Cu', 1.10], ['Fe', 'Cu', 0.78], ['Ni', 'Cu', 0.59], ['Zn', 'Ni', 0.51], ['Zn', 'Fe', 0.32]];
const PLATE = [['Ag', 'мөнгөөр', 108, 1, 10.5], ['Cu', 'зэсээр', 64, 2, 8.96], ['Ni', 'никелээр', 59, 2, 8.9], ['Cr', 'хромоор', 52, 3, 7.19]];
const m = x => (x < 0 ? '−' : '') + fmt(Math.abs(x));
export default {
  ratelaw: { mistakes: { celsius: { name: 'Кельвинд шилжүүлээгүй', en: 'not in kelvin', why: 'Аррениусын томьёонд T кельвинээр орно. °C-д 273 нэмнэ.' }, ten: { name: 'lg хэрэглэсэн', en: 'log instead of ln', why: 'Томьёонд натурал логарифм ln орно.' }, kj: { name: 'Ж-ийг кЖ болгоогүй', en: 'joule, not kilojoule', why: 'R Ж-ээр өгөгдсөн тул хариу Ж/моль гарна. 1000-д хуваана.' } }, problems: {
    longarrhenius: hard(['celsius', 'ten', 'kj'], r => {
      const t1 = r.pick([20, 25, 27]), t2 = t1 + r.pick([10, 15, 20, 30]), k = r.pick([2, 2.5, 3, 4, 5]), T1 = t1 + 273, T2 = t2 + 273, d = 1 / T1 - 1 / T2, a = sig(8.31 * Math.log(k) / d / 1000);
      return { ask: `Урвалыг ${t1} °C-ээс ${t2} °C болгож халаахад хурдны тогтмол k ${fmt(k)} дахин ихсэв. Идэвхжлийн энергийг ол.`, given: 'ln {k₂|k₁} = {Eид|R} · ({1|T₁} − {1|T₂}), R = 8.31 Ж/(моль·K)', unit: 'кЖ/моль', answer: a, wrong: { celsius: sig(8.31 * Math.log(k) / (1 / t1 - 1 / t2) / 1000), ten: sig(8.31 * Math.log10(k) / d / 1000), kj: sig(a * 1000) },
        steps: [s('Кельвин', 'kelvin', `T₁ = ${T1} K, T₂ = ${T2} K`), s('Логарифм', 'logarithm', `ln ${fmt(k)} = ${fmt(sig(Math.log(k), 4))}`), s('Температурын хэсэг', 'temperature term', `{1|${T1}} − {1|${T2}} = ${fmt(sig(d))} K⁻¹`), s('Идэвхжлийн энерги', 'activation energy', `Eид = {8.31 · ${fmt(sig(Math.log(k), 4))}|${fmt(sig(d))}} = ${fmt(sig(a * 1000))} Ж/моль`), s('Нэгж', 'unit', `${fmt(sig(a * 1000))} Ж/моль = **${fmt(a)} кЖ/моль**`)] };
    }),
  } },
  entropy: { mistakes: { minuslog: { name: 'Хасах тэмдгийг орхисон', en: 'minus sign lost', why: '∆G = −RT ln K. ∆G сөрөг бол ln K эерэг.' } }, problems: {
    longconstant: hard(['minuslog', 'plus', 'celsius'], r => {
      const [e, H, S] = r.pick(RX), G = round(H - 298 * S / 1000, 2), L = g => sig(-g * 1000 / 8.31 / 298), a = L(G);
      return { ask: `${e} урвалын 25 °C дахь ln K-г ол.`, given: `∆H = ${m(H)} кЖ/моль, ∆S = ${m(S)} Ж/(моль·K), ∆G = −RT ln K, R = 8.31 Ж/(моль·K)`, answer: a, wrong: { minuslog: -a, plus: L(H + 298 * S / 1000), celsius: L(H - 25 * S / 1000) },
        steps: [s('Кельвин', 'kelvin', 'T = 25 + 273 = 298 K'), s('Нэгж', 'units', `∆S = ${m(S / 1000)} кЖ/(моль·K)`), s('Гиббсийн энерги', 'Gibbs energy', `∆G = ${m(H)} − 298 · (${m(S / 1000)}) = ${m(G)} кЖ/моль`), s('Логарифм', 'logarithm', `ln K = −{∆G|RT} = −{(${m(G * 1000)})|8.31 · 298} = **${m(a)}**`)] };
    }),
  } },
  cells: { mistakes: { std: { name: 'Концентрацыг тооцоогүй', en: 'standard value used', why: 'E° зөвхөн 1 моль/дм³ уусмалд хүчинтэй. Концентрац өөр тул Нернстийн томьёо хэрэглэнэ.' }, plusn: { name: 'Нэмэх, хасахыг сольсон', en: 'plus instead of minus', why: 'E = E° − … томьёонд хасна. Q-ийн хуваарь, хүртвэрийг ч шалга.' }, noz: { name: 'Электроны тоонд хуваагаагүй', en: 'electrons ignored', why: '2 электрон шилждэг тул 0.0592-ыг 2-т хуваана.' } }, problems: {
    longnernst: hard(['std', 'plusn', 'noz'], r => {
      const [A, B, E] = r.pick(CELL), a1 = r.pick([1, 0.5, 0.1, 2]), c1 = r.pick([0.001, 0.005, 0.01, 0.02]), Q = a1 / c1, l = Math.log10(Q), v = x => (x).toFixed(3), a = E - 0.0296 * l;
      return { ask: `${A} | ${A}²⁺ (${fmt(a1)} моль/дм³) || ${B}²⁺ (${fmt(c1)} моль/дм³) | ${B} гальваны хэлхээний хүчдэлийг ол.`, given: `E° = ${E.toFixed(2)} В, E = E° − {0.0592|n} · lg Q, 25 °C`, unit: 'В', answer: v(a), wrong: { std: v(E), plusn: v(E + 0.0296 * l), noz: v(E - 0.0592 * l) },
        steps: [s('Урвал', 'reaction', `${A} + ${B}²⁺ → ${A}²⁺ + ${B},  n = 2`), s('Харьцаа', 'reaction quotient', `Q = {[${A}²⁺]|[${B}²⁺]} = {${fmt(a1)}|${fmt(c1)}} = ${fmt(Q)}`), s('Логарифм', 'logarithm', `lg ${fmt(Q)} = ${l.toFixed(2)}`), s('Хүчдэл', 'cell voltage', `E = ${E.toFixed(2)} − 0.0296 · ${l.toFixed(2)} = **${v(a)} В**`)] };
    }),
  } },
  electrolysis: { mistakes: { seconds: { name: 'Секундийг минут болгоогүй', en: 'seconds, not minutes', why: 'Цэнэгийг гүйдэлд хуваахад секунд гарна. 60-д хуваана.' }, mm: { name: 'мм-ийг см болгоогүй', en: 'mm not changed to cm', why: 'Нягт г/см³ тул зузааныг см-ээр орлуулна. 1 мм = 0.1 см.' } }, problems: {
    longplate: hard(['noz', 'seconds', 'mm'], r => {
      const [f, by, M, z, ro] = r.pick(PLATE), A = r.pick([20, 25, 40, 50, 80]), d = r.pick([0.01, 0.02, 0.05]), I = r.pick([0.5, 1, 2, 2.5]), V = round(A * d / 10, 5), w = sig(V * ro, 4), n = V * ro / M, Q = n * z * 96500, a = sig(Q / I / 60);
      return { ask: `${A} см² гадаргуутай халбагыг ${fmt(d)} мм зузаан ${by} бүрнэ. ${fmt(I)} А гүйдэл хэдэн минут явуулах вэ?`, given: `${f}${['', '⁺', '²⁺', '³⁺'][z]}, нягт ${ro} г/см³, M = ${M} г/моль, F = 96 500 Кл/моль`, unit: 'мин', answer: a, wrong: { noz: sig(a / z === a ? a / 2 : a / z), seconds: sig(Q / I), mm: sig(a * 10) },
        steps: [s('Эзлэхүүн', 'volume', `V = ${A} · ${fmt(d / 10)} = ${fmt(V)} см³`), s('Масс', 'mass', `m = ${fmt(V)} · ${ro} = ${fmt(w)} г`), s('Моль', 'moles', `n(${f}) = {${fmt(w)}|${M}} = ${fmt(sig(n))} моль`), s('Электрон', 'electrons', `n(e⁻) = ${z} · ${fmt(sig(n))} = ${fmt(sig(n * z))} моль`), s('Цэнэг', 'charge', `q = ${fmt(sig(n * z))} · 96 500 = ${fmt(sig(Q, 4))} Кл`), s('Хугацаа', 'time', `t = {${fmt(sig(Q, 4))}|${fmt(I)}} = ${fmt(sig(Q / I, 4))} с = **${fmt(a)} мин**`)] };
    }),
  } },
  nuclear: { mistakes: { ln2: { name: 'ln 2-т хуваагаагүй', en: 'did not divide by ln 2', why: 'k = {ln 2|t½}. Хагас задралын хугацаанаас эхлээд k-г олно.' } }, problems: {
    longage: hard(['ln2', 'gone', 'linear'], r => {
      const [nm, T] = r.pick([['модон хэрэгсэл', 5730], ['ясны дээж', 5730], ['эртний даавуу', 5730]]), p = r.pick([15, 20, 30, 40, 60, 70, 80, 90]), k = Math.LN2 / T, L = Math.log(100 / p), a = sig(L / k);
      return { ask: `Булшнаас олдсон ${nm} дэх C-14 амьд биеийнхийн ${p} % болжээ. Насыг ол.`, given: `C-14-ийн хагас задралын хугацаа ${T} жил. ln {N₀|N} = kt`, unit: 'жил', answer: a, wrong: { ln2: sig(L * T), gone: sig(Math.log(100 / (100 - p)) / k), linear: sig((100 - p) / 50 * T) },
        steps: [s('Задралын тогтмол', 'decay constant', `k = {ln 2|t½} = {0.693|${T}} = ${fmt(sig(k))} жил⁻¹`), s('Харьцаа', 'ratio', `{N₀|N} = {100|${p}} = ${fmt(sig(100 / p))}`), s('Логарифм', 'logarithm', `ln ${fmt(sig(100 / p))} = ${fmt(sig(L))}`), s('Нас', 'age', `t = {${fmt(sig(L))}|${fmt(sig(k))}} = **${fmt(a)} жил**`)] };
    }),
  } },
};
