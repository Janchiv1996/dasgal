export default [
  { type: 'predict', ask: 'H–Cl холбоонд дундын хос электрон хаана байх вэ?', hint: 'Цахилгаан сөрөг чанар: H 2.2, Cl 3.2.', options: [{ label: 'Яг дунд нь', scene: { kind: 'dipole', d: 0, a: 'H', b: 'Cl' } }, { label: 'Cl тал руу', scene: { kind: 'dipole', d: 3, a: 'H', b: 'Cl' } }], right: 1, ok: 'Cl δ−, H δ+. Туйлт ковалентын холбоо.', no: 'Cl хүчтэй татах тул электроны үүл Cl рүү шилжинэ.' },
  { type: 'explore', ask: 'Холбоо туйлгүй болох баруун атомын ц.с.ч.-ыг ол. Зүүн атом: C, 2.5.', start: { x: 40 }, sliders: [{ key: 'x', mn: 'Баруун атомын ц.с.ч.', en: 'electronegativity', min: 25, max: 40, step: 5, names: ['C 2.5', 'N 3.0', 'O 3.5', 'F 4.0'] }], scene: x => ({ kind: 'dipole', d: Math.round((x.x - 25) / 3), a: 'C', b: { 25: 'C', 30: 'N', 35: 'O', 40: 'F' }[x.x] }),
    readout: x => `∆ = ${(x.x / 10).toFixed(1)} − 2.5 = **${((x.x - 25) / 10).toFixed(1)}**`, unit: 'цахилгаан сөрөг чанарын ялгаа', hit: x => x.x === 25, same: () => 1, need: 1, tell: x => (x.x > 30 ? 'Ялгаа их, холбоо маш туйлт.' : 'Ялгаа бага, сул туйлт.'), ok: 'C–C: ялгаа 0. Дундын хос яг дунд нь.' },
  { type: 'molecule', mol: ['co2', 'water'], ask: 'Аль молекул туйлгүй вэ?',
    options: ['CO₂', 'H₂O'], right: 0, ok: 'CO₂ шугаман. Хоёр туйлт холбоо эсрэг чиглэлтэй тул бие биеэ тэнцүүлнэ.', no: 'H₂O V-хэлбэртэй. O талд сөрөг, H талд эерэг цэнэг төвлөрнө.' },
  { type: 'link', ask: 'CO₂-ийн холбоо тус бүр туйлт. Молекул өөрөө туйлт уу?', before: { kind: 'vsepr', b: 2, l: 2, c: 'O' }, after: { kind: 'vsepr', b: 2, l: 0, c: 'C' },
    chain: [{ mn: 'Молекул', en: 'molecule', before: 'H₂O', after: 'CO₂', note: 'харьцуулах', hot: true }, { mn: 'Холбоо', en: 'bonds', before: 'туйлт', after: 'туйлт', note: 'ижил' }, { mn: 'Хэлбэр', en: 'shape', before: 'V', after: 'шугаман', note: 'өөр', hot: true }, { mn: 'Диполийн нийлбэр', en: 'sum of dipoles', before: '≠ 0', after: '0', note: 'тэнцсэн', hot: true }],
    options: ['Туйлт', 'Ионт', 'Туйлгүй'], right: 2, ok: 'Хоёр диполь эсрэг чиглэлтэй, тэнцүү.', no: 'Шугаман молекулд хоёр диполь эсрэг чиглэж тэнцэнэ.' },
  { type: 'solve', kind: 'molecule', seed: 1003 },
];
