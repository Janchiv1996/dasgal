export default [
  { type: 'predict', ask: 'Нимбэгний шүүсэнд универсаль индикатор _(universal indicator)_ дусаав. Аль өнгө гарах вэ?', hint: 'Нимбэг исгэлэн, хүчилтэй.',
    options: [{ label: 'Улаан', scene: { kind: 'scale', ph: 2 } }, { label: 'Хөх', scene: { kind: 'scale', ph: 11 } }], right: 0, ok: 'Нимбэгний pH 2 орчим.', no: 'Хөх өнгө суурилаг орчинг заана. Нимбэг хүчилтэй.' },
  { type: 'explore', ask: 'HCl-д NaOH нэмж саармаг болго.', start: { b: 0 }, sliders: [{ key: 'b', mn: 'NaOH, дусал', en: 'drops of alkali', min: 0, max: 20, step: 1 }], scene: x => ({ kind: 'scale', ph: x.b < 9 ? 1 + x.b * 0.15 : x.b === 9 ? 3 : x.b === 10 ? 7 : x.b === 11 ? 11 : 12 + (x.b - 12) * 0.12 }),
    readout: x => `H⁺ **${Math.max(0, 10 - x.b)}**,  OH⁻ **${Math.max(0, x.b - 10)}**`, unit: 'үлдсэн ион', hit: x => x.b === 10, same: () => 1, need: 1, tell: x => (x.b < 10 ? 'H⁺ илүүдэлтэй, хүчиллэг.' : 'OH⁻ илүүдэлтэй, суурилаг.'), ok: 'H⁺ + OH⁻ → H₂O. Тоо тэнцэхэд pH 7.' },
  { type: 'link', ask: 'Хүчлийн уусмалыг усаар шингэлэв. pH хэрхэн өөрчлөгдөх вэ?', before: { kind: 'scale', ph: 1 }, after: { kind: 'scale', ph: 3 },
    chain: [{ mn: 'Эзлэхүүн', en: 'volume', before: '10 см³', after: '1000 см³', note: '100 дахин их', hot: true }, { mn: 'H⁺-ын моль', en: 'moles of H⁺', before: '0.001', after: '0.001', note: 'хэвээр' }, { mn: 'c(H⁺)', en: 'concentration', before: '0.1', after: '0.001', note: '100 дахин бага', hot: true }, { mn: 'Орчин', en: 'medium', before: 'хүчиллэг', after: 'хүчиллэг', note: 'хэвээр' }],
    options: ['Буурна', 'Өөрчлөгдөхгүй', 'Ихэснэ, 7-д ойртоно'], right: 2, ok: 'c(H⁺) буурах тусам pH ихэснэ. Гэхдээ 7-оос хэтрэхгүй.', no: 'H⁺-ын концентрац буурсан тул pH ихэснэ.' },
  { type: 'solve', kind: 'products', seed: 1003 },
];
