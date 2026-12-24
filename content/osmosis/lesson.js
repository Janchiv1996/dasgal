// Lesson: osmosis. scene blood: a red blood cell, salt = dots outside. scene plant: c = concentration outside, mol/dm3
const change = c => [20, 13, 6, 0, -4, -9, -13, -16, -19, -21, -22][Math.round(c * 10)];
export default [
  {
    type: 'predict',
    ask: 'Цусны улаан эсийг хоёр шингэнд хийв. Аль нь хагарах вэ?',
    hint: 'Хөх: ус. Ногоон цэг: давс.',
    options: [{ label: 'Цэвэр ус', scene: { kind: 'blood', salt: 0 } }, { label: '3.5 % NaCl', scene: { kind: 'blood', salt: 26 } }],
    right: 0,
    ok: 'Ус эс рүү орсоор эс хавдаж хагарна.',
    no: 'Давстай усанд ус эсээс гарна. Эс үрчийнэ.',
  },
  { type: 'clip', clip: 'osmosis', ask: 'Ус мембранаар аль зүг рүү илүү нэвтрэх вэ?', ok: 'Ус хоёр тийш хөдөлнө. Концентрац ихтэй тал руу орох нь илүү.' },
  {
    type: 'explore',
    ask: 'Эсийн масс өөрчлөгдөхгүй байх концентрацыг ол.',
    start: { c: 0 },
    sliders: [{ key: 'c', mn: 'Гаднах сахарозын концентрац', en: 'outside concentration', min: 0, max: 1, step: 0.1 }],
    scene: x => ({ kind: 'plant', c: x.c, change: change(x.c) }),
    readout: x => `[r:${x.c.toFixed(1)} моль/дм³]: масс **${change(x.c) > 0 ? '+' : change(x.c) < 0 ? '−' : ''}${Math.abs(change(x.c))} %**`,
    unit: 'массын өөрчлөлт _(change in mass)_',
    hit: x => Math.round(x.c * 10) === 3, same: x => x.c, need: 1,
    tell: x => (x.c < 0.3 ? 'Ус эс рүү орж байна. Гадна гипотоник уусмал.' : 'Ус эсээс гарч байна. Гадна гипертоник уусмал.'),
    ok: 'Изотоник уусмал _(isotonic)_. Орох, гарах ус тэнцүү.',
  },
  {
    type: 'link',
    ask: 'Өргөст хэмхний хэрчим дээр давс цацав. Эсийн тургорын даралт _(turgor pressure)_ хэрхэн өөрчлөгдөх вэ?',
    before: { kind: 'plant', c: 0.1, change: 13 }, after: { kind: 'plant', c: 0.9, change: -21 },
    chain: [
      { mn: 'Гаднах концентрац', en: 'outside', before: 'бага', after: 'их', note: 'давс нэмсэн', hot: true },
      { mn: 'Ус', en: 'water', before: 'эс рүү', after: 'гадагш', note: 'чиглэл солигдсон', hot: true },
      { mn: 'Вакуоль', en: 'vacuole', before: 'том', after: 'жижиг', note: 'агшсан', hot: true },
      { mn: 'Тургор', en: 'turgor', before: 'их', after: 'бага', note: 'хэрчим зөөлөрнө', hot: true }],
    options: ['Ихэснэ', 'Өөрчлөгдөхгүй', 'Буурна'], right: 2,
    ok: 'Ус гадагш гарч вакуоль агшина. Тургор буурч, хэрчим зөөлөрнө.',
    no: 'Гадна концентрац их тул ус эсээс гарна. Тургор буурна.',
  },
  { type: 'solve', kind: 'percent', seed: 1006 },
];
