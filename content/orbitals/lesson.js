export default [
  { type: 'predict', ask: 'Азотын 2p орбиталуудад 3 электрон хэрхэн байрлах вэ?', hint: 'Электронууд түлхэлцдэг.', options: [{ label: 'Нэг нэгээр', scene: { kind: 'boxes', z: 7 } }, { label: 'Хослоод', scene: { kind: 'shells', list: [2, 5], name: 'N' } }], right: 0, ok: 'Орбитал бүрд нэг нэгээр. Дараа нь хосолно.', no: 'Чөлөөт орбитал байхад хосолвол түлхэлцэл ихэснэ. Эхлээд нэг нэгээр байрлана.' },
  { type: 'explore', ask: '4s дүүрсэн, 3d эхэлсэн элементийг ол.', start: { z: 6 }, sliders: [{ key: 'z', mn: 'Дэс дугаар Z', en: 'atomic number', min: 1, max: 30, step: 1 }], scene: x => ({ kind: 'boxes', z: x.z }),
    readout: x => `Z = **${x.z}**`, unit: 'орбиталын дүүргэлт _(filling)_', hit: x => x.z >= 21 && x.z !== 24 && x.z !== 29, same: () => 1, need: 1, tell: x => (x.z < 19 ? '3p дүүрээгүй эсвэл дөнгөж дүүрсэн.' : x.z < 21 ? '4s дүүрч байна, 3d хоосон.' : 'Энэ бол онцгой тохиолдол: 4s¹.'), ok: '4s-ийн дараа 3d дүүрнэ: шилжилтийн металлууд.' },
  { type: 'link', ask: 'Fe атом 2 электрон алдаж Fe²⁺ болов. 3d электроны тоо хэрхэн өөрчлөгдөх вэ?', before: { kind: 'boxes', z: 26 }, after: { kind: 'jump', n: 2, a: 'Fe', b: 'Cl₂' },
    chain: [{ mn: 'Электрон', en: 'electrons', before: '26', after: '24', note: '2-оор бага', hot: true }, { mn: '4s', en: '4s', before: '2', after: '0', note: 'түрүүлж алдана', hot: true }, { mn: '[Ar]', en: 'core', before: '18', after: '18', note: 'хэвээр' }, { mn: 'Цэнэг', en: 'charge', before: '0', after: '+2', note: '', hot: true }],
    options: ['6 хэвээр', '4 болно', '8 болно'], right: 0, ok: 'Fe [Ar] 3d⁶ 4s², Fe²⁺ [Ar] 3d⁶.', no: '4s электрон түрүүлж алдагдана. 3d⁶ хэвээр.' },
  { type: 'solve', kind: 'special', seed: 1003 },
];
