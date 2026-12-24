// Scientist badges. Each one is for the unit (or the single topic) closest to what the scientist discovered.
// key: 'unit:<unit id>' = every topic of the unit finished, 'topic:<topic id>' = that topic finished. who: a picture in assets/stickers/
export const STICKERS = {
  'topic:atom': { who: 'rutherford', name: 'Резерфорд', fact: 'Атомын цөмийг нээсэн.' },
  'unit:matter': { who: 'mendeleev', name: 'Менделеев', fact: 'Үелэх хүснэгт зохиож, олдоогүй элементүүдийн байрыг урьдчилан заасан.' },
  'unit:bonds': { who: 'dalton', name: 'Далтон', fact: 'Нэгдэл атомуудаас тогтмол харьцаагаар бүтдэгийг тайлбарласан.' },
  'unit:mole': { who: 'avogadro', name: 'Авогадро', fact: 'Ижил нөхцөлд ижил эзлэхүүнтэй хийд ижил тооны молекул байдаг гэсэн.' },
  'unit:reactions': { who: 'lavoisier', name: 'Лавуазье', fact: 'Шаталт бол хүчилтөрөгчтэй нэгдэх урвал гэдгийг харуулсан.' },
  'topic:equilibrium': { who: 'lechatelier', name: 'Ле Шателье', fact: 'Тэнцвэр ямар зүгт шилжихийг урьдчилан хэлэх зарчмыг гаргасан.' },
  'unit:energy': { who: 'nobel', name: 'Нобель', fact: 'Асар их энерги маш хурдан ялгаруулдаг динамитыг зохион бүтээсэн.' },
  'unit:structure': { who: 'bohr', name: 'Бор', fact: 'Электрон энергийн түвшинд байрладаг гэсэн загварыг гаргасан.' },
  'unit:acidbase': { who: 'arrhenius', name: 'Аррениус', fact: 'Хүчил усанд H⁺ ион үүсгэдгийг тайлбарласан.' },
  'topic:nuclear': { who: 'curie', name: 'Мари Кюри', fact: 'Полони, радий элементийг нээсэн.' },
  'unit:physical': { who: 'faraday', name: 'Фарадей', fact: 'Электролизийн хуулиудыг нээсэн.' },
  'unit:organic': { who: 'kekule', name: 'Кекуле', fact: 'Бензолын цагираг бүтцийг санал болгосон.' },
  'topic:enzyme': { who: 'pasteur', name: 'Пастер', fact: 'Исгэлтийг бичил биетэн явуулдгийг харуулсан.' },
  'unit:organs': { who: 'pavlov', name: 'Павлов', fact: 'Хоол боловсруулах тогтолцоог судалж, 1904 онд Нобелийн шагнал хүртсэн.' },
};
