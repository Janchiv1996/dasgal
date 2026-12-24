export default [
  { type: 'predict', ask: 'AgNO₃, NaCl хоёр тунгалаг уусмалыг нийлүүлэв. Юу харагдах вэ?', hint: 'Ag⁺ ион Cl⁻ ионтой тулна.',
    options: [{ label: 'Тунгалаг хэвээр', scene: { kind: 'tube', color: '#E8F3FF' } }, { label: 'Цагаан тунадас', scene: { kind: 'tube', color: '#E8F3FF', solid: '#fff' } }], right: 1, ok: 'AgCl усанд уусдаггүй. Цагаан тунадас _(precipitate)_ бууна.', no: 'Ag⁺, Cl⁻ нийлж уусдаггүй AgCl үүсгэнэ.' },
  { type: 'explore', ask: '6 Ag⁺ ионыг бүгдийг нь тунадасжуулах Cl⁻ тоог ол, илүүдэлгүй.', start: { c: 1 }, sliders: [{ key: 'c', mn: 'Cl⁻ ион', en: 'chloride ions', min: 1, max: 10, step: 1 }], scene: x => ({ kind: 'bars', v: [6 - Math.min(6, x.c) || 0.01, x.c - Math.min(6, x.c) || 0.01, Math.min(6, x.c)], l: ['Ag⁺', 'Cl⁻', 'AgCl'], hot: 2 }),
    readout: x => `AgCl: **${Math.min(6, x.c)}**,  үлдсэн: Ag⁺ ${6 - Math.min(6, x.c)}, Cl⁻ ${x.c - Math.min(6, x.c)}`, unit: 'Ag⁺ + Cl⁻ → AgCl', hit: x => x.c === 6, same: () => 1, need: 1, tell: x => (x.c < 6 ? 'Ag⁺ уусмалд үлдсэн байна.' : 'Cl⁻ илүүдсэн байна.'), ok: '1 : 1 харьцаа. Na⁺, NO₃⁻ уусмалд үлдэнэ.' },
  { type: 'link', ask: 'Хоёр уусмал нийлэв. Na⁺ ион юу болох вэ?', before: { kind: 'tube', color: '#E8F3FF' }, after: { kind: 'tube', color: '#E8F3FF', solid: '#fff' },
    chain: [{ mn: 'Ag⁺', en: 'silver ion', before: 'уусмалд', after: 'тунадаст', note: 'AgCl', hot: true }, { mn: 'Cl⁻', en: 'chloride ion', before: 'уусмалд', after: 'тунадаст', note: 'AgCl', hot: true }, { mn: 'NO₃⁻', en: 'nitrate ion', before: 'уусмалд', after: 'уусмалд', note: 'хэвээр' }, { mn: 'Уусмалын нэр', en: 'solution', before: 'хоёр давс', after: 'NaNO₃', note: '', hot: true }],
    options: ['Тунадас болно', 'Уусмалд үлдэнэ', 'Ууршина'], right: 1, ok: 'Na⁺, NO₃⁻ урвалд оролцохгүй ионууд _(spectator ions)_.', no: 'Натрийн бүх давс уусна. Na⁺ уусмалд үлдэнэ.' },
  { type: 'solve', kind: 'mix', seed: 1003 },
];
