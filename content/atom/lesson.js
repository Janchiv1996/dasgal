export default [
  { type: 'predict', ask: 'Аль нь C-12-ын изотоп _(isotope)_ вэ?', hint: 'Улаан: протон. Саарал: нейтрон. C-12: 6 протон, 6 нейтрон.',
    options: [{ label: '6 протон, 8 нейтрон', scene: { kind: 'nucleus', p: 6, n: 8 } }, { label: '7 протон, 7 нейтрон', scene: { kind: 'nucleus', p: 7, n: 7 } }], right: 0,
    ok: 'Протон 6 тул нүүрстөрөгч. Энэ бол C-14 изотоп.', no: '7 протонтой атом бол азот. Элементийг протоны тоо тодорхойлно.' },
  { type: 'explore', ask: 'Na⁺ ионы жижиг хэсгүүдийг угсар: дэс дугаар 11, массын тоо 23.', start: { p: 10, n: 10, e: 11 },
    sliders: [{ key: 'p', mn: 'Протон', en: 'protons', min: 9, max: 13, step: 1 }, { key: 'n', mn: 'Нейтрон', en: 'neutrons', min: 9, max: 14, step: 1 }, { key: 'e', mn: 'Электрон', en: 'electrons', min: 9, max: 13, step: 1 }],
    scene: x => ({ kind: 'nucleus', p: x.p, n: x.n, e: x.e }), readout: x => `[r:p ${x.p}], n ${x.n}, [b:e ${x.e}]: масс **${x.p + x.n}**, цэнэг **${x.p === x.e ? '0' : (x.p > x.e ? '+' : '−') + Math.abs(x.p - x.e)}**`, unit: 'массын тоо ба цэнэг',
    hit: x => x.p === 11 && x.n === 12 && x.e === 10, same: () => 1, need: 1, tell: x => (x.p !== 11 ? 'Натрийн протон 11 байна.' : x.n !== 12 ? 'Массын тоо 23 болох ёстой.' : 'Цэнэг +1 болох ёстой.'),
    ok: '11 протон, 12 нейтрон, 10 электрон. Нэг электрон алдаж Na⁺ болсон.' },
  { type: 'link', ask: 'Хлорын атомд 2 нейтрон нэмэв. Элемент нь өөрчлөгдөх үү?', before: { kind: 'nucleus', p: 17, n: 18 }, after: { kind: 'nucleus', p: 17, n: 20 },
    chain: [{ mn: 'Протон', en: 'protons', before: '17', after: '17', note: 'хэвээр' }, { mn: 'Нейтрон', en: 'neutrons', before: '18', after: '20', note: '2-оор их', hot: true }, { mn: 'Массын тоо', en: 'mass number', before: '35', after: '37', note: '2-оор их', hot: true }, { mn: 'Электрон', en: 'electrons', before: '17', after: '17', note: 'хэвээр' }],
    options: ['Өөр элемент болно', 'Ион болно', 'Хлор хэвээр, изотоп'], right: 2, ok: 'Протон 17 хэвээр тул хлор. Масс нь өөр: Cl-37.', no: 'Протон, электроны тоо өөрчлөгдөөгүй. Хлорын өөр изотоп болно.' },
  { type: 'solve', kind: 'ions', seed: 1004 },
];
