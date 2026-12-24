import { nocoef, nomass, invert } from '../common.js';
export default { nocoef, nomass,
  invert: { ...invert, name: 'Молийн харьцааг эсрэг авсан', why: 'Харьцаа эсрэг байна. Олох бодисын коэффициент хүртвэрт, өгсөн бодисынх хуваарьт орно.' },
  add: { name: 'Коэффициентийг нэмсэн', en: 'added, not multiplied', why: 'Коэффициентийг нэмдэггүй. Коэффициент бол харьцаа, үржүүлнэ.' },
  massratio: { name: 'Массыг коэффициентоор харьцуулсан', en: 'mass ratio, not mole ratio', why: 'Коэффициент молийн харьцаа заана, массын харьцаа биш. Эхлээд моль руу шилжүүлнэ.' },
};
