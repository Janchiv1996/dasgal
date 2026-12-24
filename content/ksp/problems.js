// Solubility product
import { calc, bank, s, sig } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const X = [['AgCl', '[Ag⁺] · [Cl⁻]', '[Ag⁺] + [Cl⁻]', '{[Ag⁺] · [Cl⁻]|[AgCl]}', '[Ag⁺]² · [Cl⁻]'], ['PbI₂', '[Pb²⁺] · [I⁻]²', '[Pb²⁺] + 2[I⁻]', '{[Pb²⁺] · [I⁻]²|[PbI₂]}', '[Pb²⁺] · [I⁻]'], ['Ag₂CrO₄', '[Ag⁺]² · [CrO₄²⁻]', '2[Ag⁺] + [CrO₄²⁻]', '{[Ag⁺]² · [CrO₄²⁻]|[Ag₂CrO₄]}', '[Ag⁺] · [CrO₄²⁻]'], ['Fe(OH)₃', '[Fe³⁺] · [OH⁻]³', '[Fe³⁺] + 3[OH⁻]', '{[Fe³⁺] · [OH⁻]³|[Fe(OH)₃]}', '[Fe³⁺] · [OH⁻]']];
export default {
  write: calc(1, ['sum', 'solid', 'nopower'], r => {
    const [f, a, b, c, d] = r.pick(X);
    return { ask: `${f}-ийн уусах чанарын үржвэр _(Ksp)_ аль нь вэ?`, answer: a, wrong: { sum: b, solid: c, nopower: d }, steps: [s('Хатуу бодис', 'solid', 'Илэрхийлэлд орохгүй'), s('Ионууд', 'ions', 'Коэффициент нь зэрэг болно'), s('Хариу', 'answer', `**${a}**`)] };
  }),
  froms: calc(2, ['nopower', 'noratio', 'root'], r => {
    const two = r.next() < 0.5, S = r.pick([1e-3, 2e-3, 5e-4, 1e-4]), K = sig(two ? 4 * S ** 3 : S * S, 3);
    return { ask: `${two ? 'MX₂' : 'MX'} давсны уусах чанар ${fmt(S)} моль/дм³. Ksp-г ол.`, answer: fmt(K), wrong: { nopower: fmt(two ? sig(2 * S * S, 3) : S), noratio: fmt(two ? sig(S ** 3, 3) : sig(2 * S * S, 3)), root: fmt(sig(Math.sqrt(S), 3)) },
      steps: [s('Ионууд', 'ions', two ? `[M²⁺] = S, [X⁻] = 2S` : '[M⁺] = [X⁻] = S'), s('Томьёо', 'formula', two ? 'Ksp = S · (2S)² = 4S³' : 'Ksp = S²'), s('Тооцоо', 'calculation', `Ksp = **${fmt(K)}**`)] };
  }),
  tos: calc(2, ['noroot', 'halfroot', 'noratio'], r => {
    const [f, k, t] = r.pick([['AgCl', 1.8e-10, '1.8 · 10⁻¹⁰'], ['BaSO₄', 1.1e-10, '1.1 · 10⁻¹⁰'], ['AgBr', 5.4e-13, '5.4 · 10⁻¹³'], ['CaCO₃', 3.4e-9, '3.4 · 10⁻⁹']]), S = sig(Math.sqrt(k), 2);
    return { ask: `${f}-ийн цэвэр усанд уусах чанарыг ол.`, given: `Ksp = ${t}`, unit: 'моль/дм³', answer: S, wrong: { noroot: k, halfroot: sig(k / 2, 2), noratio: sig(Math.cbrt(k / 4), 2) }, steps: [s('Томьёо', 'formula', 'Ksp = S²'), s('Тооцоо', 'calculation', `S = √(${t}) = **${fmt(S)} моль/дм³**`)] };
  }),
  predict: bank(3, [
    [['Тунадас буух уу?', 'AgCl, Ksp = 1.8 · 10⁻¹⁰. [Ag⁺] = [Cl⁻] = 1 · 10⁻⁴'], 'Бууна, Q > Ksp', { q: ['Буухгүй, Q < Ksp', 'Буухгүй, Q > Ksp', 'Тэнцвэрт байна'] }, s('Q', 'ion product', '10⁻⁴ · 10⁻⁴ = 1 · 10⁻⁸'), s('Харьцуулах', 'compare', '**1 · 10⁻⁸ > 1.8 · 10⁻¹⁰**')],
    [['Тунадас буух уу?', 'AgCl, Ksp = 1.8 · 10⁻¹⁰. [Ag⁺] = [Cl⁻] = 1 · 10⁻⁶'], 'Буухгүй, Q < Ksp', { q: ['Бууна, Q > Ksp', 'Бууна, Q < Ksp', 'Тэнцвэрт байна'] }, s('Q', 'ion product', '10⁻⁶ · 10⁻⁶ = 1 · 10⁻¹²'), s('Харьцуулах', 'compare', '**1 · 10⁻¹² < 1.8 · 10⁻¹⁰**')],
    ['AgCl-ийг цэвэр ус, NaCl уусмалын алинд нь муу уусах вэ?', 'NaCl уусмалд', { common: ['Цэвэр усанд', 'Ижил уусна', 'Аль алинд уусахгүй'] }, s('Ижил ион', 'common ion', 'Cl⁻ аль хэдийн байна'), s('Тэнцвэр', 'equilibrium', '**Зүүн тийш: уусах чанар буурна**')],
    [['Аль давс түрүүлж тунадасжих вэ?', 'Cl⁻, I⁻ ижил концентрацтай уусмалд Ag⁺ дусаана. Ksp: AgCl 1.8 · 10⁻¹⁰, AgI 8.5 · 10⁻¹⁷'], 'AgI', { q: ['AgCl', 'Хоёул зэрэг'], common: 'Аль нь ч биш' }, s('Хэрэгтэй Ag⁺', 'silver needed', 'Ksp : [ион]'), s('Бага Ksp', 'smaller', '**AgI бага Ag⁺-д бууна**')],
    ['Mg(OH)₂ хүчилд яагаад илүү сайн уусдаг вэ?', 'H⁺ нь OH⁻-ыг зарцуулна', { common: ['H⁺ ижил ион', 'Ksp ихэсдэг', 'Mg²⁺ устдаг'] }, s('Урвал', 'reaction', 'H⁺ + OH⁻ → H₂O'), s('Тэнцвэр', 'equilibrium', '**Баруун тийш шилжинэ**, Ksp хэвээр')],
  ]),
};
