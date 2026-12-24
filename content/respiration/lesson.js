// Lesson: cellular respiration. scene cell: g glucose, o oxygen molecules, atp made
const atp = x => { const full = Math.min(x.g, Math.floor(x.o / 6)); return full * 32 + (x.g - full) * 2; };
export default [
  {
    type: 'predict',
    ask: 'Хоёр эсэд нэг нэг глюкоз _(glucose)_ орлоо. Аль нь ГФА (ATP) олон үүсгэх вэ?',
    hint: 'Улаан: глюкоз. Хөх: O₂.',
    options: [{ label: 'O₂-той', scene: { kind: 'cell', g: 1, o: 6 } }, { label: 'O₂-гүй', scene: { kind: 'cell', g: 1, o: 0 } }],
    right: 0,
    ok: 'O₂ байвал 32 ГФА, байхгүй бол 2 ГФА.',
    no: 'O₂ байхгүй үед глюкоз дутуу задарна. 32 биш, 2 ГФА үүснэ.',
  },
  {
    type: 'explore',
    ask: 'Глюкоз, O₂ хоёулаа бүрэн зарцуулагдах харьцааг хоёр өөр аргаар гарга.',
    start: { g: 1, o: 3 },
    sliders: [
      { key: 'g', mn: 'Глюкоз', en: 'glucose', min: 1, max: 4, step: 1 },
      { key: 'o', mn: 'Хүчилтөрөгч', en: 'oxygen', min: 0, max: 24, step: 3 }],
    scene: x => ({ kind: 'cell', g: x.g, o: x.o, atp: atp(x) }),
    readout: x => `C₆H₁₂O₆ : O₂ = [r:${x.g}] : [b:${x.o}],  **${atp(x)} ГФА**`,
    unit: 'үүссэн ГФА _(ATP)_',
    hit: x => x.o === 6 * x.g, same: x => x.g, need: 2,
    tell: x => (x.o < 6 * x.g ? 'O₂ дутаж байна. Зарим глюкоз анаэробоор задарна.' : 'O₂ илүүдэж байна.'),
    more: 'Нэг аргыг оллоо. Глюкозын тоог өөрчилж дахин гарга.',
    ok: '1 глюкозод 6 O₂ хэрэгтэй. C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
  },
  {
    type: 'link',
    ask: 'Хурдан гүйхэд булчинд O₂ дутав. Нэг глюкозоос үүсэх ГФА хэрхэн өөрчлөгдөх вэ?',
    before: { kind: 'cell', g: 1, o: 6, atp: 32 }, after: { kind: 'cell', g: 1, o: 0, atp: 2 },
    chain: [
      { mn: 'Хүчилтөрөгч', en: 'oxygen', before: 'хангалттай', after: 'дутмаг', note: 'буурсан', hot: true },
      { mn: 'Байршил', en: 'place', before: 'митохондри', after: 'эсийн сийвэн', note: 'гликолиз', hot: true },
      { mn: 'Бүтээгдэхүүн', en: 'product', before: 'CO₂, H₂O', after: 'сүүний хүчил', note: 'булчинд', hot: true },
      { mn: 'ГФА', en: 'ATP', before: '32', after: '2', note: '16 дахин бага', hot: true }],
    options: ['Ихэснэ', 'Өөрчлөгдөхгүй', 'Буурна'], right: 2,
    ok: 'Митохондрид исэлдэлт явагдахгүй тул гликолизийн 2 ГФА л үлдэнэ.',
    no: 'O₂ дутвал митохондрид исэлдэлт явагдахгүй. Гликолизийн 2 ГФА л үлдэнэ.',
  },
  { type: 'solve', kind: 'atp', seed: 1002 },
];
