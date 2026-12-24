// Enthalpy of formation and combustion, Hess's law
import { calc, bank, s, round } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const par = x => (x < 0 ? `(${fmt(x)})` : fmt(x));
// reaction, products [n, dfH], reactants [n, dfH]
const F = [['C₂H₄ + 3O₂ → 2CO₂ + 2H₂O', 'C₂H₄ +52, CO₂ −394, H₂O −286', [[2, -394], [2, -286]], [[1, 52]]], ['CH₄ + 2O₂ → CO₂ + 2H₂O', 'CH₄ −75, CO₂ −394, H₂O −286', [[1, -394], [2, -286]], [[1, -75]]], ['Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'Fe₂O₃ −824, CO −111, CO₂ −394', [[3, -394]], [[1, -824], [3, -111]]], ['4NH₃ + 5O₂ → 4NO + 6H₂O', 'NH₃ −46, NO +90, H₂O −286', [[4, 90], [6, -286]], [[4, -46]]], ['CaCO₃ → CaO + CO₂', 'CaCO₃ −1207, CaO −635, CO₂ −394', [[1, -635], [1, -394]], [[1, -1207]]], ['2NO + O₂ → 2NO₂', 'NO +90, NO₂ +33', [[2, 33]], [[2, 90]]]];
const sum = l => l.reduce((a, [n, h]) => a + n * h, 0), show = l => l.map(([n, h]) => (n > 1 ? n + ' · ' : '') + par(h)).join(' + ');
export default {
  formation: calc(2, ['reversed', 'productsonly', 'nocoef', 'signs'], r => {
    const [e, given, P, R] = r.pick(F), a = sum(P), b = sum(R), h = a - b, plain = l => l.reduce((t, x) => t + x[1], 0), nc = plain(P) - plain(R);
    return { ask: `${e}. Урвалын ∆H-ийг ол.`, given: `Үүсэхийн энтальпи _(formation)_, кЖ/моль: ${given}`, unit: 'кЖ', signed: true, answer: h, wrong: { reversed: -h, productsonly: a, ...(nc !== h ? { nocoef: nc } : { signs: a + b }) },
      steps: [s('Бүтээгдэхүүн', 'products', `${show(P)} = ${fmt(a)}`), s('Урвалж', 'reactants', `${show(R)} = ${fmt(b)}`), s('∆H', 'enthalpy change', `${fmt(a)} − ${par(b)} = **${fmt(h)} кЖ**`)] };
  }, { signed: true }),
  cycle: calc(2, ['added', 'reversed', 'one'], r => {
    const [A, B, C, h1, h2] = r.pick([['C + O₂', 'CO₂', 'CO + ½O₂', -394, -283], ['S + 1½O₂', 'SO₃', 'SO₂ + ½O₂', -396, -99], ['Sn + O₂', 'SnO₂', 'SnO + ½O₂', -578, -297], ['N₂ + 2O₂', '2NO₂', '2NO + O₂', 66, -114]]), h = h1 - h2;
    return { ask: `${A} → ${C} урвалын ∆H-ийг ол.`, given: `${A} → ${B}, ∆H₁ = ${fmt(h1)} кЖ;  ${C} → ${B}, ∆H₂ = ${fmt(h2)} кЖ`, unit: 'кЖ', signed: true, answer: h, wrong: { added: h1 + h2, reversed: -h, one: h1 },
      steps: [s('Хоёр зам', 'two routes', '∆H + ∆H₂ = ∆H₁'), s('Тооцоо', 'calculation', `∆H = ${fmt(h1)} − ${par(h2)} = **${fmt(h)} кЖ**`)] };
  }, { signed: true }),
  scale: calc(1, ['nohalf', 'sign', 'nocoef'], r => {
    const H = r.pick([-572, -196, -1370, -114]), n = r.pick([0.5, 1.5, 3, 5]), a = round(H / 2 * n, 2);
    return { ask: `2A + B → 2C, ∆H = ${fmt(H)} кЖ. ${fmt(n)} моль C үүсэхэд ∆H хэд вэ?`, unit: 'кЖ', signed: true, answer: a, wrong: { nohalf: round(H * n, 2), sign: -a, nocoef: n === 2 ? H * 2 : H },
      steps: [s('1 мольд', 'per mole', `{${fmt(H)}|2} = ${fmt(H / 2)} кЖ`), s('Тооцоо', 'calculation', `${fmt(n)} · ${par(H / 2)} = **${fmt(a)} кЖ**`)] };
  }, { signed: true }),
  know: bank(1, [
    ['Гессийн хууль юу хэлдэг вэ?', '∆H замаас хамаарахгүй', { path: ['∆H хурднаас хамаарна', 'Урт зам их дулаан гаргана', '∆H үргэлж сөрөг'] }, s('Хамаарна', 'depends on', 'Анхны, эцсийн төлөвөөс'), s('Хамаарахгүй', 'not on', '**Хэдэн алхмаар явагдсанаас**')],
    ['Аль бодисын үүсэхийн стандарт энтальпи 0 вэ?', 'O₂ (х)', { element: ['H₂O (ш)', 'CO₂ (х)', 'NO (х)'] }, s('Тодорхойлолт', 'definition', 'Энгийн бодисоос 1 моль нэгдэл үүсэх'), s('Энгийн бодис', 'element', '**Өөрөөсөө үүсэхэд өөрчлөлтгүй: 0**')],
    ['Урвалын тэгшитгэлийг эсрэгээр бичвэл ∆H яах вэ?', 'Тэмдэг солигдоно', { path: ['Хэвээр', '0 болно', '2 дахин ихэснэ'] }, s('Шулуун', 'forward', 'дулаан ялгаруулна: ∆H < 0'), s('Буцах', 'reverse', '**Ижил дулаан шингээнэ: ∆H > 0**')],
    ['Метаны стандарт үүсэхийн урвал аль нь вэ?', 'C + 2H₂ → CH₄', { element: ['C + 4H → CH₄', 'CO₂ + 4H₂ → CH₄ + 2H₂O', '2C + 4H₂ → 2CH₄'] }, s('Эх бодис', 'start', 'Энгийн бодис, стандарт төлөвт: C, H₂'), s('Бүтээгдэхүүн', 'product', '**1 моль CH₄**')],
  ]),
};
