// Balancing equations. EQ: reactants, products with coefficients
import { calc, bank, s } from '../concept.js';
const EQ = [
  [['H₂', 2], ['O₂', 1], '|', ['H₂O', 2]], [['N₂', 1], ['H₂', 3], '|', ['NH₃', 2]], [['Mg', 2], ['O₂', 1], '|', ['MgO', 2]], [['Al', 4], ['O₂', 3], '|', ['Al₂O₃', 2]], [['Fe', 2], ['Cl₂', 3], '|', ['FeCl₃', 2]],
  [['CH₄', 1], ['O₂', 2], '|', ['CO₂', 1], ['H₂O', 2]], [['C₃H₈', 1], ['O₂', 5], '|', ['CO₂', 3], ['H₂O', 4]], [['Zn', 1], ['HCl', 2], '|', ['ZnCl₂', 1], ['H₂', 1]], [['Al', 2], ['HCl', 6], '|', ['AlCl₃', 2], ['H₂', 3]],
  [['Fe₂O₃', 1], ['CO', 3], '|', ['Fe', 2], ['CO₂', 3]], [['H₂O₂', 2], '|', ['H₂O', 2], ['O₂', 1]], [['C₂H₅OH', 1], ['O₂', 3], '|', ['CO₂', 2], ['H₂O', 3]], [['Na', 2], ['H₂O', 2], '|', ['NaOH', 2], ['H₂', 1]], [['P₄', 1], ['O₂', 5], '|', ['P₄O₁₀', 1]],
];
const EASY = EQ.slice(0, 5), HARD = EQ.slice(5);
const line = (e, blank = -1, one = true) => { let i = -1; return e.map(t => { if (t === '|') return '→'; i++; return (i === blank ? '? ' : one || t[1] === 1 ? '' : t[1]) + t[0]; }).join(' + ').replaceAll(' + → + ', ' → '); };
const nums = e => e.filter(t => t !== '|').map(t => t[1]);
const missing = (r, list) => {
  const e = r.pick(list), n = nums(e), at = r.pick(n.map((x, i) => i).filter(i => n[i] > 1)), f = e.filter(t => t !== '|')[at][0], x = n[at];
  return { ask: `Тэгшитгэл дэх ? коэффициентийг ол: ${line(e, at, false)}`, unit: 'коэффициент', answer: x, wrong: { index: x + 1, one: 1, double: x * 2 },
    steps: [s('Атом тоолох', 'count atoms', 'Зүүн, баруун талын атом бүрийг тоолно'), s('Тэнцсэн тэгшитгэл', 'balanced equation', line(e, -1, false)), s('Хариу', 'answer', `${f}: **${x} коэффициент**`)] };
};
export default {
  easy: calc(1, ['index', 'one', 'double'], r => missing(r, EASY)),
  hard: calc(2, ['index', 'one', 'double'], r => missing(r, HARD)),
  whole: calc(3, ['index', 'one', 'double'], r => {
    const e = r.pick(EQ.filter(x => nums(x).some(v => v > 1))), n = nums(e), w = a => a.join(', '), bad = [...n]; bad[bad.length - 1] += 1;
    return { ask: `Тэнцүүлж, коэффициентийг дарааллаар бич: ${line(e)}`, answer: w(n), wrong: { index: w(bad), one: w(n.map(() => 1)), double: w(n.map(x => x * 2)) },
      steps: [s('Дараалал', 'order', 'Металл, металл биш, H, O'), s('Тэгшитгэл', 'equation', line(e, -1, false)), s('Коэффициент', 'coefficients', `**${w(n)}**`)] };
  }),
  law: bank(1, [
    [['Хэдэн грамм ус үүсэх вэ?', '4 г H₂ + 32 г O₂ → H₂O, хоёулаа бүрэн зарцуулагдсан'], '36 г', { massl: ['28 г', '32 г', '18 г'] }, s('Масс хадгалагдах хууль', 'conservation of mass', 'Урвалжийн масс = бүтээгдэхүүний масс'), s('Масс', 'mass', '4 + 32 = **36 г**')],
    ['Тэгшитгэл тэнцүүлэхдээ юуг өөрчилж болох вэ?', 'Зөвхөн коэффициентийг', { formula: ['Индексийг', 'Томьёог', 'Коэффициент ба индексийг'] }, s('Индекс', 'index', 'Өөрчилбөл өөр бодис болно'), s('Коэффициент', 'coefficient', '**Молекулын тоо**')],
    ['Урвалын өмнө, дараа юу заавал тэнцүү байх вэ?', 'Атом бүрийн тоо', { formula: ['Молекулын тоо', 'Молийн тоо', 'Хийн эзлэхүүн'] }, s('Урвал', 'reaction', 'Атомууд дахин хуваарилагдана'), s('Хадгалагдана', 'conserved', '**Атомын тоо, масс**')],
    ['Мод шатахад үнс нь модноосоо хөнгөн. Масс хаашаа явсан бэ?', 'CO₂, уур болж агаарт гарсан', { massl: ['Энерги болсон', 'Устаж алга болсон', 'Үнсэнд нуугдсан'] }, s('Шаталт', 'burning', 'мод + O₂ → CO₂ + H₂O + үнс'), s('Масс', 'mass', '**Хий ч масстай**')],
  ]),
};
