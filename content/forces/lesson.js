const B = [20, -85, -67, -35], N = ['HF', 'HCl', 'HBr', 'HI'];
export default [
  { type: 'predict', ask: 'Ус, метан ойролцоо масстай. Алиных нь молекулууд хүчтэй татагдах вэ?', hint: 'H₂O 18, CH₄ 16 г/моль.', options: [{ label: 'Ус', scene: { kind: 'hbond', on: true } }, { label: 'Метан', scene: { kind: 'lattice', type: 'molecular' } }], right: 0, ok: 'Устөрөгчийн холбоо _(hydrogen bond)_. Ус 100 °C, метан −162 °C-т буцална.', no: 'Метан туйлгүй, зөвхөн сул дисперсийн хүчтэй.' },
  { type: 'explore', ask: 'Хандлагаас зөрсөн буцлах цэгийг ол.', start: { i: 2 }, sliders: [{ key: 'i', mn: 'Нэгдэл', en: 'compound', min: 1, max: 4, step: 1, names: N }], scene: x => ({ kind: 'bars', v: B.map(t => t + 100), l: N, hot: x.i - 1 }),
    readout: x => `${N[x.i - 1]}: **${B[x.i - 1] < 0 ? '−' : ''}${Math.abs(B[x.i - 1])} °C**`, unit: 'буцлах цэг _(boiling point)_', hit: x => x.i === 1, same: () => 1, need: 1, tell: () => 'HCl < HBr < HI: электрон олшроход ихэснэ. Энэ хандлагаас зөрсөн нэгийг хай.', ok: 'HF хамгийн цөөн электронтой ч устөрөгчийн холбоотой.' },
  { type: 'link', ask: 'Ус хөлдөж мөс болов. Нягт хэрхэн өөрчлөгдөх вэ?', before: { kind: 'hbond', on: false }, after: { kind: 'hbond', on: true },
    chain: [{ mn: 'Хөдөлгөөн', en: 'movement', before: 'чөлөөтэй', after: 'хэлбэлзэнэ', note: 'удааширсан', hot: true }, { mn: 'Устөрөгчийн холбоо', en: 'hydrogen bonds', before: '3.4 орчим', after: '4', note: 'тогтмол', hot: true }, { mn: 'Масс', en: 'mass', before: '18 г', after: '18 г', note: 'хэвээр' }, { mn: 'Эзлэхүүн', en: 'volume', before: '18 см³', after: '19.6 см³', note: 'ихэссэн', hot: true }],
    options: ['Ихэснэ', 'Буурна', 'Өөрчлөгдөхгүй'], right: 1, ok: 'Масс хэвээр, эзлэхүүн их тул мөс хөвнө.', no: 'Масс хэвээр, эзлэхүүн ихэссэн. Нягт буурна.' },
  { type: 'solve', kind: 'boiling', seed: 1003 },
];
