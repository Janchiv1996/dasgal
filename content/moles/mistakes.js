// Same shape as conc/mistakes.js
export default {
  invert: { clip: 'weigh', name: 'Хуваарь, хүртвэрийг сольсон', en: 'fraction upside down', why: 'Хуваарь, хүртвэрийн байр солигдсон байна. n = {m|M}' },
  mul: { clip: 'weigh', name: 'Хуваахын оронд үржүүлсэн', en: 'multiplied, not divided', why: 'Массыг молийн массаар үржүүлсэн байна. Моль олоход хуваана.' },
  div: { clip: 'weigh', name: 'Үржүүлэхийн оронд хуваасан', en: 'divided, not multiplied', why: 'Молийг молийн масст хуваасан байна. Масс олоход үржүүлнэ.' },
  shift: { name: 'Таслалын байр алдсан', en: 'decimal point', why: 'Таслал нэг орноор шилжсэн байна.' },
  molecule: { clip: 'inside', name: 'Молекул ба атомын тоог хольсон', en: 'molecules and atoms', why: 'Энэ бол молекулын моль. Нэг молекулд хэдэн атом байгааг тооцоогүй байна.' },
  allatoms: { clip: 'inside', name: 'Бүх атомыг тоолсон', en: 'counted every atom', why: 'Молекулын бүх атомыг тоолсон байна. Зөвхөн асуусан элементийн атомыг тоолно.' },
  divindex: { clip: 'inside', name: 'Индексэд хуваасан', en: 'divided by the index', why: 'Индексэд хуваасан байна. Атомын моль нь молекулын мольоос олон тул үржүүлнэ.' },
};
