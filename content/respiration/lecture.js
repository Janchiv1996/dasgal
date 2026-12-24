// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'respiration' },
  { mn: 'Нийт тэгшитгэл', en: 'overall equation', big: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', show: { kind: 'cell', g: 1, o: 6, atp: 32 }, say: ['Глюкозын энерги ГФА _(ATP)_ болж хадгалагдана.', 'Гликолиз: эсийн сийвэнд, 2 ГФА. Митохондрид: 30 ГФА.'] },
  { mn: 'Хүчилтөрөгчгүй үед', en: 'anaerobic respiration', show: { kind: 'cell', g: 1, o: 6, atp: 32 }, to: { kind: 'cell', g: 1, o: 0, atp: 2 }, say: ['Зөвхөн гликолиз явагдана: 2 ГФА.', 'Булчинд сүүний хүчил үүснэ.', 'Хөрөнгөнд этилийн спирт, CO₂ үүснэ.'] },
  { sum: ['Эсийн амьсгал амьд эс бүрд үргэлж явагдана.', 'O₂-той: 32 ГФА. O₂-гүй: 2 ГФА.', 'Амьсгалах нь хий солилцоо, эсийн амьсгалаас өөр.'] },
];
