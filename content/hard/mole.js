// Long problems: mole, formulas, masses, yield, gases. All numbers and situations are our own.
import { hard, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
import { invert, nocoef } from '../common.js';
const MOL = [['H₂O', 18, 'H', 2, 3], ['CO₂', 44, 'O', 2, 3], ['NH₃', 17, 'H', 3, 4], ['CH₄', 16, 'H', 4, 5], ['H₂SO₄', 98, 'O', 4, 7]];
const BURN = [['C₂H₄O₂', 2, 4, 2, 60, 'CH₂O', 'C₂H₄O', 'C₂H₅O₂'], ['C₆H₁₂O₆', 6, 12, 6, 180, 'CH₂O', 'C₆H₁₂O', 'C₆H₁₀O₆'], ['C₄H₈O₂', 4, 8, 2, 88, 'C₂H₄O', 'C₄H₈O', 'C₄H₁₀O₂'], ['C₃H₆O₃', 3, 6, 3, 90, 'CH₂O', 'C₃H₆O', 'C₃H₈O₃'], ['C₂H₆O₂', 2, 6, 2, 62, 'CH₃O', 'C₂H₆O', 'C₂H₄O₂']];
const HYD = [['CuSO₄', 160, 5], ['BaCl₂', 208, 2], ['MgSO₄', 120, 7], ['Na₂CO₃', 106, 10], ['CaSO₄', 136, 2], ['FeSO₄', 152, 7], ['CoCl₂', 130, 6], ['ZnSO₄', 161, 7]];
// equation, two reactants and the product: [formula, molar mass, coefficient]
const TWO = [['Fe₂O₃ + 2Al → 2Fe + Al₂O₃', ['Fe₂O₃', 160, 1], ['Al', 27, 2], ['Fe', 56, 2]], ['N₂ + 3H₂ → 2NH₃', ['N₂', 28, 1], ['H₂', 2, 3], ['NH₃', 17, 2]], ['2Al + 3Cl₂ → 2AlCl₃', ['Al', 27, 2], ['Cl₂', 71, 3], ['AlCl₃', 133.5, 2]], ['CuO + H₂ → Cu + H₂O', ['CuO', 80, 1], ['H₂', 2, 1], ['Cu', 64, 1]]];
const WAY = [['S → SO₃ → H₂SO₄', 'S', 32, 'H₂SO₄', 98, 1], ['N₂ → 2NH₃ → 2HNO₃', 'N₂', 28, 'HNO₃', 63, 2], ['CaCO₃ → CaO → Ca(OH)₂', 'CaCO₃', 100, 'Ca(OH)₂', 74, 1], ['Cu → CuO → CuSO₄', 'Cu', 64, 'CuSO₄', 160, 1]];

export default {
  moles: { mistakes: {}, problems: {
    longatoms: hard(['molecule', 'allatoms', 'divindex'], r => {
      const [f, M, el, k, all] = r.pick(MOL), n = r.pick([0.0025, 0.005, 0.02, 0.05, 0.25, 0.5]), m = round(n * M, 4), N = n * 6.02e23;
      return { ask: `${fmt(m)} г ${f}-д хэдэн ${el} атом байх вэ?`, given: `M(${f}) = ${M} г/моль, Nₐ = 6.02 · 10²³ моль⁻¹`, unit: 'атом', answer: sig(N * k), wrong: { molecule: sig(N), allatoms: sig(N * all), divindex: sig(N / k) },
        steps: [s('Моль', 'moles', `n = {${fmt(m)}|${M}} = ${fmt(n)} моль`), s('Молекулын тоо', 'molecules', `N = ${fmt(n)} · 6.02 · 10²³ = ${fmt(sig(N))}`), s('Атомын тоо', 'atoms', `Нэг ${f} молекулд ${k} ${el} атом бий. ${k} · ${fmt(sig(N))} = **${fmt(sig(N * k))} атом**`)] };
    }),
  } },
  empirical: { mistakes: { nooxygen: { name: 'O-г буруу тооцсон', en: 'oxygen miscounted', why: 'O-ийн массыг нэгдлийн массаас C, H-ийн массыг хасаж олно.' }, whole: { name: 'Бүх массыг ус гэж бодсон', en: 'whole mass taken as water', why: 'Усны масс бол халаахын өмнөх, дараах массын зөрүү.' }, flip: { ...invert, name: 'Харьцааг эсрэг авсан', why: 'x бол 1 моль давсанд ногдох усны моль. n(H₂O)-г n(давс)-д хуваана.' } }, problems: {
    longburn: hard(['stopped', 'nooxygen', 'rounded'], r => {
      const [f, c, hh, o, M, emp, w1, w2] = r.pick(BURN), n = r.pick([0.05, 0.1, 0.2]), m = round(n * M, 3), a = round(n * c * 44, 3), b = round(n * hh * 9, 3), mo = round(n * o * 16, 3), g = { 'CH₂O': 30, 'C₂H₄O': 44, 'CH₃O': 31 }[emp];
      return { ask: `C, H, O агуулсан ${fmt(m)} г нэгдлийг бүрэн шатаахад ${fmt(a)} г CO₂, ${fmt(b)} г H₂O үүсэв. Молекулын томьёог ол.`, given: `Нэгдлийн молийн масс ${M} г/моль`, answer: f, wrong: { stopped: emp, nooxygen: w1, rounded: w2 },
        steps: [s('C-ийн моль', 'moles of carbon', `n(C) = {${fmt(a)}|44} = ${fmt(n * c)} моль`), s('H-ийн моль', 'moles of hydrogen', `n(H) = 2 · {${fmt(b)}|18} = ${fmt(n * hh)} моль`), s('O-ийн масс', 'mass of oxygen', `m(O) = ${fmt(m)} − 12 · ${fmt(n * c)} − 1 · ${fmt(n * hh)} = ${fmt(mo)} г`), s('O-ийн моль', 'moles of oxygen', `n(O) = {${fmt(mo)}|16} = ${fmt(n * o)} моль`), s('Эмпирик томьёо', 'empirical formula', `C : H : O = ${fmt(n * c)} : ${fmt(n * hh)} : ${fmt(n * o)}, ${emp}`), s('Молекулын томьёо', 'molecular formula', `k = {${M}|${g}} = ${M / g}, **${f}**`)] };
    }),
    longhydrate: hard(['flip', 'massratio', 'whole'], r => {
      const [f, M, x] = r.pick(HYD), n = r.pick([0.01, 0.02, 0.025, 0.05]), a = round(n * M, 3), w = round(n * x * 18, 3), m = round(a + w, 3);
      return { ask: `${f}·xH₂O талстгидратын ${fmt(m)} г дээжийг масс нь өөрчлөгдөхгүй болтол халаахад ${fmt(a)} г ${f} үлдэв. x-ийг ол.`, given: `M(${f}) = ${M} г/моль, M(H₂O) = 18 г/моль`, answer: x, wrong: { flip: sig(1 / x), massratio: sig(w / a, 2), whole: sig(m / 18 / n) },
        steps: [s('Усны масс', 'mass of water', `m(H₂O) = ${fmt(m)} − ${fmt(a)} = ${fmt(w)} г`), s('Усны моль', 'moles of water', `n(H₂O) = {${fmt(w)}|18} = ${fmt(w / 18)} моль`), s('Давсны моль', 'moles of salt', `n(${f}) = {${fmt(a)}|${M}} = ${fmt(n)} моль`), s('Харьцаа', 'ratio', `x = {${fmt(w / 18)}|${fmt(n)}} = **${x}**`)] };
    }),
  } },
  reacting: { mistakes: { other: { name: 'Нөгөө бодисын хувийг олсон', en: 'percent of the other substance', why: 'Энэ бол NaCl-ийн эзлэх хувь. Асуусан нь NaHCO₃.' }, lossonly: { name: 'Алдагдсан массыг NaHCO₃ гэж бодсон', en: 'lost mass taken as the salt', why: 'Алдагдсан масс бол CO₂, H₂O. Түүгээр NaHCO₃-ын молийг олно.' } }, problems: {
    longmix: hard(['nocoef', 'lossonly', 'other'], r => {
      const k = r.pick([0.02, 0.05, 0.1, 0.15]), pct = r.pick([40, 42, 60, 70, 75, 84]), loss = round(k * 62, 3), b = round(k * 168, 3), S = round(b * 100 / pct, 2), a = sig(b / S * 100);
      return { ask: `NaHCO₃, NaCl-ийн ${fmt(S)} г холимгийг халаахад масс нь ${fmt(loss)} г-аар багасав. Холимогт NaHCO₃ хэдэн хувь эзлэх вэ?`, given: '2NaHCO₃ → Na₂CO₃ + CO₂ + H₂O, M(NaHCO₃) = 84 г/моль. NaCl задрахгүй.', unit: '%', answer: a, wrong: { nocoef: sig(a / 2), lossonly: sig(loss / S * 100), other: sig(100 - a) },
        steps: [s('Гарсан хий', 'gases lost', `CO₂ + H₂O: 44 + 18 = 62 г`), s('Хийн моль', 'moles', `n(CO₂) = {${fmt(loss)}|62} = ${fmt(k)} моль`), s('Молийн харьцаа', 'mole ratio', `n(NaHCO₃) = 2 · ${fmt(k)} = ${fmt(2 * k)} моль`), s('Масс', 'mass', `m(NaHCO₃) = ${fmt(2 * k)} · 84 = ${fmt(b)} г`), s('Эзлэх хувь', 'percent', `{${fmt(b)}|${fmt(S)}} · 100 % = **${fmt(a)} %**`)] };
    }),
  } },
  limiting: { mistakes: { full: { name: 'Гарцыг тооцоогүй', en: 'yield ignored', why: 'Энэ бол онолын масс. Туршилтын массыг гарцаар үржүүлж олно.' } }, problems: {
    longyield: hard(['excess', 'full', 'nomass'], r => {
      const [e, A, B, P] = r.pick(TWO), u = r.pick([0.1, 0.2, 0.5, 1]), more = r.pick([1.25, 1.5, 2]), y = r.pick([60, 70, 75, 80, 90]), first = r.pick([true, false]);
      const ua = first ? u : u * more, ub = first ? u * more : u, na = round(ua * A[2], 4), nb = round(ub * B[2], 4), L = first ? A : B, nl = first ? na : nb, np = round(u * P[2], 4), th = round(np * P[1], 3), a = sig(th * y / 100), ma = round(na * A[1], 3), mb = round(nb * B[1], 3);
      return { ask: `${fmt(ma)} г ${A[0]}, ${fmt(mb)} г ${B[0]} урвалд оруулав. Гарц ${y} % бол хэдэн грамм ${P[0]} гарах вэ?`, given: `${e}. M: ${A[0]} = ${fmt(A[1])}, ${B[0]} = ${fmt(B[1])}, ${P[0]} = ${fmt(P[1])} г/моль`, unit: 'г', answer: a, wrong: { excess: sig(a * more), full: sig(th), nomass: sig(np * y / 100) },
        steps: [s('Моль', 'moles', `n(${A[0]}) = {${fmt(ma)}|${fmt(A[1])}} = ${fmt(na)}, n(${B[0]}) = {${fmt(mb)}|${fmt(B[1])}} = ${fmt(nb)} моль`), s('Хязгаарлагч урвалж', 'limiting reagent', `{${fmt(na)}|${A[2]}} = ${fmt(ua)}, {${fmt(nb)}|${B[2]}} = ${fmt(ub)}. Бага нь ${L[0]}`), s('Бүтээгдэхүүний моль', 'moles of product', `n(${P[0]}) = {${P[2]}|${L[2]}} · ${fmt(nl)} = ${fmt(np)} моль`), s('Онолын масс', 'theoretical mass', `${fmt(np)} · ${fmt(P[1])} = ${fmt(th)} г`), s('Туршилтын масс', 'actual mass', `${fmt(th)} · ${fmt(y / 100)} = **${fmt(a)} г**`)] };
    }),
  } },
  yield: { mistakes: { avgy: { name: 'Гарцуудыг дундажласан', en: 'averaged the yields', why: 'Хоёр шатны гарцыг үржүүлнэ. 2-р шат нь 1-р шатнаас гарсан хэсгээр л явагдана.' }, oneyield: { name: 'Нэг шатны гарцыг тооцсон', en: 'only one yield used', why: 'Шат бүрд бодис алдагдана. Хоёр гарцыг хоёуланг нь тооцно.' } }, problems: {
    longstages: hard(['full', 'avgy', 'oneyield'], r => {
      const [way, A, MA, P, MP, k] = r.pick(WAY), n = r.pick([0.5, 1, 2, 5]), y1 = r.pick([60, 70, 80, 90]), y2 = r.pick([50, 65, 75, 85]), th = round(n * k * MP, 3), y = round(y1 * y2 / 1e4, 4), a = sig(th * y);
      return { ask: `${way}. 1-р шатны гарц ${y1} %, 2-р шатны гарц ${y2} %. ${fmt(n * MA)} г ${A} авбал хэдэн грамм ${P} гарах вэ?`, given: `M(${A}) = ${MA} г/моль, M(${P}) = ${MP} г/моль`, unit: 'г', answer: a, wrong: { full: sig(th), avgy: sig(th * (y1 + y2) / 200), oneyield: sig(th * y2 / 100) },
        steps: [s('Моль', 'moles', `n(${A}) = {${fmt(n * MA)}|${MA}} = ${fmt(n)} моль`), s('Молийн харьцаа', 'mole ratio', `n(${P}) = ${k} · ${fmt(n)} = ${fmt(k * n)} моль`), s('Онолын масс', 'theoretical mass', `${fmt(k * n)} · ${MP} = ${fmt(th)} г`), s('Нийт гарц', 'overall yield', `${fmt(y1 / 100)} · ${fmt(y2 / 100)} = ${fmt(y)}`), s('Туршилтын масс', 'actual mass', `${fmt(th)} · ${fmt(y)} = **${fmt(a)} г**`)] };
    }),
  } },
  gasvolume: { mistakes: {}, problems: {
    longpurity: hard(['invert', 'nomass', 'nocoef'], r => {
      const n = r.pick([0.05, 0.1, 0.15, 0.2, 0.3]), p = r.pick([75, 80, 88, 90, 92, 96]), V = round(n * 24.8, 3), m = round(n * 100, 2), S = round(m * 100 / p, 2), a = sig(m / S * 100);
      return { ask: `${fmt(S)} г шохойн чулууг илүүдэл HCl-д уусгахад ${fmt(V)} дм³ CO₂ ялгарав. Хольц хүчилтэй урвалд ордоггүй. Чулууны цэвэршлийн зэргийг ол.`, given: 'CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Vₘ = 24.8 дм³/моль, M(CaCO₃) = 100 г/моль', unit: '%', answer: a, wrong: { invert: sig(S / m * 100), nomass: sig(n / S * 100), nocoef: sig(a / 2) },
        steps: [s('Хийн моль', 'moles of gas', `n(CO₂) = {${fmt(V)}|24.8} = ${fmt(n)} моль`), s('Молийн харьцаа', 'mole ratio', `n(CaCO₃) = n(CO₂) = ${fmt(n)} моль`), s('Масс', 'mass', `m(CaCO₃) = ${fmt(n)} · 100 = ${fmt(m)} г`), s('Цэвэршлийн зэрэг', 'purity', `{${fmt(m)}|${fmt(S)}} · 100 % = **${fmt(a)} %**`)] };
    }),
  } },
};
