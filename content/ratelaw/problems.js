// Rate law, order, rate constant, half-life, Arrhenius idea
import { calc, bank, s, round, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const pw = n => (n === 1 ? '' : n === 2 ? '²' : ''), law = (m, n) => `v = k${m ? `[A]${pw(m)}` : ''}${n ? `[B]${pw(n)}` : ''}`;
export default {
  order: calc(1, ['half', 'nochange', 'linear'], r => {
    const f = r.pick([2, 3]), n = r.pick([1, 2]), a = f ** n;
    return { ask: `[A]-г ${f} дахин ихэсгэхэд, [B] тогтмол, хурд ${a} дахин ихэсэв. А-гаар урвалын эрэмбэ _(order)_ хэд вэ?`, answer: String(n), wrong: { half: String(n === 1 ? 2 : 1), nochange: '0', linear: String(n === 1 ? 3 : a) }, steps: [s('Харьцаа', 'ratio', `${f}ⁿ = ${a}`), s('Эрэмбэ', 'order', `n = **${n}**`)] };
  }),
  find: calc(2, ['swap', 'coef', 'both1'], r => {
    const [m, n] = r.pick([[1, 2], [2, 1], [1, 0], [2, 0], [0, 2], [0, 1]]), v = r.pick([2, 3, 5]), f = r.pick([2, 3]);
    return { ask: 'Хурдны хуулийг _(rate law)_ ол.', given: `[A] 0.1, [B] 0.1: v = ${v};  [A] ${fmt(0.1 * f)}, [B] 0.1: v = ${v * f ** m};  [A] 0.1, [B] ${fmt(0.1 * f)}: v = ${v * f ** n}`, answer: law(m, n), wrong: { swap: law(n, m), coef: law(2, 2), both1: law(1, 1) },
      steps: [s('А-гаар', 'order in A', `[A] ${f} дахин их, v ${f ** m} дахин: эрэмбэ ${m}`), s('B-ээр', 'order in B', `[B] ${f} дахин их, v ${f ** n} дахин: эрэмбэ ${n}`), s('Хууль', 'law', `**${law(m, n)}**`)] };
  }),
  constant: calc(2, ['nosquare', 'mul', 'invert'], r => {
    const a = r.pick([0.1, 0.2, 0.5]), b = r.pick([0.1, 0.2, 0.4]), k = r.pick([2, 3, 5, 8]), v = sig(k * a * a * b, 4);
    return { ask: 'v = k[A]²[B]. Хурдны тогтмол k-г ол.', given: `[A] = ${fmt(a)}, [B] = ${fmt(b)} моль/дм³, v = ${fmt(v)} моль/(дм³·с)`, unit: 'дм⁶/(моль²·с)', answer: k, wrong: { nosquare: sig(v / (a * b), 3), mul: sig(v * a * a * b, 3), invert: sig(1 / k, 3) }, steps: [s('Томьёо', 'formula', 'k = {v|[A]² · [B]}'), s('Тооцоо', 'calculation', `k = {${fmt(v)}|${fmt(a)}² · ${fmt(b)}} = **${k} дм⁶/(моль²·с)**`)] };
  }),
  halflife: calc(2, ['linear', 'gone', 'one'], r => {
    const t = r.pick([4, 6, 8, 10]), n = r.pick([2, 3, 4]), c0 = r.pick([80, 160, 240, 400]), a = c0 / 2 ** n;
    return { ask: `Эмийн хагас задралын хугацаа ${t} цаг, нэгдүгээр эрэмбийн урвал. ${c0} мг-аас ${t * n} цагийн дараа хэд үлдэх вэ?`, unit: 'мг', answer: a, wrong: { linear: round(c0 / (2 * n), 1) === a ? round(c0 / n, 1) : round(c0 / (2 * n), 1), gone: c0 - a, one: n === 1 ? c0 : c0 / 2 },
      steps: [s('Хагас задралын тоо', 'half-lives', `{${t * n}|${t}} = ${n}`), s('Үлдэх', 'left', `${c0} → ${Array.from({ length: n }, (_, i) => fmt(c0 / 2 ** (i + 1))).join(' → ')}`), s('Хариу', 'answer', `**${fmt(a)} мг**`)] };
  }),
  know: bank(3, [
    ['Урвалын эрэмбийг яаж тодорхойлдог вэ?', 'Туршилтаар', { stoich: ['Коэффициентоор', 'Молийн массаар', 'Тэнцвэрийн тогтмолоор'] }, s('Коэффициент', 'coefficients', 'Нийт тэгшитгэл механизмыг харуулдаггүй'), s('Эрэмбэ', 'order', '**Хурдны туршилтаас**')],
    [['Хурдыг тодорхойлогч алхам _(rate-determining step)_ аль нь вэ?', 'NO₂ + NO₂ → NO₃ + NO (удаан);  NO₃ + CO → NO₂ + CO₂ (хурдан)'], '1-р алхам', { step: ['2-р алхам', 'Хоёул', 'Нийт урвал'] }, s('Удаан алхам', 'slow step', 'Нийт хурдыг тогтооно'), s('Хууль', 'law', '**v = k[NO₂]²**')],
    ['Температур ихсэхэд k яах вэ?', 'Ихэснэ', { kt: ['Буурна', 'Өөрчлөгдөхгүй', 'Тэг болно'] }, s('Больцманы тархалт', 'Boltzmann distribution', 'Eид-ээс их энергитэй молекул олширно'), s('Аррениусын тэгшитгэл', 'Arrhenius equation', '**k ихэснэ**')],
    ['Концентрац 2 дахин ихсэхэд k яах вэ?', 'Өөрчлөгдөхгүй', { kt: ['2 дахин ихэснэ', '4 дахин ихэснэ', '2 дахин буурна'] }, s('k', 'constant', 'Температур, катализатороос хамаарна'), s('v', 'rate', 'Концентрацаас хамаарна')],
    ['Нэгдүгээр эрэмбийн урвалын хагас задралын хугацаа концентрацаас хамаарах уу?', 'Хамаарахгүй', { t12: ['Шууд хамаарна', 'Урвуу хамаарна', 'Зөвхөн эхэнд'] }, s('Томьёо', 'formula', 'T½ = {0.693|k}'), s('Үр дүн', 'result', '**Тогтмол**')],
  ]),
};
