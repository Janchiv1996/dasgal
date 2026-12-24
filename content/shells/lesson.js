export default [
  { type: 'predict', ask: 'Аль атом урвалд идэвхтэй орох вэ?', hint: 'Гадаад давхрааг _(outer shell)_ хар.',
    options: [{ label: 'Na', scene: { kind: 'shells', list: [2, 8, 1], name: 'Na' } }, { label: 'Ne', scene: { kind: 'shells', list: [2, 8], name: 'Ne' } }], right: 0,
    ok: 'Na-ийн гадаад давхраанд ганц электрон бий. Амархан алдана.', no: 'Ne-ийн гадаад давхраа 8 электроноор дүүрсэн. Урвалд ордоггүй.' },
  { type: 'explore', ask: 'Хлор _(Cl, 17 электрон)_-ыг угсар.', start: { a: 1, b: 4, c: 2 },
    sliders: [{ key: 'a', mn: '1-р давхраа', en: 'first shell', min: 1, max: 2, step: 1 }, { key: 'b', mn: '2-р давхраа', en: 'second shell', min: 1, max: 8, step: 1 }, { key: 'c', mn: '3-р давхраа', en: 'third shell', min: 1, max: 8, step: 1 }],
    scene: x => ({ kind: 'shells', list: [x.a, x.b, x.c], name: 'Cl' }), readout: x => `${x.a}, ${x.b}, ${x.c}: нийт **${x.a + x.b + x.c}**`, unit: 'электрон',
    hit: x => x.a === 2 && x.b === 8 && x.c === 7, same: () => 1, need: 1, tell: x => (x.a < 2 ? '1-р давхраа эхэлж дүүрнэ, 2 электрон.' : x.b < 8 ? '2-р давхрааг 8 болтол дүүргэ.' : x.c < 7 ? 'Электрон дутуу байна.' : 'Электрон илүү байна.'),
    ok: '2, 8, 7. Гадаад давхраанд 7 электрон тул VIIA бүлэг.' },
  { type: 'link', ask: 'Натри 1 электрон алдав. Давхрааны тоо нь хэрхэн өөрчлөгдөх вэ?', before: { kind: 'shells', list: [2, 8, 1], name: 'Na' }, after: { kind: 'shells', list: [2, 8], name: 'Na⁺' },
    chain: [{ mn: 'Протон', en: 'protons', before: '11', after: '11', note: 'хэвээр' }, { mn: 'Электрон', en: 'electrons', before: '11', after: '10', note: '1-ээр бага', hot: true }, { mn: 'Цэнэг', en: 'charge', before: '0', after: '+1', note: 'эерэг ион', hot: true }, { mn: 'Гадаад давхраа', en: 'outer shell', before: '1', after: '8', note: 'батжилтай', hot: true }],
    options: ['3-аас 2 болно', 'Өөрчлөгдөхгүй', '4 болно'], right: 0, ok: 'Гурав дахь давхраа хоосорно. Na⁺ неоны адил 2, 8 болно.', no: 'Гурав дахь давхраанд ганц электрон байсан. Тэр явахад давхраа алга болно.' },
  { type: 'solve', kind: 'place', seed: 1002 },
];
