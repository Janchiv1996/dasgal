import { invert } from '../common.js';
export default { invert,
  state: { name: 'Энтропийн дарааллыг андуурсан', en: 'entropy of states', why: 'Жижиг хэсгийн байрлах боломж олон бол энтропи их: хий > шингэн > хатуу.' },
  gas: { name: 'Хийн молийг тоолоогүй', en: 'count moles of gas', why: 'Хийн моль олшровол ∆S > 0, цөөрвөл ∆S < 0.' },
  units: { name: 'Ж, кЖ-г хольсон', en: 'J and kJ mixed', why: '∆H кЖ, ∆S Ж нэгжтэй. Нэг нэгжид шилжүүлнэ: 1 кЖ = 1000 Ж.' },
  plus: { name: 'Хасахын оронд нэмсэн', en: 'plus, not minus', why: '∆G = ∆H − T∆S. Сөрөг ∆S-ийн хаалтыг анхаар.' },
  celsius: { name: 'Цельсийн градус хэрэглэсэн', en: 'Celsius used', why: 'T кельвинээр орно: T = t + 273.' },
  table: { name: '∆H, ∆S-ийн нийлбэр нөлөөг андуурсан', en: 'signs of both', why: '∆G = ∆H − T∆S. ∆S эерэг бол өндөр температур, сөрөг бол бага температур тустай.' },
  speed: { name: 'Боломж, хурдыг хольсон', en: 'possible is not fast', why: '∆G урвал явагдах боломжийг, идэвхжлийн энерги хурдыг тодорхойлно.' },
  eqg: { name: 'Тэнцвэрийн ∆G-г андуурсан', en: 'zero at equilibrium', why: 'Тэнцвэрт аль ч тийш шилжих шалтгаангүй: ∆G = 0.' },
};
