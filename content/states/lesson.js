export default [
  { type: 'predict', ask: 'Аль нь шингэний _(liquid)_ загвар вэ?', hint: 'Бөмбөлөг бүр нэг молекул.',
    options: [{ label: 'A', scene: { kind: 'particles', state: 'solid' } }, { label: 'B', scene: { kind: 'particles', state: 'liquid' } }], right: 1,
    ok: 'Ойрхон боловч эмх цэгцгүй. Байр сольдог тул урсана.', no: 'Энэ бол хатуу. Молекулууд эгнэж, байрандаа хэлбэлзэнэ.' },
  { type: 'explore', ask: 'Мөсийг халааж байна. Ус буцалж байгаа хэсгийг ол.', start: { x: 5 },
    sliders: [{ key: 'x', mn: 'Өгсөн дулаан', en: 'heat', min: 0, max: 100, step: 5 }], scene: x => ({ kind: 'heating', x: x.x }),
    readout: x => `**${x.x < 20 ? 'Мөс' : x.x <= 40 ? 'Мөс ба ус' : x.x < 65 ? 'Ус' : x.x <= 85 ? 'Ус ба уур' : 'Уур'}**`, unit: 'сав доторх бодис',
    hit: x => x.x >= 65 && x.x <= 85, same: () => 1, need: 1, tell: x => (x.x < 20 ? 'Мөс халж байна.' : x.x <= 40 ? 'Мөс хайлж байна, температур 0 °C-т тогтмол.' : x.x < 65 ? 'Ус халж байна.' : 'Ус дууссан, уур халж байна.'),
    ok: 'Буцлах үед температур 100 °C-т тогтмол. Энерги молекулуудыг салгахад зарцуулагдана.' },
  { type: 'link', ask: 'Шингэнийг буцалгаж хий болгов. Молекулуудын хэмжээ хэрхэн өөрчлөгдөх вэ?', before: { kind: 'particles', state: 'liquid' }, after: { kind: 'particles', state: 'gas' },
    chain: [{ mn: 'Энерги', en: 'energy', before: 'бага', after: 'их', note: 'шингээсэн', hot: true }, { mn: 'Хоорондын зай', en: 'distance', before: 'ойрхон', after: 'хол', note: '10 орчим дахин', hot: true }, { mn: 'Хөдөлгөөн', en: 'movement', before: 'удаан', after: 'хурдан', note: 'ихэссэн', hot: true }, { mn: 'Молекул', en: 'molecule', before: 'H₂O', after: 'H₂O', note: 'хэвээр' }],
    options: ['Томорно', 'Өөрчлөгдөхгүй', 'Жижгэрнэ'], right: 1, ok: 'Зөвхөн хоорондын зай, хөдөлгөөн өөрчлөгдөнө.', no: 'Молекул өөрөө хэвээр. Хоорондын зай, хөдөлгөөн л өөрчлөгдөнө.' },
  { type: 'solve', kind: 'point', seed: 1002 },
];
