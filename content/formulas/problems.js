// Writing formulas from charges, names, counting atoms
import { calc, bank, s } from '../concept.js';
const low = n => (n === 1 ? '' : '₀₁₂₃₄₅₆₇₈₉'[n]);
const CAT = [['Na', 1, 'Na⁺'], ['K', 1, 'K⁺'], ['Mg', 2, 'Mg²⁺'], ['Ca', 2, 'Ca²⁺'], ['Al', 3, 'Al³⁺'], ['Fe', 3, 'Fe³⁺'], ['Fe', 2, 'Fe²⁺'], ['Zn', 2, 'Zn²⁺']];
const AN = [['Cl', 1, 'Cl⁻'], ['O', 2, 'O²⁻'], ['S', 2, 'S²⁻'], ['Br', 1, 'Br⁻']], POLY = [['OH', 1, 'OH⁻'], ['NO₃', 1, 'NO₃⁻'], ['SO₄', 2, 'SO₄²⁻'], ['CO₃', 2, 'CO₃²⁻'], ['PO₄', 3, 'PO₄³⁻']];
const gcd = (a, b) => (b ? gcd(b, a % b) : a), group = (f, n) => (n === 1 ? f : `(${f})${low(n)}`);
export default {
  binary: calc(1, ['charges', 'plain', 'extra'], r => {
    let m, a; do { m = r.pick(CAT); a = r.pick(AN); } while (m[1] === a[1]);
    const g = gcd(m[1], a[1]), x = a[1] / g, y = m[1] / g;
    return { ask: `${m[2]} ба ${a[2]} ионоос үүсэх нэгдлийн томьёог зохио.`, answer: m[0] + low(x) + a[0] + low(y), wrong: { charges: m[0] + low(y) + a[0] + low(x), plain: m[0] + a[0], extra: m[0] + low(x + 1) + a[0] + low(y + 1) },
      steps: [s('Цэнэг', 'charges', `[r:+${m[1]}] ба [b:−${a[1]}]`), s('Тэнцүүлэх', 'balance', `${x} · [r:${m[1]}] = ${y} · [b:${a[1]}]`), s('Томьёо', 'formula', `**${m[0] + low(x) + a[0] + low(y)}**`)] };
  }),
  poly: calc(2, ['brackets', 'plain', 'charges'], r => {
    let m, a; do { m = r.pick(CAT); a = r.pick(POLY); } while (m[1] === a[1] || m[1] < 2 && a[1] > 2);
    const g = gcd(m[1], a[1]), x = a[1] / g, y = m[1] / g, f = (i, j) => m[0] + low(i) + group(a[0], j);
    return { ask: `${m[2]} ба ${a[2]} ионоос үүсэх нэгдлийн томьёог зохио.`, answer: f(x, y), wrong: { brackets: y > 1 ? m[0] + low(x) + a[0] + low(y) : m[0] + low(x) + `(${a[0]})₂`, plain: m[0] + a[0], charges: f(y, x) },
      steps: [s('Цэнэг', 'charges', `[r:+${m[1]}] ба [b:−${a[1]}]`), s('Тоо', 'numbers', `${x} эерэг ион, ${y} сөрөг ион`), s('Томьёо', 'formula', `**${f(x, y)}**${y > 1 ? ', нийлмэл ионыг хаалтанд бичнэ' : ''}`)] };
  }),
  count: bank(2, [
    ['Ca(OH)₂-д нийт хэдэн атом байх вэ?', '5', { bracket: ['4', '3', '6'] }, s('Хаалт', 'brackets', '(OH)₂ = 2 O, 2 H'), s('Нийт', 'total', '1 + 2 + 2 = **5**')],
    ['Al₂(SO₄)₃-д хэдэн O атом байх вэ?', '12', { bracket: ['4', '7', '3'] }, s('Хаалт', 'brackets', '4 · 3'), s('O атом', 'oxygen atoms', '**12**')],
    ['Mg(NO₃)₂-д нийт хэдэн атом байх вэ?', '9', { bracket: ['6', '7', '5'] }, s('Хаалт', 'brackets', '2 N, 6 O'), s('Нийт', 'total', '1 + 2 + 6 = **9**')],
    ['(NH₄)₂CO₃-д хэдэн H атом байх вэ?', '8', { bracket: ['4', '6', '2'] }, s('Хаалт', 'brackets', '4 · 2'), s('H атом', 'hydrogen atoms', '**8**')],
  ]),
  names: bank(3, [
    ['Төмөр (III)-ийн хлоридын томьёо аль нь вэ?', 'FeCl₃', { roman: ['Fe₃Cl', 'FeCl₂', 'FeCl'] }, s('Ром тоо', 'roman number', 'Fe³⁺ цэнэг'), s('Томьёо', 'formula', '**FeCl₃**')],
    ['Cu₂O-ийн нэр аль нь вэ?', 'Зэс (I)-ийн оксид', { roman: ['Зэс (II)-ийн оксид', 'Зэсийн оксид', 'Дизэсийн оксид'] }, s('O', 'oxide', '−2'), s('Cu', 'copper', '2 Cu нийлээд +2, тус бүр **+1**')],
    ['Нүүрстөрөгч (IV)-ийн оксидын томьёо аль нь вэ?', 'CO₂', { roman: ['CO', 'C₂O', 'CO₄'] }, s('C', 'carbon', '+4'), s('O', 'oxygen', '−2, хоёр ширхэг'), s('Томьёо', 'formula', '**CO₂**')],
    ['Кальцийн гидроксидын томьёо аль нь вэ?', 'Ca(OH)₂', { roman: ['CaOH', 'CaH₂O'], bracket: 'CaOH₂' }, s('Ионууд', 'ions', 'Ca²⁺, OH⁻'), s('Томьёо', 'formula', '**Ca(OH)₂**')],
    ['Аммонийн сульфатын томьёо аль нь вэ?', '(NH₄)₂SO₄', { bracket: ['NH₄SO₄', 'NH₄(SO₄)₂'], roman: 'N₂H₄SO₄' }, s('Ионууд', 'ions', 'NH₄⁺, SO₄²⁻'), s('Томьёо', 'formula', '**(NH₄)₂SO₄**')],
  ]),
};
