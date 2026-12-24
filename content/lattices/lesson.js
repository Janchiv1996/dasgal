const T = ['ionic', 'metal', 'molecular', 'giant'], D = ['Ионы: 801 °C, хайлмал дамжуулна', 'Металлын: 1085 °C, хатуу ч дамжуулна', 'Молекулын: 114 °C, дамжуулахгүй', 'Атомын: 3600 °C, дамжуулахгүй'];
export default [
  { type: 'predict', ask: 'Алиныг цохиход хагарахгүй, хавтгайрах вэ?', hint: 'Давс эсвэл зэс.', options: [{ label: 'Давс', scene: { kind: 'lattice', type: 'ionic' } }, { label: 'Зэс', scene: { kind: 'lattice', type: 'metal' } }], right: 1, ok: 'Үе гулгасан ч чөлөөт электрон ионуудыг барьсаар байна.', no: 'Давсны үе шилжихэд ижил цэнэгтэй ионууд тулж хагарна.' },
  { type: 'clip', clip: 'hit', ask: 'Алхаар цохиход яагаад давс хагарч, металл давтагдах вэ?', ok: 'Металлын чөлөөт электрон үе шилжсэн ч ионуудыг барина.' },
  { type: 'explore', ask: 'Хатуу төлөвт гүйдэл дамжуулах торыг ол.', start: { k: 1 }, sliders: [{ key: 'k', mn: 'Талст оронт тор', en: 'crystal lattice', min: 1, max: 4, step: 1 }], scene: x => ({ kind: 'lattice', type: T[x.k - 1] }), readout: x => `**${D[x.k - 1]}**`, unit: 'NaCl, Cu, I₂, алмаз', hit: x => x.k === 2, same: () => 1, need: 1,
    tell: x => ['Ионууд байрандаа тогтсон.', '', 'Цэнэгтэй жижиг хэсэг алга.', 'Бүх электрон холбоонд оролцсон.'][x.k - 1], ok: 'Чөлөөт электрон хатууд ч хөдөлнө.' },
  { type: 'link', ask: 'Алмазыг бал чулуутай харьцуулав. Хоёул C. Бал чулуу гүйдэл дамжуулах уу?', before: { kind: 'lattice', type: 'giant' }, after: { kind: 'lattice', type: 'layers' },
    chain: [{ mn: 'Атом', en: 'atom', before: 'C', after: 'C', note: 'ижил' }, { mn: 'C бүрийн холбоо', en: 'bonds per atom', before: '4', after: '3', note: 'цөөн', hot: true }, { mn: 'Чөлөөт электрон', en: 'free electrons', before: '0', after: '1', note: 'атом бүрд', hot: true }, { mn: 'Хатуулаг', en: 'hardness', before: 'маш хатуу', after: 'зөөлөн', note: 'давхраа гулгана', hot: true }],
    options: ['Дамжуулна', 'Дамжуулахгүй', 'Зөвхөн хайлмал нь'], right: 0, ok: 'Атом бүрийн нэг электрон давхрааны дагуу чөлөөтэй хөдөлнө.', no: 'C атом бүр 3 холбоотой, 4 дэх электрон нь чөлөөтэй.' },
  { type: 'solve', kind: 'identify', seed: 1003 },
];
