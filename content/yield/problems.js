// Percentage yield, purity, atom economy
import { calc, bank, s, round } from '../concept.js';
import { fmt } from '../../js/core/num.js';
const AE = [['CaCO₃ → CaO + CO₂', 'CaO', 56, 100, 1], ['Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'Fe', 56, 244, 2], ['CH₄ + 2H₂O → CO₂ + 4H₂', 'H₂', 2, 52, 4], ['C₂H₄ + H₂O → C₂H₅OH', 'C₂H₅OH', 46, 46, 1], ['CuO + H₂ → Cu + H₂O', 'Cu', 64, 82, 1]];
export default {
  yield: calc(1, ['invert', 'lost', 'shift'], r => {
    const t = r.pick([8, 20, 25, 40, 50, 80]), p = r.pick([55, 60, 70, 75, 80, 85]), a = round(t * p / 100);
    return { ask: `Онолын масс ${t} г, туршилтын масс ${fmt(a)} г. Бүтээгдэхүүний гарцыг _(yield)_ ол.`, unit: '%', answer: p, wrong: { invert: round(t / a * 100, 1), lost: 100 - p, shift: p / 100 },
      steps: [s('Томьёо', 'formula', 'гарц = {туршилтын масс|онолын масс} · 100 %'), s('Тооцоо', 'calculation', `{${fmt(a)}|${t}} · 100 % = **${p} %**`)] };
  }),
  real: calc(2, ['full', 'nomass', 'lost'], r => {
    const [e, A, MA, C, MC, k] = r.pick([['CaCO₃ → CaO + CO₂', 'CaCO₃', 100, 'CaO', 56, 1], ['2Mg + O₂ → 2MgO', 'Mg', 24, 'MgO', 40, 1], ['N₂ + 3H₂ → 2NH₃', 'N₂', 28, 'NH₃', 17, 2], ['2KClO₃ → 2KCl + 3O₂', 'KClO₃', 122.5, 'KCl', 74.5, 1]]);
    const n = r.pick([0.5, 1, 2]), p = r.pick([60, 70, 75, 80, 90]), full = round(n * k * MC, 3), a = round(full * p / 100, 3);
    return { ask: `${e}. ${fmt(n * MA)} г ${A} урвалд оров. Гарц ${p} % бол хэдэн грамм ${C} гарах вэ?`, given: `M(${A}) = ${fmt(MA)} г/моль, M(${C}) = ${fmt(MC)} г/моль`, unit: 'г', answer: a, wrong: { full, nomass: round(n * k * p / 100, 3), lost: round(full - a, 3) },
      steps: [s('Моль', 'moles', `n(${A}) = ${fmt(n)} моль, n(${C}) = ${fmt(n * k)} моль`), s('Онолын масс', 'theoretical mass', `${fmt(n * k)} · ${fmt(MC)} = ${fmt(full)} г`), s('Туршилтын масс', 'actual mass', `${fmt(full)} · ${fmt(p / 100)} = **${fmt(a)} г**`)] };
  }),
  purity: calc(2, ['invert', 'impure', 'shift'], r => {
    const m = r.pick([10, 20, 25, 40, 50]), p = r.pick([64, 72, 80, 85, 90, 96]), a = round(m * p / 100);
    return { ask: `${m} г шохойн чулуу ${fmt(a)} г CaCO₃ агуулна. Цэвэршлийн зэргийг _(purity)_ ол.`, unit: '%', answer: p, wrong: { invert: round(m / a * 100, 1), impure: 100 - p, shift: p / 100 },
      steps: [s('Томьёо', 'formula', '{цэвэр бодисын масс|дээжийн масс} · 100 %'), s('Тооцоо', 'calculation', `{${fmt(a)}|${m}} · 100 % = **${p} %**`)] };
  }),
  atoms: calc(3, ['nocoef', 'waste', 'shift', 'invert'], r => {
    const [e, x, M, total, k] = r.pick(AE.filter(a => a[2] * a[4] !== a[3])), a = round(k * M / total * 100, 1);
    return { ask: `${e}. ${x} гаргах урвалын атомын ашиглалтыг _(atom economy)_ ол.`, given: `M(${x}) = ${M} г/моль, урвалжуудын нийт масс ${total} г`, unit: '%', answer: a, wrong: { ...(k > 1 ? { nocoef: round(M / total * 100, 1) } : {}), invert: round(total / (k * M) * 100, 1), waste: round(100 - a, 1), ...(k > 1 ? {} : { shift: round(a / 100, 3) }) },
      steps: [s('Хэрэгтэй масс', 'useful mass', `${k} · ${M} = ${k * M} г`), s('Атомын ашиглалт', 'atom economy', `{${k * M}|${total}} · 100 % = **${fmt(a)} %**`)] };
  }),
  why: bank(1, [
    ['Туршилтын масс яагаад онолын массаас бага байдаг вэ?', 'Шилжүүлэх, шүүх үед алдагдана', { law: ['Атомууд устдаг', 'Масс энерги болдог'], hidden: 'Онолын масс үргэлж буруу' }, s('Алдагдал', 'losses', 'Саванд, цаасан дээр үлдэнэ'), s('Урвал', 'reaction', 'Бүрэн явагдахгүй байж болно'), s('Гарц', 'yield', '**100 %-иас бага**')],
    ['Гарц 104 % гарав. Хамгийн боломжит шалтгаан юу вэ?', 'Бүтээгдэхүүн бүрэн хатаагүй', { law: ['Шинэ атом үүссэн', 'Масс ихэссэн'], hidden: 'Урвал маш сайн явагдсан' }, s('Хязгаар', 'limit', 'Гарц 100 %-иас их байх боломжгүй'), s('Шалтгаан', 'reason', '**Ус эсвэл хольц үлдсэн**')],
    ['Атомын ашиглалт 100 % байх урвал аль нь вэ?', 'C₂H₄ + H₂O → C₂H₅OH', { one: ['CaCO₃ → CaO + CO₂', 'CuO + H₂ → Cu + H₂O', '2H₂O₂ → 2H₂O + O₂'] }, s('Дүрэм', 'rule', 'Бүх атом нэг бүтээгдэхүүнд орно'), s('Урвал', 'reaction', '**Нэгдэх урвал, ганц бүтээгдэхүүн**')],
  ]),
};
