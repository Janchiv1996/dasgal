export default [
  { type: 'predict', ask: 'Аль нь полиэтений мономер вэ?', hint: 'Холбогдохын тулд нээгдэх холбоо хэрэгтэй.', options: [{ label: 'Этен', scene: { kind: 'chain', parts: ['CH₂', 'CH₂'], bonds: [2], hot: [0, 1] } }, { label: 'Этан', scene: { kind: 'chain', parts: ['CH₃', 'CH₃'] } }], right: 0, ok: 'C=C нээгдэж, мономерууд гинж болно.', no: 'Этанд нээгдэх π холбоо алга.' },
  { type: 'clip', clip: 'polymer', ask: 'Богино молекулаас урт гинж хэрхэн үүсэх вэ?', ok: 'C=C бүр нээгдэж, хоёр талдаа шинэ холбоо үүсгэнэ.' },
  { type: 'explore', ask: 'Молийн масс 280 г/моль гинж угсар. Этен: 28 г/моль.', start: { n: 2 }, sliders: [{ key: 'n', mn: 'Мономерийн тоо n', en: 'monomers', min: 2, max: 12, step: 1 }], scene: x => ({ kind: 'beadchain', n: x.n }), readout: x => `M = [r:${x.n}] · 28 = **${x.n * 28} г/моль**`, unit: 'полимержихийн зэрэг n', hit: x => x.n === 10, same: () => 1, need: 1, tell: x => (x.n < 10 ? 'Гинж богино.' : 'Гинж урт.'), ok: 'Жинхэнэ полиэтенд n хэдэн мянга байна.' },
  { type: 'link', ask: 'Полиэтений оронд хоёр төрлийн мономертой нейлон хийв. Юу нэмж ялгарах вэ?', before: { kind: 'beadchain', n: 8 }, after: { kind: 'beadchain', n: 8, two: true },
    chain: [{ mn: 'Мономер', en: 'monomers', before: '1 төрөл', after: '2 төрөл', note: 'диамин, дихүчил', hot: true }, { mn: 'Нээгдэх C=C', en: 'double bond', before: 'бий', after: 'байхгүй', note: '', hot: true }, { mn: 'Холбоо', en: 'link', before: 'C–C', after: 'CO–NH', note: 'амид', hot: true }, { mn: 'Бүтэц', en: 'structure', before: 'урт гинж', after: 'урт гинж', note: 'ижил' }],
    options: ['CO₂', 'H₂O', 'Юу ч үгүй'], right: 1, ok: 'Холбоо бүрд нэг H₂O: поликонденсац.', no: '–COOH-оос OH, –NH₂-оос H салж ус үүснэ.' },
  { type: 'solve', kind: 'type', seed: 1003 },
];
