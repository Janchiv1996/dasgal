const E = ['метил', 'этил', 'пропил', 'бутил', 'пентил'], P = ['CH₃', 'C₂H₅', 'C₃H₇', 'C₄H₉', 'C₅H₁₁'], S = ['цавуу, лак', 'хумсны будаг арилгагч', 'лийр', 'алим', 'гадил'];
export default [
  { type: 'predict', ask: 'Этаны хүчил, этанол нийлэв. Аль нь үүсэх вэ?', hint: 'Нэг H₂O салж явна.', options: [{ label: 'Нийлмэл эфир', scene: { kind: 'chain', parts: ['CH₃', 'COO', 'C₂H₅'], hot: [1] } }, { label: 'Кетон', scene: { kind: 'chain', parts: ['CH₃', 'CO', 'C₂H₅'], hot: [1] } }], right: 0, ok: 'Этил этаноат: жимсний үнэртэй.', no: 'O атом үлдэнэ: –COO– холбоо үүснэ.' },
  { type: 'explore', ask: 'Гадилын үнэртэй эфирийн спиртийн хэсгийг ол.', start: { n: 1 }, sliders: [{ key: 'n', mn: 'Спиртийн C атом', en: 'carbons in the alcohol', min: 1, max: 5, step: 1 }], scene: x => ({ kind: 'chain', parts: ['CH₃', 'COO', P[x.n - 1]], hot: [2] }), readout: x => `**${E[x.n - 1]} этаноат**: ${S[x.n - 1]}`, unit: 'нийлмэл эфир _(ester)_', hit: x => x.n === 5, same: () => 1, need: 1, tell: x => `Энэ бол ${S[x.n - 1]}.`, ok: 'Пентан-1-ол, этаны хүчлээс пентил этаноат.' },
  { type: 'molecule', mol: ['aspirin'], ask: 'Аспирины молекулд хэдэн эфирийн бүлэг бий вэ?',
    options: ['0', '1', '2'], right: 1, ok: 'Нэг эфирийн бүлэг, нэг –COOH бүлэг бий. Гидролизод ороход этаны хүчил үүснэ.', no: 'C=O бүрийг ол. Нэгнийх нь хажуугийн O атом H-тэй: –COOH. Нөгөөгийнх C-тэй: эфир.' },
  { type: 'link', ask: 'Эфиржих урвалын саванд өтгөн H₂SO₄ нэмэв. Эфирийн гарц хэрхэн өөрчлөгдөх вэ?', before: { kind: 'reactor', a: 12, b: 6 }, after: { kind: 'reactor', a: 6, b: 12 },
    chain: [{ mn: 'Ус', en: 'water', before: 'үлдэнэ', after: 'шингэнэ', note: 'H₂SO₄ авна', hot: true }, { mn: 'Тэнцвэр', en: 'equilibrium', before: 'тогтсон', after: 'баруун тийш', note: 'шилжсэн', hot: true }, { mn: 'Kc', en: 'constant', before: '4', after: '4', note: 'хэвээр' }, { mn: 'Хурд', en: 'rate', before: 'удаан', after: 'хурдан', note: 'катализатор', hot: true }],
    options: ['Буурна', 'Өөрчлөгдөхгүй', 'Ихэснэ'], right: 2, ok: 'Усыг зайлуулах тул баруун тийш шилжинэ.', no: 'Бүтээгдэхүүн болох усыг авбал тэнцвэр баруун тийш шилжинэ.' },
  { type: 'solve', kind: 'name', seed: 1003 },
];
