// Lesson: molar concentration. Step types live in js/steps/: predict, explore, link, solve
// scene: a drawing from js/ui/scenes.js with its numbers. beaker: n = dots, v = % of 1 dm3
export default [
  {
    type: 'predict',
    ask: 'Хоёр уусмалд _(solution)_ ижил хэмжээний CuSO₄ ууссан. Алийнх нь концентрац _(concentration)_ их вэ?',
    hint: '1 цэг = 0.01 моль _(mole)_',
    options: [{ label: 'A', scene: { kind: 'beaker', n: 10, v: 100 } }, { label: 'B', scene: { kind: 'beaker', n: 10, v: 50 } }],
    right: 1,
    ok: 'Цэгийн тоо ижил, B-д бага эзлэхүүнд багтсан.',
    no: 'Цэгийн тоо ижил ч A-д том эзлэхүүнд тархсан.',
  },
  {
    type: 'explore',
    ask: '0.20 моль/дм³ концентрацтай уусмалыг хоёр өөр аргаар гарга.',
    start: { n: 20, v: 50 },
    sliders: [
      { key: 'n', mn: 'Бодисын тоо хэмжээ n, моль', en: 'amount of substance', min: 5, max: 30, step: 5, show: v => (v / 100).toFixed(2) },
      { key: 'v', mn: 'Эзлэхүүн V, дм³', en: 'volume', min: 25, max: 100, step: 25, show: v => (v / 100).toFixed(2) },
    ],
    scene: x => ({ kind: 'beaker', n: x.n, v: x.v }),
    readout: x => `c = {[r:${(x.n / 100).toFixed(2)}]|[b:${(x.v / 100).toFixed(2)}]} = **${(x.n / x.v).toFixed(2)}**`,
    unit: 'моль/дм³',
    hit: x => x.n * 5 === x.v,      // is this one of the wanted answers
    same: x => x.v,                 // two hits with the same value count once
    need: 2,
    tell: x => (x.n * 5 > x.v ? 'Концентрац их байна.' : 'Концентрац бага байна.'),
    more: 'Нэг аргыг оллоо. Өөр эзлэхүүнтэй уусмал гарга.',
    ok: 'n ба V ижил дахин өөрчлөгдвөл концентрац хэвээр үлдэнэ.',
  },
  {
    type: 'link',
    ask: 'Ус нэмж эзлэхүүнийг _(volume)_ 2 дахин ихэсгэв. Концентрац хэрхэн өөрчлөгдөх вэ?',
    before: { kind: 'beaker', n: 10, v: 50 }, after: { kind: 'beaker', n: 10, v: 100 },
    chain: [
      { mn: 'Масс', en: 'mass', before: '16 г', after: '16 г', note: 'хэвээр' },
      { mn: 'Моль', en: 'mole', before: '0.10 моль', after: '0.10 моль', note: 'хэвээр' },
      { mn: 'Эзлэхүүн', en: 'volume', before: '0.50 дм³', after: '1.00 дм³', note: '2 дахин их', hot: true },
      { mn: 'Концентрац', en: 'concentration', before: '0.20', after: '0.10', note: '2 дахин бага', hot: true },
    ],
    options: ['2 дахин ихэснэ', 'Өөрчлөгдөхгүй', '2 дахин буурна'], right: 2,
    ok: 'Моль хэвээр, эзлэхүүн 2 дахин ихэссэн. Тиймээс концентрац 2 дахин буурна.',
    no: 'Моль хэвээр, эзлэхүүн 2 дахин ихэссэн. Тиймээс концентрац 2 дахин буурна.',
  },
  { type: 'solve', kind: 'prepare', seed: 1001 },
];
