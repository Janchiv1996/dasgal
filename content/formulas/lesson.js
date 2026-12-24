export default [
  { type: 'predict', ask: 'Al³⁺ ба O²⁻ ион нийлэв. Аль нь саармаг нэгдэл вэ?', hint: 'Доорх зурвас нийт цэнэгийг харьцуулна.',
    options: [{ label: 'AlO', scene: { kind: 'ions', a: 'Al', p: 3, b: 'O', q: 2, na: 1, nb: 1 } }, { label: 'Al₂O₃', scene: { kind: 'ions', a: 'Al', p: 3, b: 'O', q: 2, na: 2, nb: 3 } }], right: 1,
    ok: '2 · 3 = 3 · 2. Цэнэгүүд тэнцсэн.', no: '+3 ба −2 тэнцэхгүй байна.' },
  { type: 'explore', ask: 'Ca²⁺ ба PO₄³⁻ ионы томьёог зохио.', start: { a: 1, b: 1 },
    sliders: [{ key: 'a', mn: 'Ca²⁺ ионы тоо', en: 'calcium ions', min: 1, max: 4, step: 1 }, { key: 'b', mn: 'PO₄³⁻ ионы тоо', en: 'phosphate ions', min: 1, max: 4, step: 1 }],
    scene: x => ({ kind: 'ions', a: 'Ca', p: 2, b: 'P', q: 3, na: x.a, nb: x.b }), readout: x => `[r:${x.a} · 2 = +${x.a * 2}],  [b:${x.b} · 3 = −${x.b * 3}]`, unit: 'цэнэгийн нийлбэр _(total charge)_. P бөмбөлөг: PO₄³⁻',
    hit: x => x.a === 3 && x.b === 2, same: () => 1, need: 1, tell: x => (x.a * 2 > x.b * 3 ? 'Эерэг цэнэг илүү.' : x.a * 2 < x.b * 3 ? 'Сөрөг цэнэг илүү.' : ''), ok: 'Ca₃(PO₄)₂. 3 · 2 = 2 · 3 = 6' },
  { type: 'link', ask: 'Төмөр Fe²⁺-аас Fe³⁺ болов. Хлоридын томьёо хэрхэн өөрчлөгдөх вэ?', before: { kind: 'ions', a: 'Fe', p: 2, b: 'Cl', q: 1, na: 1, nb: 2 }, after: { kind: 'ions', a: 'Fe', p: 3, b: 'Cl', q: 1, na: 1, nb: 3 },
    chain: [{ mn: 'Төмрийн цэнэг', en: 'charge of iron', before: '+2', after: '+3', note: 'нэгээр их', hot: true }, { mn: 'Хлорын цэнэг', en: 'charge of chlorine', before: '−1', after: '−1', note: 'хэвээр' }, { mn: 'Cl⁻ тоо', en: 'chloride ions', before: '2', after: '3', note: 'нэгээр их', hot: true }, { mn: 'Нэр', en: 'name', before: 'төмөр (II)', after: 'төмөр (III)', note: '', hot: true }],
    options: ['FeCl₂ хэвээр', 'FeCl₃ болно', 'Fe₃Cl болно'], right: 1, ok: 'Гурван Cl⁻ хэрэгтэй: FeCl₃, төмөр (III)-ийн хлорид.', no: '+3 цэнэгийг гурван Cl⁻ тэнцүүлнэ: FeCl₃.' },
  { type: 'solve', kind: 'poly', seed: 1003 },
];
