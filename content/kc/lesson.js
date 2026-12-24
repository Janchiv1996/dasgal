const K = x => (2 * x) ** 2 / (10 - x) ** 2;
export default [
  { type: 'predict', ask: 'Kc маш их. Тэнцвэрийн саван дотор юу олон байх вэ?', hint: 'Улаан: урвалж. Хөх: бүтээгдэхүүн.', options: [{ label: 'Урвалж', scene: { kind: 'reactor', a: 17, b: 3 } }, { label: 'Бүтээгдэхүүн', scene: { kind: 'reactor', a: 3, b: 17 } }], right: 1, ok: 'Kc = {бүтээгдэхүүн|урвалж}. Их утга: бүтээгдэхүүн олон.', no: 'Бүтээгдэхүүн хүртвэрт байрлана. Kc их бол бүтээгдэхүүн олон.' },
  { type: 'explore', ask: 'H₂ + I₂ ⇄ 2HI. Тус бүр 10 моль хийсэн. Kc = 9 болох хэмжээг ол.', start: { x: 2 }, sliders: [{ key: 'x', mn: 'Урвалд орсон H₂, моль', en: 'reacted hydrogen', min: 1, max: 9, step: 1 }], scene: x => ({ kind: 'bars', v: [10 - x.x, 10 - x.x, 2 * x.x], l: ['H₂', 'I₂', 'HI'], hot: 2 }),
    readout: x => `Kc = {[r:${2 * x.x}]²|[b:${10 - x.x}] · [b:${10 - x.x}]} = **${K(x.x) < 10 ? K(x.x).toFixed(2) : K(x.x).toFixed(1)}**`, unit: 'сав 1 дм³', hit: x => x.x === 6, same: () => 1, need: 1, tell: x => (x.x < 6 ? 'Kc 9-өөс бага.' : 'Kc 9-өөс их.'), ok: 'H₂ 4, I₂ 4, HI 12 моль: 144 : 16 = 9' },
  { type: 'link', ask: 'Тэнцвэрт байгаа саванд H₂ нэмэв, температур хэвээр. Kc хэрхэн өөрчлөгдөх вэ?', before: { kind: 'reactor', a: 8, b: 8 }, after: { kind: 'reactor', a: 10, b: 10 },
    chain: [{ mn: '[H₂]', en: 'hydrogen', before: '0.2', after: 'их', note: 'нэмсэн', hot: true }, { mn: '[HI]', en: 'product', before: '0.8', after: 'их', note: 'баруун тийш', hot: true }, { mn: '[I₂]', en: 'iodine', before: '0.2', after: 'бага', note: 'зарцуулагдсан', hot: true }, { mn: 'Температур', en: 'temperature', before: '450 °C', after: '450 °C', note: 'хэвээр' }],
    options: ['Ихэснэ', 'Буурна', 'Өөрчлөгдөхгүй'], right: 2, ok: 'Концентрацууд дахин тохирч ижил Kc гарна.', no: 'Kc зөвхөн температураас хамаарна.' },
  { type: 'solve', kind: 'value', seed: 1003 },
];
