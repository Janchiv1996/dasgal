// Lesson: nephron. scene filter: what meets the filter (small or big). scene nephron: back = % of water taken back
export default [
  {
    type: 'predict',
    ask: 'Түүдгэнцэрийн _(glomerulus)_ шүүлтүүрээр аль бодисууд нэвтрэх вэ?',
    hint: 'Цус дээд талд. Доод талд анхдагч шээс.',
    options: [{ label: 'Глюкоз, шээг, ус', scene: { kind: 'filter', big: false } }, { label: 'Уураг, цусны эс', scene: { kind: 'filter', big: true } }],
    right: 0,
    ok: 'Жижиг молекулууд нэвтэрнэ. Уураг, цусны эс цусанд үлдэнэ.',
    no: 'Уураг, цусны эс шүүлтүүрийн нүхнээс том. Цусанд үлдэнэ.',
  },
  {
    type: 'explore',
    ask: 'Хоногт 180 л анхдагч шээс үүснэ. 1.8 л эцсийн шээс гарахад хэдэн хувь нь эргэн шимэгдэх вэ?',
    start: { p: 92 },
    sliders: [{ key: 'p', mn: 'Эргэн шимэгдэлт, %', en: 'reabsorption', min: 90, max: 100, step: 1 }],
    scene: x => ({ kind: 'nephron', back: x.p }),
    readout: x => `180 · {[r:${100 - x.p}]|100} = **${(1.8 * (100 - x.p)).toFixed(1)} л**`,
    unit: 'эцсийн шээс _(final urine)_',
    hit: x => x.p === 99, same: x => x.p, need: 1,
    tell: x => (x.p < 99 ? 'Шээс хэт их. Бие ус алдана.' : 'Шээс огт гарахгүй. Шээг цусанд хуримтлагдана.'),
    ok: '99 % нь цус руу буцна. Хоногт 1.8 л л гарна.',
  },
  {
    type: 'link',
    ask: 'Халуун өдөр ус бага уув. Шээсний хэмжээ хэрхэн өөрчлөгдөх вэ?',
    before: { kind: 'nephron', back: 97 }, after: { kind: 'nephron', back: 100 },
    chain: [
      { mn: 'Цусан дахь ус', en: 'water in blood', before: 'хэвийн', after: 'бага', note: 'буурсан', hot: true },
      { mn: 'Антидиуретик даавар', en: 'ADH', before: 'бага', after: 'их', note: 'ихэссэн', hot: true },
      { mn: 'Эргэн шимэгдэлт', en: 'reabsorption', before: 'бага', after: 'их', note: 'ихэссэн', hot: true },
      { mn: 'Шээс', en: 'urine', before: 'их', after: 'бага', note: 'бараан өнгөтэй', hot: true }],
    options: ['Ихэснэ', 'Өөрчлөгдөхгүй', 'Буурна'], right: 2,
    ok: 'ADH ихсэж, ус илүү эргэн шимэгдэнэ. Шээс бага гарна.',
    no: 'Бие усаа хэмнэнэ. ADH ихсэж, ус илүү эргэн шимэгдэнэ.',
  },
  { type: 'solve', kind: 'amount', seed: 1003 },
];
