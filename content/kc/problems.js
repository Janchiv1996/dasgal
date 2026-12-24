// Equilibrium constants Kc and Kp
import { calc, bank, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const EX = [['N₂ + 3H₂ ⇄ 2NH₃', '{[NH₃]²|[N₂] · [H₂]³}', '{[N₂] · [H₂]³|[NH₃]²}', '{[NH₃]|[N₂] · [H₂]}', '{2[NH₃]|[N₂] · 3[H₂]}'], ['2SO₂ + O₂ ⇄ 2SO₃', '{[SO₃]²|[SO₂]² · [O₂]}', '{[SO₂]² · [O₂]|[SO₃]²}', '{[SO₃]|[SO₂] · [O₂]}', '{2[SO₃]|2[SO₂] · [O₂]}'], ['N₂O₄ ⇄ 2NO₂', '{[NO₂]²|[N₂O₄]}', '{[N₂O₄]|[NO₂]²}', '{[NO₂]|[N₂O₄]}', '{2[NO₂]|[N₂O₄]}'], ['H₂ + I₂ ⇄ 2HI', '{[HI]²|[H₂] · [I₂]}', '{[H₂] · [I₂]|[HI]²}', '{[HI]|[H₂] · [I₂]}', '{2[HI]|[H₂] · [I₂]}']];
export default {
  write: calc(1, ['upside', 'nopower', 'multiply'], r => {
    const [e, a, u, n, m] = r.pick(EX);
    return { ask: `${e}. Тэнцвэрийн тогтмол Kc-ийн илэрхийлэл аль нь вэ?`, answer: a, wrong: { upside: u, nopower: n, multiply: m }, steps: [s('Дүрэм', 'rule', 'Kc = {бүтээгдэхүүн|урвалж}'), s('Зэрэг', 'powers', 'Коэффициент нь зэрэг болно'), s('Хариу', 'answer', `Kc = ${a}`)] };
  }),
  value: calc(2, ['upside', 'nopower', 'multiply'], r => {
    const h = r.pick([0.2, 0.4, 0.5]), i = r.pick([0.1, 0.2, 0.25]), x = r.pick([0.8, 1.2, 1.6, 2]), a = sig(x * x / (h * i), 3);
    return { ask: 'H₂ + I₂ ⇄ 2HI. Kc-ийг ол.', given: `Тэнцвэрийн концентрац, моль/дм³: H₂ ${fmt(h)}, I₂ ${fmt(i)}, HI ${fmt(x)}`, answer: fmt(a), wrong: { upside: fmt(sig(h * i / (x * x), 3)), nopower: fmt(sig(x / (h * i), 3)), multiply: fmt(sig(2 * x / (h * i), 3)) },
      steps: [s('Илэрхийлэл', 'expression', 'Kc = {[HI]²|[H₂] · [I₂]}'), s('Тооцоо', 'calculation', `Kc = {${fmt(x)}²|${fmt(h)} · ${fmt(i)}} = **${fmt(a)}**`)] };
  }),
  table: calc(3, ['initial', 'nopower', 'ratio'], r => {
    const n = r.pick([1, 2]), x = r.pick([0.2, 0.3, 0.4, 0.6, 0.8]) * n, a = sig((2 * x) ** 2 / ((n - x) ** 2), 3);
    return { ask: `1.0 дм³ саванд ${n} моль H₂, ${n} моль I₂ хийв. Тэнцвэрт ${fmt(round(2 * x, 3))} моль HI үүсжээ. Kc-ийг ол.`, given: 'H₂ + I₂ ⇄ 2HI', answer: fmt(a), wrong: { initial: fmt(sig((2 * x) ** 2 / n ** 2, 3)), nopower: fmt(sig(2 * x / (n - x) ** 2, 3)), ratio: fmt(sig((2 * x) ** 2 / Math.abs(n - 2 * x || 0.1) ** 2, 3)) },
      steps: [s('Урвалд орсон', 'reacted', `H₂, I₂ тус бүр ${fmt(round(x, 3))} моль`), s('Үлдсэн', 'left', `${n} − ${fmt(round(x, 3))} = ${fmt(round(n - x, 3))} моль`), s('Тооцоо', 'calculation', `Kc = {${fmt(round(2 * x, 3))}²|${fmt(round(n - x, 3))} · ${fmt(round(n - x, 3))}} = **${fmt(a)}**`)] };
  }),
  meaning: bank(2, [
    ['Kc = 1.0 · 10⁸. Тэнцвэрийн холимогт юу давамгайлах вэ?', 'Бүтээгдэхүүн', { size: ['Урвалж', 'Хоёул тэнцүү', 'Катализатор'] }, s('Kc >> 1', 'large', 'Хүртвэр их'), s('Байрлал', 'position', '**Баруун тал, бүтээгдэхүүн олон**')],
    ['Kc-ийн утгыг юу өөрчлөх вэ?', 'Температур', { change: ['Концентрац', 'Даралт', 'Катализатор'] }, s('Концентрац, даралт', 'c, p', 'Тэнцвэр шилжинэ, Kc хэвээр'), s('Температур', 'temperature', '**Kc өөрчлөгдөнө**')],
    ['Экзотерм урвалын температурыг ихэсгэв. Kc яах вэ?', 'Буурна', { heat: ['Ихэснэ', 'Өөрчлөгдөхгүй', 'Тэг болно'] }, s('Шилжилт', 'shift', 'Эндотерм тал: зүүн'), s('Kc', 'constant', '**Бүтээгдэхүүн багасаж, Kc буурна**')],
    ['Kc = 4.0. Буцах урвалын Kc хэд вэ?', '0.25', { reverse: ['4.0', '−4.0', '2.0'] }, s('Эсрэг урвал', 'reverse', 'Хуваарь, хүртвэр солигдоно'), s('Тооцоо', 'calculation', '{1|4.0} = **0.25**')],
    ['CaCO₃(хат) ⇄ CaO(хат) + CO₂(х). Kc-ийн илэрхийлэл аль нь вэ?', '[CO₂]', { solid: ['{[CaO] · [CO₂]|[CaCO₃]}', '{[CO₂]|[CaCO₃]}', '{1|[CO₂]}'] }, s('Хатуу бодис', 'solids', 'Концентрац тогтмол, орохгүй'), s('Хариу', 'answer', '**Kc = [CO₂]**')],
  ]),
};
