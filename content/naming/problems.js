// Naming organic compounds
import { calc, bank, s } from '../concept.js';
const ROOT = ['', 'мет', 'эт', 'проп', 'бут', 'пент', 'гекс'], low = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
const cap = t => t[0].toUpperCase() + t.slice(1), chainf = n => (n === 1 ? 'CH₄' : 'CH₃' + 'CH₂'.repeat(n - 2) + 'CH₃');
const F = { alkane: [n => `C${n > 1 ? low(n) : ''}H${low(2 * n + 2)}`, 'CₙH₂ₙ₊₂'], alkene: [n => `C${low(n)}H${low(2 * n)}`, 'CₙH₂ₙ'], alcohol: [n => `C${n > 1 ? low(n) : ''}H${low(2 * n + 1)}OH`, 'CₙH₂ₙ₊₁OH'] };
export default {
  chain: calc(1, ['short', 'long', 'ending'], r => {
    const n = r.pick([2, 3, 4, 5]);
    return { ask: `${chainf(n)} нэгдлийг нэрлэ.`, answer: cap(ROOT[n]) + 'ан', wrong: { short: cap(ROOT[n - 1]) + 'ан', long: cap(ROOT[n + 1]) + 'ан', ending: cap(ROOT[n]) + 'ен' }, steps: [s('Гинж', 'chain', `${n} C атом: ${ROOT[n]}-`), s('Холбоо', 'bonds', 'Бүгд дан: -ан'), s('Нэр', 'name', `**${ROOT[n]}ан**`)] };
  }),
  formula: calc(1, ['hydrogen', 'series', 'carbon'], r => {
    const k = r.pick(['alkane', 'alkene']), n = r.pick([2, 3, 4, 5]), o = k === 'alkane' ? 'alkene' : 'alkane', f = F[k][0];
    return { ask: `${n} нүүрстөрөгчтэй ${k === 'alkane' ? 'алкан' : 'алкен'}ы томьёог ол.`, answer: f(n), wrong: { hydrogen: `C${low(n)}H${low(k === 'alkane' ? 2 * n + 4 : 2 * n - 2)}`, series: F[o][0](n), carbon: f(n + 1) }, steps: [s('Ерөнхий томьёо', 'general formula', F[k][1]), s('Орлуулах', 'substitute', `n = ${n}: **${f(n)}**`)] };
  }),
  group: bank(2, [
    ['CH₃CH₂OH-ийн функциональ бүлэг _(functional group)_ аль нь вэ?', '–OH', { fgroup: ['–COOH', '–CHO', 'C=C'] }, s('Бүлэг', 'group', 'Гидроксил'), s('Анги', 'class', '**Спирт: этанол**')],
    ['CH₃COOH-ийн нэр аль нь вэ?', 'Этаны хүчил', { fname: ['Метаны хүчил', 'Этанол', 'Этаналь'] }, s('C атом', 'carbon atoms', '2, –COOH-ийн C орно'), s('Төгсгөл', 'ending', '**-ы хүчил**')],
    ['CH₃CHO ямар ангид хамаарах вэ?', 'Альдегид', { fgroup: ['Кетон', 'Спирт', 'Карбон хүчил'] }, s('Бүлэг', 'group', '–CHO гинжний төгсгөлд'), s('Нэр', 'name', '**Этаналь**')],
    ['CH₃COCH₃-ийн нэр аль нь вэ?', 'Пропанон', { fname: ['Пропаналь', 'Пропан-2-ол', 'Пропаны хүчил'] }, s('Бүлэг', 'group', 'C=O гинжний дунд'), s('Төгсгөл', 'ending', '**-он: кетон**')],
    ['CH₃NH₂ ямар ангид хамаарах вэ?', 'Амин', { fgroup: ['Амид', 'Нитрил', 'Спирт'] }, s('Бүлэг', 'group', '–NH₂'), s('Нэр', 'name', '**Метиламин**')],
  ]),
  branched: bank(3, [
    ['CH₃CH(CH₃)CH₂CH₃ нэгдлийг нэрлэ.', '2-метилбутан', { number: ['3-метилбутан'], mainchain: ['Пентан', '1,1-диметилпропан'] }, s('Урт гинж', 'longest chain', '4 C: бутан'), s('Дугаарлах', 'numbering', 'Салаанд ойр талаас: 2'), s('Нэр', 'name', '**2-метилбутан**')],
    ['CH₃CH(OH)CH₃ нэгдлийг нэрлэ.', 'Пропан-2-ол', { number: ['Пропан-1-ол'], fname: ['Пропанон', 'Пропаналь'] }, s('Гинж', 'chain', '3 C'), s('–OH', 'hydroxyl', '2-р C дээр'), s('Нэр', 'name', '**пропан-2-ол**')],
    ['CH₃CH₂CH=CH₂ нэгдлийг нэрлэ.', 'Бут-1-ен', { number: ['Бут-3-ен', 'Бут-2-ен'], fname: 'Бутан' }, s('Гинж', 'chain', '4 C'), s('Дугаарлах', 'numbering', 'C=C-д ойр талаас: 1'), s('Нэр', 'name', '**бут-1-ен**')],
    ['CH₃C(CH₃)₂CH₃ нэгдлийг нэрлэ.', '2,2-диметилпропан', { mainchain: ['Пентан', '2-метилбутан', '2-метилпропан'] }, s('Урт гинж', 'longest chain', '3 C: пропан'), s('Салаа', 'branches', '2-р C дээр хоёр CH₃'), s('Нэр', 'name', '**2,2-диметилпропан**')],
    ['CH₃CHBrCH₂CH₃ нэгдлийг нэрлэ.', '2-бромбутан', { number: ['3-бромбутан', '1-бромбутан'], mainchain: '2-бромпропан' }, s('Гинж', 'chain', '4 C'), s('Br', 'bromine', 'Ойр талаас 2'), s('Нэр', 'name', '**2-бромбутан**')],
  ]),
};
