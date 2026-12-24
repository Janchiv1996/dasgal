export default [
  { type: 'predict', ask: '1.0 моль/дм³ уусмалыг 2 дахин шингэлэв. Аль нь зөв вэ?', hint: 'Улаан цэг: ууссан бодисын жижиг хэсэг.',
    options: [{ label: 'A', scene: { kind: 'beaker', n: 6, v: 80 } }, { label: 'B', scene: { kind: 'beaker', n: 12, v: 80 } }], right: 1,
    ok: 'Зөвхөн ус нэмсэн. 12 жижиг хэсэг хэвээр, эзлэхүүн 2 дахин их.', no: 'Ус нэмэхэд ууссан бодис алга болохгүй. Жижиг хэсгийн тоо 12 хэвээр.' },
  { type: 'explore', ask: '25.0 см³ HCl-ийг 0.10 моль/дм³ NaOH уусмалаар титрлэнэ. Өнгө солигдох эзлэхүүнийг ол.', start: { v: 4 },
    sliders: [{ key: 'v', mn: 'NaOH-ийн эзлэхүүн, см³', en: 'volume of base', min: 0, max: 40, step: 1 }], scene: x => ({ kind: 'burette', v: x.v * 2.2, color: x.v < 20 ? '#EAF4FF' : x.v < 21 ? '#FFD3E4' : '#FF5FA2' }),
    readout: x => `n(NaOH) = 0.10 · {[r:${x.v}]|1000} = **${+(x.v / 10).toFixed(1)} · 10⁻³ моль**`, unit: 'фенолфталейн _(phenolphthalein)_: шүлтэд ягаан', hit: x => x.v === 20, same: () => 1, need: 1, tell: x => (x.v < 20 ? 'Өнгөгүй, хүчил үлдсэн байна.' : 'Хэт ягаан, шүлт илүүдсэн. Багасгаж цайвар ягаан болго.'),
    ok: 'n(HCl) = 2.0 · 10⁻³ моль. c = 0.0020 : 0.025 = 0.080 моль/дм³' },
  { type: 'link', ask: 'HCl-ийн оронд ижил концентрацтай H₂SO₄ авав. NaOH-ийн зарцуулалт хэрхэн өөрчлөгдөх вэ?', before: { kind: 'burette', v: 40, color: '#FFD3E4' }, after: { kind: 'burette', v: 80, color: '#FFD3E4' },
    chain: [{ mn: 'Хүчлийн моль', en: 'moles of acid', before: '0.002', after: '0.002', note: 'хэвээр' }, { mn: 'H⁺', en: 'hydrogen ions', before: '0.002', after: '0.004', note: '2 дахин их', hot: true }, { mn: 'Харьцаа', en: 'ratio', before: '1 : 1', after: '1 : 2', note: 'өөрчлөгдсөн', hot: true }, { mn: 'NaOH-ийн моль', en: 'moles of base', before: '0.002', after: '0.004', note: '2 дахин их', hot: true }],
    options: ['2 дахин ихэснэ', 'Өөрчлөгдөхгүй', '2 дахин багасна'], right: 0, ok: 'H₂SO₄ хоёр H⁺ өгнө: H₂SO₄ + 2NaOH.', no: 'H₂SO₄ молекул бүр хоёр H⁺ өгөх тул NaOH 2 дахин их хэрэгтэй.' },
  { type: 'solve', kind: 'ratio', seed: 1003 },
];
