const M = [['Mg', '2.71 В'], ['Zn', '1.10 В'], ['Fe', '0.78 В'], ['Ni', '0.59 В']];
export default [
  { type: 'predict', ask: 'Zn–Cu хэлхээнд электрон аль электродоос гарах вэ?', hint: 'Zn нь Cu-аас идэвхтэй.', options: [{ label: 'Zn-ээс', scene: { kind: 'jump', n: 2, a: 'Zn', b: 'Cu' } }, { label: 'Cu-аас', scene: { kind: 'jump', n: 2, a: 'Cu', b: 'Zn' } }], right: 0, ok: 'Zn исэлдэнэ: анод. Электрон утсаар Cu руу урсана.', no: 'Идэвх муутай Cu электрон авна. Zn өгнө.' },
  { type: 'clip', clip: 'cell', ask: 'Цахилгаан гүйдэл хаанаас гарах вэ?', ok: 'Zn электрон өгч, Cu²⁺ авна. Электрон утсаар урсахыг гүйдэл гэнэ.' },
  { type: 'explore', ask: 'Cu-тай хослоход хамгийн их хүчдэл өгөх металлыг ол.', start: { i: 3 }, sliders: [{ key: 'i', mn: 'Анодын металл', en: 'anode metal', min: 1, max: 4, step: 1 }], scene: x => ({ kind: 'cellpair', a: M[x.i - 1][0], b: 'Cu', v: M[x.i - 1][1] }), readout: x => `${M[x.i - 1][0]}–Cu: **${M[x.i - 1][1]}**`, unit: 'стандарт хүчдэл _(standard potential)_', hit: x => x.i === 1, same: () => 1, need: 1, tell: () => 'Илүү идэвхтэй металл бий.', ok: 'Идэвхийн зөрүү их байх тусам хүчдэл их.' },
  { type: 'link', ask: 'Хэлхээг удаан ажиллуулав. Цайрын электрод юу болох вэ?', before: { kind: 'cellpair', a: 'Zn', b: 'Cu', v: '1.10 В' }, after: { kind: 'cellpair', a: 'Zn', b: 'Cu', v: '0 В' },
    chain: [{ mn: 'Zn электрод', en: 'zinc', before: 'том', after: 'жижиг', note: 'ууссан', hot: true }, { mn: '[Cu²⁺]', en: 'copper ion', before: '1.0', after: '0', note: 'зарцуулагдсан', hot: true }, { mn: '[SO₄²⁻]', en: 'sulfate', before: '1.0', after: '1.0', note: 'хэвээр' }, { mn: 'Хүчдэл', en: 'voltage', before: '1.10', after: '0', note: 'тэнцвэр', hot: true }],
    options: ['Томорно', 'Уусаж жижгэрнэ', 'Хэвээр'], right: 1, ok: 'Zn → Zn²⁺ + 2e⁻. Урвал тэнцвэрт ороход зай дуусна.', no: 'Анодын металл исэлдэж ион болон уусна.' },
  { type: 'solve', kind: 'emf', seed: 1003 },
];
