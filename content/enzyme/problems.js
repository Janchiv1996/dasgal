// Enzymes. match and heat are written questions, optimum makes a new data row every time
import { concept } from '../concept.js';

const step = (mn, en, text) => [mn, en, text];
const PAIRS = [
  ['Амилаза', 'Цардуул', 'Мальтоз', ['Уураг', 'Өөх тос']],
  ['Пепсин', 'Уураг', 'Амин хүчил', ['Цардуул', 'Өөх тос']],
  ['Липаза', 'Өөх тос', 'Тосны хүчил', ['Уураг', 'Цардуул']],
  ['Мальтаза', 'Мальтоз', 'Глюкоз', ['Уураг', 'Өөх тос']],
  ['Каталаза', 'Устөрөгчийн хэт исэл', 'Хүчилтөрөгч', ['Цардуул', 'Уураг']],
];
const SETS = [
  { of: 'Амилаза', at: [10, 20, 30, 40, 50], unit: ' °C', name: 'температур', en: 'optimum temperature' },
  { of: 'Каталаза', at: [5, 15, 25, 35, 45], unit: ' °C', name: 'температур', en: 'optimum temperature' },
  { of: 'Халуун рашааны бактерийн энзим', at: [40, 50, 60, 70, 80], unit: ' °C', name: 'температур', en: 'optimum temperature' },
  { of: 'Пепсин', at: [1, 2, 3, 4, 5], unit: '', name: 'pH', en: 'optimum pH', flip: true },
];

export default {
  match: concept(1, PAIRS.map(([e, s, p, other]) => ({
    ask: `${e} _(enzyme)_ аль бодисыг задлах вэ?`, right: s, wrong: { product: p, other },
    steps: [step('Субстрат', 'substrate', `${e} → ${s}`), step('Бүтээгдэхүүн', 'product', p), step('Өвөрмөц чанар', 'specificity', 'Идэвхтэй төвд **зөвхөн нэг субстрат** таарна')],
  }))),

  optimum: {
    level: 2, mistakes: ['slowest', 'edge', 'middle'],
    make(r) {
      const s = r.pick(SETS), slow = 200 + 10 * Math.floor(r.next() * 10), best = 25 + 5 * Math.floor(r.next() * 4);
      const mid = best + 40 + 5 * Math.floor(r.next() * 4), next = best + 60 + 5 * Math.floor(r.next() * 4), near = slow - 70;
      const times = s.flip ? [next, best, mid, near, slow] : [slow, near, mid, best, next], [opt, late, end] = s.flip ? [1, 4, 0] : [3, 0, 4];
      const show = i => (s.unit ? '' : 'pH ') + s.at[i] + s.unit;
      return {
        ask: `${s.of}. Субстрат бүрэн задрах хугацааг _(time)_ хэмжив. Оптимал ${s.name} _(optimum)_ аль нь вэ?`,
        given: s.at.map((_, i) => `${show(i)}: ${times[i]} с`).join(',  '),
        answer: show(opt), wrong: { slowest: show(late), edge: show(end), middle: show(2) },
        steps: [
          { mn: 'Хамгийн богино хугацаа', en: 'shortest time', text: `[r:${times[opt]} с]` },
          { mn: 'Хугацаа ба хурд', en: 'time and rate', text: 'Хугацаа богино бол урвалын хурд их' },
          { mn: 'Оптимал ' + s.name, en: s.en, text: `**${show(opt)}**` }],
      };
    },
  },

  heat: concept(3, [
    { ask: 'Амилазыг 90 °C-т халаагаад 37 °C-т хөргөв. Цардуул дээр нэмэхэд юу болох вэ?', right: 'Цардуул задрахгүй',
      wrong: { recover: 'Энзим сэргэж, цардуул задарна', faster: 'Цардуул улам хурдан задарна', eaten: 'Энзим зарцуулагдаж дуусна' },
      steps: [step('90 °C', 'heating', 'Уургийн хэлбэр өөрчлөгдөнө, денатураци _(denaturation)_'), step('Идэвхтэй төв', 'active site', 'Субстрат таарахаа болино'), step('Хөргөх', 'cooling', '**Хэлбэр буцаж сэргэхгүй**')] },
    { ask: 'Амилазыг 0 °C-т байлгаад 37 °C болгов. Цардуул дээр нэмэхэд юу болох вэ?', right: 'Цардуул задарна',
      wrong: { cold: ['Цардуул задрахгүй, энзим эвдэрсэн', 'Энзим цардуул болж хувирна'], eaten: 'Энзим зарцуулагдаж дуусна' },
      steps: [step('0 °C', 'cooling', 'Жижиг хэсгүүд удаан хөдөлнө, мөргөлдөөн цөөн'), step('Идэвхтэй төв', 'active site', 'Хэлбэр хэвээр'), step('37 °C', 'warming', '**Урвалын хурд сэргэнэ**')] },
    { ask: 'Энзим нэг субстратыг задласны дараа яах вэ?', right: 'Дараагийн субстраттай холбогдоно',
      wrong: { eaten: ['Зарцуулагдаж дуусна', 'Бүтээгдэхүүн болж хувирна'], recover: 'Денатурацид орно' },
      steps: [step('Катализатор', 'catalyst', 'Энзим урвалыг хурдасгана, өөрөө өөрчлөгдөхгүй'), step('Бүтээгдэхүүн', 'product', 'Идэвхтэй төвөөс сална'), step('Дахин', 'again', '**Чөлөөтэй төвд дараагийн субстрат орно**')] },
    { ask: 'Субстратын концентрацыг нэмсээр байв. Урвалын хурд нэг хэсгээс цааш яагаад ихсэхгүй вэ?', right: 'Бүх идэвхтэй төв эзлэгдсэн',
      wrong: { recover: 'Энзим денатурацид орсон', eaten: 'Энзим зарцуулагдаж дууссан', faster: 'Субстрат дууссан' },
      steps: [step('Эхэнд', 'at first', 'Чөлөөтэй идэвхтэй төв олон, хурд ихэснэ'), step('Дараа нь', 'later', 'Идэвхтэй төв бүр ажиллаж байна'), step('Хурд', 'rate', '**Тогтмол болно, энзим нэмбэл дахин ихэснэ**')] },
  ]),
};
