// Oxidation numbers, oxidation and reduction
import { calc, bank, s } from '../concept.js';
const pm = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
// formula, element, its number, how many of it, sum of the others, charge
const LIST = [['H₂SO₄', 'S', 6, 1, '2 · (+1) + S + 4 · (−2) = 0'], ['KMnO₄', 'Mn', 7, 1, '(+1) + Mn + 4 · (−2) = 0'], ['HNO₃', 'N', 5, 1, '(+1) + N + 3 · (−2) = 0'], ['NH₃', 'N', -3, 1, 'N + 3 · (+1) = 0'], ['K₂Cr₂O₇', 'Cr', 6, 2, '2 · (+1) + 2Cr + 7 · (−2) = 0'], ['SO₂', 'S', 4, 1, 'S + 2 · (−2) = 0'], ['H₂S', 'S', -2, 1, '2 · (+1) + S = 0'], ['CO₂', 'C', 4, 1, 'C + 2 · (−2) = 0'], ['CH₄', 'C', -4, 1, 'C + 4 · (+1) = 0'], ['Fe₂O₃', 'Fe', 3, 2, '2Fe + 3 · (−2) = 0'], ['NO₂', 'N', 4, 1, 'N + 2 · (−2) = 0'], ['HClO', 'Cl', 1, 1, '(+1) + Cl + (−2) = 0']];
const IONS = [['SO₄²⁻', 'S', 6, -2, 'S + 4 · (−2) = −2'], ['MnO₄⁻', 'Mn', 7, -1, 'Mn + 4 · (−2) = −1'], ['NO₃⁻', 'N', 5, -1, 'N + 3 · (−2) = −1'], ['CO₃²⁻', 'C', 4, -2, 'C + 3 · (−2) = −2'], ['Cr₂O₇²⁻', 'Cr', 6, -2, '2Cr + 7 · (−2) = −2'], ['PO₄³⁻', 'P', 5, -3, 'P + 4 · (−2) = −3'], ['NH₄⁺', 'N', -3, 1, 'N + 4 · (+1) = +1']];
export default {
  number: calc(1, ['sign', 'off', 'total'], r => {
    const [f, e, x, n, eq] = r.pick(LIST);
    return { ask: `${f} дахь ${e}-ийн исэлдэхүйн хэмийг _(oxidation number)_ ол.`, answer: pm(x), wrong: { sign: pm(-x), off: pm(x > 0 ? x - 1 || 3 : x + 1), total: n > 1 ? pm(x * n) : pm(x + 2) }, steps: [s('Дүрэм', 'rule', 'H +1, O −2, нийлбэр 0'), s('Тэгшитгэл', 'equation', eq), s('Хариу', 'answer', `**${pm(x)}**`)] };
  }),
  ion: calc(2, ['sign', 'nocharge', 'off'], r => {
    const [f, e, x, q, eq] = r.pick(IONS), k = f[2] === '₂' && e === 'Cr' ? 2 : 1;
    return { ask: `${f} ион дахь ${e}-ийн исэлдэхүйн хэмийг _(oxidation number)_ ол.`, answer: pm(x), wrong: { sign: pm(-x), nocharge: pm(x - q / k), off: pm(x - 1 === x - q / k ? x - 2 : x - 1) }, steps: [s('Дүрэм', 'rule', `Нийлбэр ионы цэнэгтэй тэнцүү: ${pm(q)}`), s('Тэгшитгэл', 'equation', eq), s('Хариу', 'answer', `**${pm(x)}**`)] };
  }),
  who: bank(2, [
    ['Zn + Cu²⁺ → Zn²⁺ + Cu. Юу исэлдсэн бэ?', 'Zn', { swap: ['Cu²⁺', 'Cu'], both: 'Zn, Cu²⁺ хоёулаа' }, s('Zn', 'zinc', '0 → +2, 2 электрон алдсан'), s('Нэр', 'name', '**Электрон алдах нь исэлдэх** _(oxidation)_')],
    ['2Mg + O₂ → 2MgO. O₂ юу болсон бэ?', 'Ангижирсан', { swap: ['Исэлдсэн', 'Ангижруулагч болсон'], both: 'Өөрчлөгдөөгүй' }, s('O', 'oxygen', '0 → −2, электрон авсан'), s('Нэр', 'name', '**Ангижрах** _(reduction)_')],
    ['Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Исэлдүүлэгч аль нь вэ?', 'Cl₂', { swap: ['Br⁻', 'Br₂'], both: 'Cl⁻' }, s('Cl₂', 'chlorine', '0 → −1, электрон авсан'), s('Үүрэг', 'role', '**Электрон авдаг нь исэлдүүлэгч** _(oxidizing agent)_')],
    ['CuO + H₂ → Cu + H₂O. Ангижруулагч аль нь вэ?', 'H₂', { swap: ['CuO', 'Cu'], both: 'H₂O' }, s('H', 'hydrogen', '0 → +1, электрон алдсан'), s('Үүрэг', 'role', '**Электрон өгдөг нь ангижруулагч** _(reducing agent)_')],
    ['Аль урвал исэлдэн ангижрах урвал биш вэ?', 'HCl + NaOH → NaCl + H₂O', { redox: ['Zn + 2HCl → ZnCl₂ + H₂', '2Na + Cl₂ → 2NaCl', 'C + O₂ → CO₂'] }, s('Шалгах', 'check', 'Исэлдэхүйн хэм өөрчлөгдсөн үү?'), s('Саармагжих', 'neutralisation', '**Бүх элементийн хэм хэвээр**')],
  ]),
  half: bank(3, [
    ['Fe²⁺ → Fe³⁺ хагас урвалыг гүйцээ.', 'Fe²⁺ → Fe³⁺ + e⁻', { ewrong: ['Fe²⁺ + e⁻ → Fe³⁺', 'Fe²⁺ → Fe³⁺ + 3e⁻', 'Fe²⁺ + 2e⁻ → Fe³⁺'] }, s('Цэнэг', 'charge', 'Зүүн +2, баруун +3'), s('Электрон', 'electron', '**Баруун талд 1 e⁻**')],
    ['Cl₂ → 2Cl⁻ хагас урвалыг гүйцээ.', 'Cl₂ + 2e⁻ → 2Cl⁻', { ewrong: ['Cl₂ → 2Cl⁻ + 2e⁻', 'Cl₂ + e⁻ → 2Cl⁻', 'Cl₂ + 2e⁻ → Cl⁻'] }, s('Цэнэг', 'charge', 'Зүүн 0, баруун −2'), s('Электрон', 'electrons', '**Зүүн талд 2 e⁻**')],
    ['Al → Al³⁺ хагас урвалыг гүйцээ.', 'Al → Al³⁺ + 3e⁻', { ewrong: ['Al + 3e⁻ → Al³⁺', 'Al → Al³⁺ + e⁻', 'Al + e⁻ → Al³⁺'] }, s('Цэнэг', 'charge', 'Зүүн 0, баруун +3'), s('Электрон', 'electrons', '**Баруун талд 3 e⁻**')],
    ['Нэг Al атом хэдэн Ag⁺ ионыг ангижруулах вэ?', '3', { ratio: ['1', '2', '6'] }, s('Al', 'aluminium', '3 электрон өгнө'), s('Ag⁺', 'silver ion', '1 электрон авна'), s('Харьцаа', 'ratio', '**1 : 3**')],
    [['MnO₄⁻ → Mn²⁺ болоход хэдэн электрон авах вэ?', 'Хүчиллэг орчин'], '5', { ratio: ['2', '3', '7'] }, s('Mn', 'manganese', '+7 → +2'), s('Электрон', 'electrons', '**5 e⁻**')],
  ]),
};
