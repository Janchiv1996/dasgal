// Lesson: limiting reagent. scene sets: h = H2, o = O2 molecules; full 2 H2 + 1 O2 sets get a green frame
export default [
  {
    type: 'predict',
    ask: '2H₂ + O₂ → 2H₂O. Аль саванд ус олон үүсэх вэ?',
    hint: 'Улаан: H₂. Хөх: O₂.',
    options: [{ label: 'A', scene: { kind: 'sets', h: 8, o: 1, plain: true } }, { label: 'B', scene: { kind: 'sets', h: 4, o: 2, plain: true } }],
    right: 1,
    ok: 'B-д хоёр O₂ байна. A-д H₂ олон ч O₂ нэгхэн.',
    no: 'A-д H₂ олон ч O₂ нэгхэн. O₂ дуусмагц урвал зогсоно.',
  },
  {
    type: 'explore',
    ask: 'Юу ч илүүдэхгүй харьцааг хоёр өөр аргаар гарга.',
    start: { h: 3, o: 3 },
    sliders: [
      { key: 'h', mn: 'H₂ молекул', en: 'hydrogen', min: 1, max: 8, step: 1 },
      { key: 'o', mn: 'O₂ молекул', en: 'oxygen', min: 1, max: 4, step: 1 }],
    scene: x => ({ kind: 'sets', h: x.h, o: x.o }),
    readout: x => { const k = Math.min(Math.floor(x.h / 2), x.o); return `H₂O: **${2 * k}**,  үлдэгдэл: [r:${x.h - 2 * k} H₂], [b:${x.o - k} O₂]`; },
    unit: 'молекул _(molecule)_',
    hit: x => x.h === 2 * x.o, same: x => x.o, need: 2,
    tell: x => (x.h > 2 * x.o ? 'H₂ илүүдэж байна. O₂ хязгаарлагч.' : 'O₂ илүүдэж байна. H₂ хязгаарлагч.'),
    more: 'Нэг аргыг оллоо. O₂-ийн тоог өөрчилж дахин гарга.',
    ok: 'H₂ : O₂ = 2 : 1 үед л хоёулаа бүрэн дуусна.',
  },
  {
    type: 'link',
    ask: '5 моль H₂, 2 моль O₂ байв. H₂-ийг 8 моль болгов. Усны хэмжээ хэрхэн өөрчлөгдөх вэ?',
    before: { kind: 'sets', h: 5, o: 2 }, after: { kind: 'sets', h: 8, o: 2 },
    chain: [
      { mn: 'H₂', en: 'hydrogen', before: '5 моль', after: '8 моль', note: 'ихэссэн', hot: true },
      { mn: 'Хязгаарлагч', en: 'limiting', before: 'O₂', after: 'O₂', note: 'хэвээр' },
      { mn: 'H₂O', en: 'water', before: '4 моль', after: '4 моль', note: 'хэвээр' },
      { mn: 'Илүүдэл H₂', en: 'excess', before: '1 моль', after: '4 моль', note: 'ихэссэн', hot: true }],
    options: ['Ихэснэ', 'Өөрчлөгдөхгүй', 'Буурна'], right: 1,
    ok: 'Хязгаарлагч урвалж O₂ хэвээр тул ус нэмэгдэхгүй.',
    no: 'Хязгаарлагч урвалж O₂ хэвээр, 2 моль. Нэмсэн H₂ илүүдэж үлдэнэ.',
  },
  { type: 'solve', kind: 'product', seed: 1005 },
];
