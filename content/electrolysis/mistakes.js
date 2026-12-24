import { invert } from '../common.js';
export default { invert,
  electrode: { name: 'Анод, катодыг сольсон', en: 'electrodes swapped', why: 'Катод сөрөг: эерэг ион ирж ангижирна. Анод эерэг: сөрөг ион ирж исэлдэнэ.' },
  water: { name: 'Усны оролцоог андуурсан', en: 'role of water', why: 'Хайлмалд ус байхгүй. Уусмалд идэвхтэй металлын оронд H₂, SO₄²⁻, NO₃⁻-ын оронд O₂ ялгарна.' },
  cell: { name: 'Гальваны хэлхээтэй хольсон', en: 'electrolysis or galvanic cell', why: 'Электролиз аяндаа явагддаггүй урвалыг гадны гүйдлээр явуулна.' },
  active: { name: 'Электродын төрлийг орхисон', en: 'active electrode', why: 'Зэс анод өөрөө исэлдэж уусна. Бал чулуу, цагаан алт уусдаггүй.' },
  noz: { name: 'Электроны тоог тооцоогүй', en: 'charge of the ion', why: 'Ионы цэнэгийн тоогоор электрон хэрэгтэй: Cu²⁺ 2, Al³⁺ 3, Ag⁺ 1.' },
  minutes: { name: 'Минутыг секунд болгоогүй', en: 'minutes, not seconds', why: 'Q = It томьёонд t секундээр орно.' },
  nomass: { name: 'Моль олоод зогссон', en: 'stopped at moles', why: 'Энэ бол моль. Молийн массаар үржүүлж масс олно.' },
  nomol: { name: 'Металлын молийг тооцоогүй', en: 'moles of metal ignored', why: 'Энэ бол 1 моль металлд хэрэгтэй электрон. Өгсөн мольд үржүүлнэ.' },
};
