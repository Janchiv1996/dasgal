export default [
  { type: 'predict', ask: 'Хоёр Cl атом тус бүр 7 гадаад электронтой. Хэрхэн 8-тай болох вэ?', hint: 'Дундах цэгүүд: дундын хос электрон _(shared pair)_.',
    options: [{ label: '1 хос хуваалцана', scene: { kind: 'pair', a: 'Cl', b: 'Cl', shared: 1, la: 3, lb: 3 } }, { label: '2 хос хуваалцана', scene: { kind: 'pair', a: 'Cl', b: 'Cl', shared: 2, la: 3, lb: 3 } }], right: 0,
    ok: 'Тус бүр 6 өөрийн, 2 дундын: нийт 8 электрон.', no: '2 хос хуваалцвал тус бүр 10 электронтой болно.' },
  { type: 'explore', ask: 'Азотын атом 5 гадаад электронтой. N₂-ын холбоог гарга.', start: { b: 1 },
    sliders: [{ key: 'b', mn: 'Дундын хос', en: 'shared pairs', min: 1, max: 4, step: 1 }], scene: x => ({ kind: 'pair', a: 'N', b: 'N', shared: x.b, la: x.b > 3 ? 0 : 5 - x.b > 3 ? 2 : 1, lb: x.b > 3 ? 0 : 5 - x.b > 3 ? 2 : 1 }),
    readout: x => `N атом бүрд 5 + ${x.b} = **${5 + x.b} электрон**`, unit: 'гадаад давхраанд',
    hit: x => x.b === 3, same: () => 1, need: 1, tell: x => (x.b < 3 ? '8 хүрэхгүй байна.' : '8-аас их болсон.'), ok: 'Гуравласан холбоо N≡N. Маш бат бөх тул азот урвалд муу ордог.' },
  { type: 'link', ask: 'Усыг буцалгав. Молекул доторх O–H холбоо юу болох вэ?', before: { kind: 'hbond', on: true }, after: { kind: 'hbond', on: false },
    chain: [{ mn: 'Энерги', en: 'energy', before: 'бага', after: 'их', note: 'халаасан', hot: true }, { mn: 'Молекул хоорондын хүч', en: 'forces between', before: 'үйлчилнэ', after: 'давагдсан', note: 'молекулууд салсан', hot: true }, { mn: 'O–H холбоо', en: 'covalent bond', before: 'бүтэн', after: 'бүтэн', note: 'хэвээр' }, { mn: 'Бодис', en: 'substance', before: 'H₂O', after: 'H₂O', note: 'хэвээр' }],
    options: ['Тасарна', 'Хэвээр үлдэнэ', 'Сулрана'], right: 1, ok: 'Уур ч гэсэн H₂O. Молекулууд л бие биеэсээ салсан.', no: 'Уур бас H₂O молекулаас тогтоно. Ковалентын холбоо тасраагүй.' },
  { type: 'solve', kind: 'props', seed: 1002 },
];
