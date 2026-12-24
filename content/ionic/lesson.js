export default [
  { type: 'predict', ask: 'Na 1, Cl 7 гадаад электронтой. Хоёулаа хэрхэн 8-тай болох вэ?', hint: 'Na металл, Cl металл биш.',
    options: [{ label: 'Хуваалцана', scene: { kind: 'pair', a: 'Na', b: 'Cl', shared: 1, la: 0, lb: 3 } }, { label: 'Na электроноо өгнө', scene: { kind: 'ions', a: 'Na', p: 1, b: 'Cl', q: 1, na: 1, nb: 1 } }], right: 1,
    ok: 'Na⁺, Cl⁻ эсрэг цэнэгтэй тул таталцана. Энэ бол ионы холбоо _(ionic bond)_.', no: 'Хуваалцвал Na 2 л электронтой байна. Na электроноо өгвөл доод давхраа нь 8-тай үлдэнэ.' },
  { type: 'clip', clip: 'ionic', ask: 'Na, Cl хэрхэн холбогдох вэ?', ok: 'Электрон шилжсэн, дараа нь эсрэг цэнэгтэй ионууд таталцсан.' },
  { type: 'explore', ask: 'Нэг Mg²⁺ ионд хэдэн Cl⁻ хэрэгтэй вэ? Цэнэгийг тэнцүүл.', start: { b: 1 },
    sliders: [{ key: 'b', mn: 'Cl⁻ ионы тоо', en: 'chloride ions', min: 1, max: 4, step: 1 }], scene: x => ({ kind: 'ions', a: 'Mg', p: 2, b: 'Cl', q: 1, na: 1, nb: x.b }),
    readout: x => `[r:+2] ба [b:−${x.b}]: нийт цэнэг **${x.b === 2 ? 0 : (2 > x.b ? '+' : '−') + Math.abs(2 - x.b)}**`, unit: 'нийт цэнэг _(total charge)_',
    hit: x => x.b === 2, same: () => 1, need: 1, tell: x => (x.b < 2 ? 'Эерэг цэнэг илүү байна.' : 'Сөрөг цэнэг илүү байна.'), ok: 'MgCl₂. Нэгдэл цэнэггүй, саармаг.' },
  { type: 'link', ask: 'Давсны талстыг хүчтэй цохиж нэг үеийг шилжүүлэв. Юу болох вэ?', before: { kind: 'lattice', type: 'ionic' }, after: { kind: 'lattice', type: 'ionic', shift: 2 },
    chain: [{ mn: 'Үе', en: 'layer', before: 'байрандаа', after: 'шилжсэн', note: 'цохилт', hot: true }, { mn: 'Хажуугийн ион', en: 'neighbors', before: '+ ба −', after: '+ ба +', note: 'ижил цэнэг', hot: true }, { mn: 'Хүч', en: 'force', before: 'таталцал', after: 'түлхэлцэл', note: 'эсрэг болсон', hot: true }, { mn: 'Ионууд', en: 'ions', before: 'Na⁺, Cl⁻', after: 'Na⁺, Cl⁻', note: 'хэвээр' }],
    options: ['Талст нугарна', 'Талст хагарна', 'Юу ч болохгүй'], right: 1, ok: 'Ижил цэнэгүүд түлхэлцэж талст хагарна. Ионт нэгдэл хэврэг.', no: 'Ижил цэнэгтэй ионууд тулж түлхэлцэнэ. Талст хагарна.' },
  { type: 'solve', kind: 'charge', seed: 1002 },
];
