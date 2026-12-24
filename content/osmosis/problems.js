// Osmosis: direction of water, change of mass in %, reading the isotonic concentration, what cells do
import { concept } from '../concept.js';
import { fmt } from '../../js/core/num.js';

const s = (mn, en, text) => [mn, en, text];
const IN = 'Эс рүү', OUT = 'Эсээс гадагш', NO = 'Эзлэхүүн өөрчлөгдөхгүй';
const LEVELS = [0, 0.2, 0.4, 0.6, 0.8];

export default {
  direction: {
    level: 1, mistakes: ['reversed', 'both', 'stopped'],
    make(r) {
      const inside = r.pick([0.2, 0.3, 0.4, 0.5]), outside = r.pick([0.1, 0.15, 0.6, 0.7, 0.8, 0.9]), into = outside < inside;
      return {
        ask: `Эсийн доторх концентрац ${fmt(inside)} моль/дм³, гаднах уусмалынх ${fmt(outside)} моль/дм³. Ус осмосоор аль зүгт шилжих вэ?`,
        answer: into ? IN : OUT, wrong: { reversed: into ? OUT : IN, both: 'Хоёр тийш тэнцүү', stopped: 'Ус шилжихгүй' },
        steps: [
          { mn: 'Харьцуулах', en: 'compare', text: `дотор [b:${fmt(inside)}], гадна [r:${fmt(outside)}]` },
          { mn: 'Дүрэм', en: 'rule', text: 'Ус бага концентрацтай хэсгээс их концентрацтай хэсэг рүү шилжинэ' },
          { mn: 'Чиглэл', en: 'direction', text: `${into ? 'Гадна бага, дотор их' : 'Дотор бага, гадна их'}: **${(into ? IN : OUT).toLowerCase()}**` }],
      };
    },
  },

  cells: concept(2, [
    { ask: 'Цусны улаан эсийг цэвэр усанд хийв. Эс яах вэ?', right: 'Хавдаж хагарна', wrong: { reversed: 'Үрчийнэ', wall: 'Хавдах ч хагарахгүй', stopped: NO },
      steps: [s('Гадна', 'outside', 'Цэвэр ус, концентрац бага'), s('Ус', 'water', 'Эс рүү орно'), s('Амьтны эс', 'animal cell', 'Эсийн ханагүй тул **хавдаж хагарна**')] },
    { ask: 'Ургамлын эсийг цэвэр усанд хийв. Эс яах вэ?', right: 'Хавдах ч хагарахгүй', wrong: { wall: 'Хавдаж хагарна', reversed: 'Плазмолиз явагдана', stopped: NO },
      steps: [s('Ус', 'water', 'Вакуоль руу орно'), s('Тургорын даралт', 'turgor pressure', 'Ихэснэ'), s('Эсийн хана', 'cell wall', 'Бат бөх тул **эс хагарахгүй**')] },
    { ask: 'Ургамлын эсийг өндөр концентрацтай сахарозын уусмалд хийв. Эс яах вэ?', right: 'Плазмолиз явагдана', wrong: { reversed: 'Тургорын даралт ихэснэ', wall: 'Эсийн хана хагарна', stopped: NO },
      steps: [s('Гадна', 'outside', 'Концентрац их, гипертоник уусмал'), s('Ус', 'water', 'Эсээс гадагш гарна'), s('Плазмолиз', 'plasmolysis', '**Протопласт эсийн хананаас хөндийрнө**')] },
    { ask: 'Цусны улаан эсийг 3.5 % NaCl-ийн уусмалд хийв. Эс яах вэ?', right: 'Үрчийнэ', wrong: { reversed: 'Хавдаж хагарна', wall: 'Эсийн хананаас хөндийрнө', stopped: NO },
      steps: [s('Гадна', 'outside', '3.5 %, эсийн доторхоос их'), s('Ус', 'water', 'Эсээс гадагш гарна'), s('Амьтны эс', 'animal cell', '**Үрчийнэ**, эсийн ханагүй')] },
    { ask: 'Цусны улаан эсийг 0.9 % NaCl-ийн уусмалд хийв. Эс яах вэ?', right: NO, wrong: { reversed: ['Хавдаж хагарна', 'Үрчийнэ'], wall: 'Плазмолиз явагдана' },
      steps: [s('Гадна', 'outside', '0.9 %, эсийн доторхтой тэнцүү'), s('Изотоник уусмал', 'isotonic', 'Орох ба гарах ус тэнцүү'), s('Үр дүн', 'result', '**Эзлэхүүн хэвээр**')] },
  ]),

  percent: {
    level: 2, signed: true, mistakes: ['sign', 'grams', 'final'],
    make(r) {
      const m1 = r.pick([2, 2.5, 4, 5, 8]), p = r.pick([-20, -15, -12, -8, 6, 8, 12, 15, 20]), m2 = m1 * (1 + p / 100), d = m2 - m1;
      return {
        ask: `Төмсний хэрчмийн масс ${m1.toFixed(2)} г байснаа уусмалд хийсний дараа ${m2.toFixed(2)} г болов. Массын өөрчлөлтийг _(change in mass)_ хувиар ол.`,
        unit: '%', answer: p, wrong: { sign: -p, grams: d, final: +(d / m2 * 100).toFixed(1) },
        steps: [
          { mn: 'Өөрчлөлт', en: 'change', text: `${m2.toFixed(2)} − ${m1.toFixed(2)} = [r:${fmt(+d.toFixed(3))} г]` },
          { mn: 'Хувь', en: 'percentage', text: `{${fmt(+d.toFixed(3))}|[b:${m1.toFixed(2)}]} · 100 = **${fmt(p)} %**` },
          { mn: 'Утга', en: 'meaning', text: p > 0 ? 'Эерэг: ус эс рүү орсон' : 'Сөрөг: ус эсээс гарсан' }],
      };
    },
  },

  isotonic: {
    level: 3, mistakes: ['gain', 'loss', 'zero'],
    make(r) {
      const at = r.pick([1, 2]), drop = r.pick([6, 7, 8, 9]), off = r.pick([2, 3, 4]);
      const change = LEVELS.map((_, i) => (at - i) * drop + off), range = i => `${LEVELS[i]} ба ${LEVELS[i + 1]}`, sign = x => (x > 0 ? '+' : '') + fmt(x);
      return {
        ask: 'Төмсний хэрчмийг таван уусмалд хийв. Эсийн шингэнтэй изотоник _(isotonic)_ концентрац аль хоёрын хооронд байна вэ?',
        given: LEVELS.map((c, i) => `${c} моль/дм³: ${sign(change[i])} %`).join(',  '),
        answer: range(at), wrong: at === 1 ? { gain: range(0), loss: range(3), zero: range(2) } : { gain: range(0), loss: range(3), zero: range(1) },
        steps: [
          { mn: 'Изотоник уусмал', en: 'isotonic solution', text: 'Масс өөрчлөгдөхгүй, 0 %' },
          { mn: 'Тэмдэг солигдох', en: 'change of sign', text: `[b:${sign(change[at])} %] → [r:${sign(change[at + 1])} %]` },
          { mn: 'Концентрац', en: 'concentration', text: `**${range(at)}** моль/дм³-ийн хооронд` }],
      };
    },
  },
};
