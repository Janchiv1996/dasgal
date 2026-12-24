import { invert, nocoef, nomass, shift } from '../common.js';
export default { nocoef, nomass,
  invert: { ...invert, why: 'Хуваарь, хүртвэрийн байр солигдсон. Гарц, цэвэршил 100 %-иас ихгүй.' },
  shift: { ...shift, name: '100 %-иар үржүүлээгүй', en: 'fraction, not percent', why: 'Энэ бол харьцаа. Хувиар илэрхийлэхдээ 100 %-иар үржүүлнэ.' },
  lost: { clip: 'yield', name: 'Алдагдлыг олсон', en: 'loss, not yield', why: 'Энэ бол алдагдсан хэсэг. Гарц бол гарган авсан хэсэг.' },
  full: { clip: 'yield', name: 'Гарцыг тооцоогүй', en: 'yield ignored', why: 'Энэ бол онолын масс. Гарцаар үржүүлж туршилтын массыг олно.' },
  impure: { clip: 'purity', name: 'Хольцын хувийг олсон', en: 'impurity, not purity', why: 'Энэ бол хольцын хувь. Цэвэршлийн зэрэг бол цэвэр бодисын хувь.' },
  waste: { name: 'Хаягдлын хувийг олсон', en: 'waste, not product', why: 'Энэ бол хэрэггүй бүтээгдэхүүний хувь.' },
  law: { clip: 'rearrange', name: 'Масс хадгалагдахыг орхисон', en: 'conservation of mass', why: 'Урвалд атом устахгүй, шинээр үүсэхгүй. Масс хадгалагдана.' },
  hidden: { name: 'Гарцын хязгаарыг орхисон', en: 'limit of the yield', why: 'Онолын масс тэгшитгэлээс гардаг. Гарц үүнээс хэтрэхгүй.' },
  one: { name: 'Нэмэлт бүтээгдэхүүнийг анзаараагүй', en: 'by-products', why: 'Энэ урвал хоёр бүтээгдэхүүнтэй. Атомын нэг хэсэг хэрэггүй бүтээгдэхүүнд орно.' },
};
