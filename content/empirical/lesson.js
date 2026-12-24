// Lesson: empirical formula. scene mix: a red and b blue atoms, grouped by the simplest ratio
export default [
  {
    type: 'predict',
    ask: 'Аль хайрцагт улаан ба хөх атомын харьцаа _(ratio)_ 1 : 2 байна вэ?',
    hint: 'Улаан: C атом. Хөх: H атом.',
    options: [{ label: 'A', scene: { kind: 'mix', a: 4, b: 6 } }, { label: 'B', scene: { kind: 'mix', a: 3, b: 6 } }],
    right: 1,
    ok: '3 : 6 = 1 : 2. Эмпирик томьёо CH₂.',
    no: 'A-д 4 : 6 = 2 : 3 байна.',
  },
  {
    type: 'explore',
    ask: 'Fe₂O₃ томьёонд тохирох атомын тоог хоёр өөр аргаар гарга.',
    start: { a: 1, b: 1 },
    sliders: [
      { key: 'a', mn: 'Fe атомын тоо', en: 'iron atoms', min: 1, max: 6, step: 1 },
      { key: 'b', mn: 'O атомын тоо', en: 'oxygen atoms', min: 1, max: 9, step: 1 }],
    scene: x => ({ kind: 'mix', a: x.a, b: x.b }),
    readout: x => `[r:Fe] : [b:O] = **${x.a} : ${x.b}**`,
    unit: 'атомын тоо',
    hit: x => x.a * 3 === x.b * 2, same: x => x.a, need: 2,
    tell: x => (x.a * 3 > x.b * 2 ? 'Fe атом олон байна.' : 'O атом олон байна.'),
    more: 'Нэг аргыг оллоо. Атомын тоог өөрчилж дахин 2 : 3 гарга.',
    ok: '2 : 3, 4 : 6, 6 : 9 бүгд ижил харьцаа. Эмпирик томьёо Fe₂O₃ хэвээр.',
  },
  {
    type: 'link',
    ask: 'Fe₂O₃-ийн дээжийг _(sample)_ 2 дахин томруулав. Эмпирик томьёо хэрхэн өөрчлөгдөх вэ?',
    before: { kind: 'mix', a: 2, b: 3 }, after: { kind: 'mix', a: 4, b: 6 },
    chain: [
      { mn: 'Масс', en: 'mass', before: '16 г', after: '32 г', note: '2 дахин их', hot: true },
      { mn: 'n(Fe)', en: 'moles of Fe', before: '0.20', after: '0.40', note: '2 дахин их', hot: true },
      { mn: 'n(O)', en: 'moles of O', before: '0.30', after: '0.60', note: '2 дахин их', hot: true },
      { mn: 'Харьцаа', en: 'ratio', before: '2 : 3', after: '2 : 3', note: 'хэвээр' }],
    options: ['Fe₄O₆ болно', 'Өөрчлөгдөхгүй', 'FeO болно'], right: 1,
    ok: 'Хоёр элементийн моль ижил дахин ихэссэн тул харьцаа хэвээр.',
    no: 'Хоёр элементийн моль ижил дахин ихэссэн тул харьцаа хэвээр, 2 : 3.',
  },
  { type: 'solve', kind: 'masses', seed: 1002 },
];
