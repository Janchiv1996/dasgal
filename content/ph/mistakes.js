import { shift } from '../common.js';
export default { shift,
  noconvert: { name: 'Логарифм аваагүй', en: 'no logarithm', why: 'Энэ бол концентрац. pH = −lg[H⁺].' },
  poh: { name: 'pH, pOH хоёрыг сольсон', en: 'pH and pOH swapped', why: 'pH + pOH = 14. Хүчилд pH 7-оос бага, шүлтэд их гарах ёстой.' },
  natural: { name: 'ln хэрэглэсэн', en: 'natural logarithm', why: 'Аравтын логарифм lg хэрэглэнэ. Тооцоолуур дээр log товч.' },
  minus: { name: 'pH-ийг концентрац гэж авсан', en: 'pH is not a concentration', why: '[H⁺] = 10⁻ᵖᴴ. pH 3 бол 0.001 моль/дм³.' },
  two: { name: 'OH⁻-ийн тоог алдсан', en: 'number of OH groups', why: 'NaOH нэг, Ba(OH)₂, Ca(OH)₂ хоёр OH⁻ өгнө.' },
  nosub: { name: 'Саармагжсан хэсгийг хасаагүй', en: 'neutralised part', why: 'NaOH ижил молийн HCl-ийг саармагжуулна. Үлдсэн H⁺-ыг л тооцно.' },
  novolume: { name: 'Нийт эзлэхүүнийг аваагүй', en: 'total volume', why: 'Хольсны дараах эзлэхүүн хоёр уусмалын нийлбэр.' },
  log: { name: 'Логарифм шатлалыг орхисон', en: 'logarithmic scale', why: 'pH-ийн нэгж бүр [H⁺]-ын 10 дахин өөрчлөлт.' },
  kw: { name: 'Kw-г андуурсан', en: 'ionic product of water', why: '25 °C-т [H⁺] · [OH⁻] = 1.0 · 10⁻¹⁴. Цэвэр усанд тус бүр 10⁻⁷.' },
};
