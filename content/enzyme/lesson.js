// Lesson: enzymes. scene lock: enzyme with its active site, fit: does the substrate fit. scene heat: t in °C
const rate = t => ({ 0: 4, 10: 12, 20: 28, 30: 62, 40: 100, 50: 38, 60: 6, 70: 0, 80: 0 })[t];
export default [
  {
    type: 'predict',
    ask: 'Аль субстрат _(substrate)_ энзимийн идэвхтэй төвд _(active site)_ таарах вэ?',
    hint: 'Ногоон: энзим. Улаан: субстрат.',
    options: [{ label: 'A', scene: { kind: 'lock', shape: 'round' } }, { label: 'B', scene: { kind: 'lock', shape: 'wedge' } }],
    right: 1,
    ok: 'Цоож, түлхүүр шиг хэлбэр нь таарна.',
    no: 'Дугуй субстрат гурвалжин хэлбэртэй идэвхтэй төвд таарахгүй.',
  },
  {
    type: 'explore',
    ask: 'Амилазын хамгийн хурдан ажиллах температурыг ол.',
    start: { t: 10 },
    sliders: [{ key: 't', mn: 'Температур', en: 'temperature', min: 0, max: 80, step: 10 }],
    scene: x => ({ kind: 'heat', t: x.t, rate: rate(x.t) }),
    readout: x => `[r:${x.t} °C]: урвалын хурд **${rate(x.t)} %**`,
    unit: 'хамгийн их хурдыг 100 % гэж авав',
    hit: x => x.t === 40, same: x => x.t, need: 1,
    tell: x => (x.t < 40 ? 'Жижиг хэсгүүд удаан хөдөлж байна.' : x.t > 50 ? 'Идэвхтэй төвийн хэлбэр өөрчлөгдсөн. Субстрат таарахгүй.' : 'Идэвхтэй төвийн хэлбэр өөрчлөгдөж эхэлсэн.'),
    ok: 'Оптимал температур 40 °C орчим. Үүнээс дээш хурд огцом буурна.',
  },
  {
    type: 'link',
    ask: 'Энзимийг 80 °C-т халаагаад буцаан 40 °C болгов. Урвалын хурд хэрхэн өөрчлөгдөх вэ?',
    before: { kind: 'heat', t: 40, rate: 100 }, after: { kind: 'heat', t: 80, rate: 0 },
    chain: [
      { mn: 'Уургийн хэлбэр', en: 'protein shape', before: 'хэвийн', after: 'өөр', note: 'денатураци', hot: true },
      { mn: 'Идэвхтэй төв', en: 'active site', before: 'таарна', after: 'таарахгүй', note: 'өөрчлөгдсөн', hot: true },
      { mn: 'Субстрат', en: 'substrate', before: 'холбогдоно', after: 'холбогдохгүй', note: '', hot: true },
      { mn: 'Хурд', en: 'rate', before: '100 %', after: '0 %', note: 'сэргэхгүй', hot: true }],
    options: ['100 % болж сэргэнэ', '50 % болно', 'Сэргэхгүй'], right: 2,
    ok: 'Денатурацид орсон энзимийн хэлбэр хөргөхөд буцаж сэргэхгүй.',
    no: 'Денатурацид _(denaturation)_ орсон энзимийн хэлбэр хөргөхөд буцаж сэргэхгүй.',
  },
  { type: 'solve', kind: 'optimum', seed: 1004 },
];
