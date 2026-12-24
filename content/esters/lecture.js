// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { mn: 'Карбон хүчил', en: 'carboxylic acid', show: { kind: 'chain', parts: ['CH₃', 'COOH'], hot: [1] }, say: ['–COOH бүлэгтэй сул хүчил. Этаны хүчил: цуу.', 'Карбонаттай урвалд орж CO₂ ялгаруулна.'] },
  { clip: 'esters' },
  { mn: 'Эфирийг нэрлэх', en: 'naming esters', big: 'CH₃COOCH₃', show: { kind: 'chain', parts: ['CH₃', 'COO', 'CH₃'], hot: [2] }, say: ['Спиртийн хэсэг эхэнд, хүчлийн хэсэг төгсгөлд.', 'Метанол, этаны хүчлээс: **метил этаноат**.'] },
  { mn: 'Тэнцвэрийг шилжүүлэх', en: 'getting more ester', show: { kind: 'reactor', a: 12, b: 6 }, to: { kind: 'reactor', a: 6, b: 12 }, say: ['Эфиржих урвал эргэнэ. Концентрацтай H₂SO₄ катализатор болж, ус авна.', 'Шүлттэй халаахад эфир буцаж задарна: гидролиз.'] },
  { sum: ['Хүчил + спирт ⇄ эфир + ус.', 'Хүчлээс OH, спиртээс H сална.', 'Эфир жимсний үнэртэй.'] },
];
