export default [
  { type: 'predict', ask: 'AgCl «уусдаггүй». Уусмалд Ag⁺ ион байх уу?', hint: 'Ханасан уусмал бол тэнцвэр.', options: [{ label: 'Огт байхгүй', scene: { kind: 'split', whole: 9, ions: 0 } }, { label: 'Маш бага байна', scene: { kind: 'split', whole: 8, ions: 1 } }], right: 1, ok: 'AgCl ⇄ Ag⁺ + Cl⁻. 1.3 · 10⁻⁵ моль/дм³.', no: 'Бүх давс бага ч гэсэн уусна. Тэнцвэр тогтоно.' },
  { type: 'explore', ask: 'Ksp = 100 (загвар). [Ag⁺] = 20 үед тунадас эхлэх [Cl⁻]-ыг ол.', start: { c: 1 }, sliders: [{ key: 'c', mn: '[Cl⁻], загвар нэгж', en: 'chloride', min: 1, max: 10, step: 1 }], scene: x => (x.c > 5 ? { kind: 'tube', color: '#E8F3FF', solid: '#fff' } : { kind: 'tube', color: '#E8F3FF' }),
    readout: x => `Q = 20 · [r:${x.c}] = **${20 * x.c}**`, unit: 'Ksp = 100', hit: x => x.c === 5, same: () => 1, need: 1, tell: x => (x.c < 5 ? 'Q < Ksp: ханаагүй.' : 'Q > Ksp: тунадас аль хэдийн буусан.'), ok: 'Q = Ksp: яг ханасан. Дахин нэг дуслаар тунадас эхэлнэ.' },
  { type: 'link', ask: 'Ханасан AgCl уусмалд NaCl нэмэв. [Ag⁺] хэрхэн өөрчлөгдөх вэ?', before: { kind: 'split', whole: 6, ions: 3 }, after: { kind: 'split', whole: 8, ions: 1 },
    chain: [{ mn: '[Cl⁻]', en: 'chloride', before: '10⁻⁵', after: '0.1', note: 'нэмсэн', hot: true }, { mn: 'Ksp', en: 'solubility product', before: '1.8 · 10⁻¹⁰', after: '1.8 · 10⁻¹⁰', note: 'хэвээр' }, { mn: 'Тэнцвэр', en: 'equilibrium', before: 'тогтсон', after: 'зүүн тийш', note: 'шилжсэн', hot: true }, { mn: 'AgCl', en: 'solid', before: 'бага', after: 'их', note: 'тунадас', hot: true }],
    options: ['Буурна', 'Ихэснэ', 'Өөрчлөгдөхгүй'], right: 0, ok: '[Ag⁺] = 1.8 · 10⁻¹⁰ : 0.1. Ижил ионы нөлөө.', no: 'Үржвэр тогтмол. [Cl⁻] ихэсвэл [Ag⁺] буурна.' },
  { type: 'solve', kind: 'tos', seed: 1003 },
];
