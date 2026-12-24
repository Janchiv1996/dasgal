// Lesson: molecules, atoms and the mole. scene molecules: n = how many H2O molecules
export default [
  {
    type: 'predict',
    ask: 'Аль хайрцагт H атом _(atom)_ олон байна вэ?',
    hint: 'Улаан: H атом. Хөх: O атом.',
    options: [{ label: 'A', scene: { kind: 'molecules', n: 3 } }, { label: 'B', scene: { kind: 'atoms', n: 5 } }],
    right: 0,
    ok: 'Нэг H₂O молекулд 2 H атом бий. 3 · 2 = 6',
    no: 'A-д 3 молекул байна. Молекул бүрд 2 H атом бий, нийт 6.',
  },
  {
    type: 'explore',
    ask: 'Яг 8 H атом агуулсан хэдэн H₂O молекул _(molecule)_ хэрэгтэй вэ?',
    start: { n: 1 },
    sliders: [{ key: 'n', mn: 'H₂O молекулын тоо', en: 'number of molecules', min: 1, max: 6, step: 1 }],
    scene: x => ({ kind: 'molecules', n: x.n }),
    readout: x => `[r:H]: ${x.n} · 2 = **${x.n * 2}**`,
    unit: 'атом',
    hit: x => x.n === 4, same: x => x.n, need: 1,
    tell: x => (x.n > 4 ? 'H атом олон байна.' : 'H атом цөөн байна.'),
    ok: 'Моль ч мөн адил: 4 моль H₂O-д 8 моль H атом бий.',
  },
  {
    type: 'link',
    ask: 'H₂O-ийн хэмжээг 2 дахин ихэсгэв. H атомын моль хэрхэн өөрчлөгдөх вэ?',
    before: { kind: 'molecules', n: 2 }, after: { kind: 'molecules', n: 4 },
    chain: [
      { mn: 'Масс', en: 'mass', before: '18 г', after: '36 г', note: '2 дахин их', hot: true },
      { mn: 'H₂O', en: 'water', before: '1 моль', after: '2 моль', note: '2 дахин их', hot: true },
      { mn: 'H атом', en: 'H atoms', before: '2 моль', after: '4 моль', note: '2 дахин их', hot: true },
      { mn: 'Молийн масс', en: 'molar mass', before: '18 г/моль', after: '18 г/моль', note: 'хэвээр' },
    ],
    options: ['2 дахин ихэснэ', 'Өөрчлөгдөхгүй', '4 дахин ихэснэ'], right: 0,
    ok: 'Молекул 2 дахин олширвол атом ч 2 дахин олширно. Молийн масс хэвээр.',
    no: 'Молекул 2 дахин олширвол атом ч 2 дахин олширно. Молийн масс хэвээр.',
  },
  { type: 'solve', kind: 'frommass', seed: 1003 },
];
