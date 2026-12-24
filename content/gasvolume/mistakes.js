import { mul, div, cm3, nocoef, nomass, invert } from '../common.js';
export default { mul, div, cm3, nocoef, nomass, invert,
  old: { name: 'Молийн массаар үржүүлсэн', en: 'molar mass, not molar volume', why: 'Энэ бол хийн масс. Эзлэхүүн олохдоо молийн эзлэхүүн Vₘ-ээр үржүүлнэ.' },
  nomol: { name: 'Моль руу шилжүүлээгүй', en: 'moles skipped', why: 'Моль алхам алгассан. Эзлэхүүн, масс хоёр моль дундуур холбогдоно.' },
};
