// Long problems: heat, Hess, rate, gas laws. All numbers and situations are our own.
import { hard, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
import { mul, nocoef } from '../common.js';
const FUEL = [['метан', 'CH₄', 16, 890], ['пропан', 'C₃H₈', 44, 2220], ['метанол', 'CH₃OH', 32, 726], ['этанол', 'C₂H₅OH', 46, 1367]];
// equation, formula, M, moles of CO2 and H2O, enthalpy of formation
const FORM = [['CH₄ + 2O₂ → CO₂ + 2H₂O', 'CH₄', 16, 1, 2, -75], ['C₂H₆ + 3½O₂ → 2CO₂ + 3H₂O', 'C₂H₆', 30, 2, 3, -85], ['C₃H₈ + 5O₂ → 3CO₂ + 4H₂O', 'C₃H₈', 44, 3, 4, -104], ['C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O', 'C₂H₅OH', 46, 2, 3, -278]];
export default {
  heat: { mistakes: { noeff: { name: 'Дулааны алдагдлыг тооцоогүй', en: 'heat loss ignored', why: 'Шаталтын дулааны нэг хэсэг л усанд шилжинэ. Тиймээс илүү их түлш шатаана.' }, effmul: { ...mul, name: 'Хувиар үржүүлсэн', why: 'Усны авсан дулаан бол нийт дулааны хэсэг. Нийтийг олохын тулд хувьд хуваана.' } }, problems: {
    longfuel: hard(['noeff', 'effmul', 'cm3'], r => {
      const [nm, f, M, H] = r.pick(FUEL), w = r.pick([200, 250, 500, 1000]), t1 = r.pick([15, 18, 20, 25]), t2 = r.pick([60, 75, 80, 100]), e = r.pick([40, 50, 60, 70]), q = w * 4.18 * (t2 - t1) / 1000, Q = q / e * 100, n = Q / H, a = sig(n * M);
      return { ask: `${w} г усыг ${t1} °C-ээс ${t2} °C хүртэл ${nm} шатааж халаав. Шаталтын дулааны ${e} % нь усанд шилжсэн бол хэдэн грамм ${nm} шатсан бэ?`, given: `C(ус) = 4.18 Ж/(г·°C). ${f}: ∆H(шатах) = −${H} кЖ/моль, M = ${M} г/моль`, unit: 'г', answer: a, wrong: { noeff: sig(q / H * M), effmul: sig(q * e / 100 / H * M), cm3: sig(a * 1000) },
        steps: [s('Усны авсан дулаан', 'heat gained by water', `q = ${w} · 4.18 · (${t2} − ${t1}) = ${fmt(sig(q * 1000, 4))} Ж = ${fmt(sig(q, 4))} кЖ`), s('Нийт дулаан', 'total heat', `{${fmt(sig(q, 4))}|${fmt(e / 100)}} = ${fmt(sig(Q, 4))} кЖ`), s('Түлшний моль', 'moles of fuel', `n = {${fmt(sig(Q, 4))}|${H}} = ${fmt(sig(n, 4))} моль`), s('Масс', 'mass', `m = ${fmt(sig(n, 4))} · ${M} = **${fmt(a)} г**`)] };
    }),
  } },
  hess: { mistakes: { onemol: { name: '1 молийн дулааныг хариулсан', en: 'heat of one mole', why: 'Энэ бол 1 моль шатахад ялгарах дулаан. Өгсөн массын молиор үржүүлнэ.' } }, problems: {
    longburn: hard(['productsonly', 'onemol', 'nocoef'], r => {
      const [e, f, M, c, w, F] = r.pick(FORM), n = r.pick([0.25, 0.5, 1.5, 2, 3]), P = -394 * c - 286 * w, H = P - F, a = sig(-H * n, 4), q = x => sig(Math.abs(x) * n, 4);
      return { ask: `${fmt(n * M)} г ${f} бүрэн шатахад хэдэн кЖ дулаан ялгарах вэ?`, given: `${e}. Үүсэхийн энтальпи, кЖ/моль: ${f} −${-F}, CO₂ −394, H₂O −286. M(${f}) = ${M} г/моль`, unit: 'кЖ', answer: a, wrong: { productsonly: q(P), onemol: -H, nocoef: q(-680 - F) },
        steps: [s('Бүтээгдэхүүн', 'products', `${c > 1 ? c + ' · ' : ''}(−394) + ${w} · (−286) = −${-P} кЖ`), s('Урвалж', 'reactants', `${f}: −${-F} кЖ,  O₂: 0`), s('Шатахын энтальпи', 'enthalpy of combustion', `∆H = −${-P} − (−${-F}) = −${-H} кЖ/моль`), s('Моль', 'moles', `n = {${fmt(n * M)}|${M}} = ${fmt(n)} моль`), s('Ялгарах дулаан', 'heat released', `${fmt(n)} · ${-H} = **${fmt(a)} кЖ**`)] };
    }),
  } },
  rate: { mistakes: { nocoef: { ...nocoef, why: '1 моль H₂ ялгарахад 2 моль HCl зарцуулагдана. Коэффициентийг тооцоогүй байна.' }, novm: { name: 'Моль руу шилжүүлээгүй', en: 'volume not converted', why: 'Энэ бол хийн эзлэхүүний хурд. Эхлээд Vₘ-ээр хувааж моль олно.' } }, problems: {
    longacid: hard(['nocoef', 'novm', 'mul'], r => {
      const V = r.pick([49.6, 62, 74.4, 99.2, 124]), t = r.pick([20, 25, 40, 50]), n = round(V / 24800, 6), a = sig(2 * n / t);
      return { ask: `Mg-ийг HCl-д хийхэд эхний ${t} с-д ${fmt(V)} см³ H₂ ялгарав. Энэ хугацаанд HCl секундэд дунджаар хэдэн моль зарцуулагдсан бэ?`, given: 'Mg + 2HCl → MgCl₂ + H₂, Vₘ = 24.8 дм³/моль', unit: 'моль/с', answer: a, wrong: { nocoef: sig(n / t), novm: sig(V / t), mul: sig(2 * n * t) },
        steps: [s('Эзлэхүүн', 'volume', `${fmt(V)} см³ = ${fmt(V / 1000)} дм³`), s('H₂-ын моль', 'moles of hydrogen', `n(H₂) = {${fmt(V / 1000)}|24.8} = ${fmt(n)} моль`), s('HCl-ийн моль', 'mole ratio', `n(HCl) = 2 · ${fmt(n)} = ${fmt(2 * n)} моль`), s('Дундаж хурд', 'average rate', `v = {${fmt(2 * n)}|${t}} = **${fmt(a)} моль/с**`)] };
    }),
  } },
  gaslaws: { mistakes: { nocoef }, problems: {
    longairbag: hard(['nocoef', 'celsius', 'upside'], r => {
      const n = r.pick([0.8, 1, 1.2, 1.5, 2]), V = r.pick([40, 50, 60, 65]), t = r.pick([17, 27, 37, 47]), k = 1.5 * n, T = t + 273, p = (m, x) => sig(m * 8.31 * x / V), a = p(k, T);
      return { ask: `Машины аюулгүйн дэрэнд ${fmt(65 * n)} г NaN₃ задарч, ${V} дм³ дэрийг N₂-оор дүүргэв. Хийн температур ${t} °C бол дэрэн доторх даралтыг ол.`, given: '2NaN₃ → 2Na + 3N₂, M(NaN₃) = 65 г/моль, R = 8.31 Ж/(моль·K)', unit: 'кПа', answer: a, wrong: { nocoef: p(n, T), celsius: p(k, t), upside: p(n / 1.5, T) },
        steps: [s('Моль', 'moles', `n(NaN₃) = {${fmt(65 * n)}|65} = ${fmt(n)} моль`), s('Молийн харьцаа', 'mole ratio', `n(N₂) = {3|2} · ${fmt(n)} = ${fmt(k)} моль`), s('Кельвин', 'kelvin', `T = ${t} + 273 = ${T} K`), s('Даралт', 'pressure', `P = {nRT|V} = {${fmt(k)} · 8.31 · ${T}|${V}} = **${fmt(a)} кПа**`)] };
    }),
  } },
};
