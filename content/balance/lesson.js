export default [
  { type: 'predict', ask: 'H₂ + O₂ → H₂O. Хоёр талын O атом тэнцүү юу?', hint: 'Улаан: зүүн тал. Хөх: баруун тал.',
    options: [{ label: 'Тэнцүү', scene: { kind: 'balance', l: 2, r: 2 } }, { label: 'Тэнцүү биш', scene: { kind: 'balance', l: 2, r: 1 } }], right: 1,
    ok: 'Зүүн талд 2 O, баруун талд 1 O атом.', no: 'O₂-д 2 атом, H₂O-д 1 атом байна.' },
  { type: 'clip', clip: 'water', ask: 'Урвалын үед атомууд яах вэ?', ok: 'Атом алга болохгүй, шинээр үүсэхгүй. Тиймээс тэнцүүлнэ.' },
  { type: 'explore', ask: 'N₂ + ?H₂ → ?NH₃. H атомыг тэнцүүл.', start: { a: 1, b: 2 },
    sliders: [{ key: 'a', mn: 'H₂-ын коэффициент', en: 'coefficient of H₂', min: 1, max: 5, step: 1 }, { key: 'b', mn: 'NH₃-ын коэффициент', en: 'coefficient of NH₃', min: 1, max: 4, step: 1 }],
    scene: x => ({ kind: 'balance', l: x.a * 2, r: x.b * 3 }), readout: x => `H: [r:${x.a} · 2 = ${x.a * 2}],  [b:${x.b} · 3 = ${x.b * 3}]`, unit: 'N: зүүн 2, баруун талынх NH₃-ын коэффициенттэй тэнцүү',
    hit: x => x.a === 3 && x.b === 2, same: () => 1, need: 1, tell: x => (x.b !== 2 ? 'N атом тэнцээгүй. Зүүн талд 2 N бий.' : 'H атом тэнцээгүй.'), ok: 'N₂ + 3H₂ → 2NH₃. N: 2 = 2, H: 6 = 6' },
  { type: 'link', ask: 'Бүх коэффициентийг 2 дахин ихэсгэв. Тэгшитгэл тэнцсэн хэвээр үү?', before: { kind: 'balance', l: 4, r: 4 }, after: { kind: 'balance', l: 8, r: 8 },
    chain: [{ mn: 'Урвалж', en: 'reactants', before: '2H₂ + O₂', after: '4H₂ + 2O₂', note: '2 дахин их', hot: true }, { mn: 'Бүтээгдэхүүн', en: 'product', before: '2H₂O', after: '4H₂O', note: '2 дахин их', hot: true }, { mn: 'Харьцаа', en: 'ratio', before: '2 : 1 : 2', after: '2 : 1 : 2', note: 'хэвээр' }, { mn: 'Бичих хэлбэр', en: 'how to write', before: 'зөв', after: 'хураана', note: 'хамгийн бага тоо', hot: true }],
    options: ['Тэнцсэн хэвээр', 'Тэнцэхгүй', 'Өөр урвал болно'], right: 0, ok: 'Харьцаа хэвээр. Гэхдээ хамгийн бага бүхэл тоогоор бичнэ.', no: 'Хоёр тал ижил дахин ихэссэн тул тэнцсэн хэвээр. Харин хурааж бичнэ.' },
  { type: 'solve', kind: 'hard', seed: 1003 },
];
