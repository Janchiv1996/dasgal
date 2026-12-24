// Same shape as conc/mistakes.js
export default {
  excess: { clip: 'tables', name: 'Илүүдэл урвалжаар тооцсон', en: 'excess reagent used', why: 'Илүүдэл урвалжаар _(excess reagent)_ тооцсон байна. Бүтээгдэхүүний хэмжээг түрүүлж дуусах урвалж тодорхойлно.' },
  sum: { clip: 'halve', name: 'Молиудыг нэмсэн', en: 'moles added', why: 'Урвалжуудын молийг нэмсэн байна. Тэгшитгэлийн коэффициентээр тооцно.' },
  nocoef: { clip: 'fewer', name: 'Коэффициентийг орхисон', en: 'coefficient ignored', why: 'Молийг коэффициентэд хуваагаагүй байна.' },
  used: { clip: 'limmol', name: 'Зарцуулагдсаныг хариулсан', en: 'used amount', why: 'Энэ бол урвалд зарцуулагдсан хэмжээ. Анхны хэмжээнээс хасна.' },
  start: { clip: 'limmol', name: 'Анхны хэмжээг хариулсан', en: 'starting amount', why: 'Энэ бол анхны хэмжээ. Нэг хэсэг нь урвалд зарцуулагдсан.' },
  diff: { clip: 'limmol', name: 'Молиудыг шууд хассан', en: 'moles subtracted', why: 'Хоёр урвалжийн молийг шууд хассан байна. Урвалжууд коэффициентийн харьцаагаар зарцуулагдана.' },
  nomass: { clip: 'weigh', name: 'Моль олоод зогссон', en: 'stopped at moles', why: 'Энэ бол моль. Грамм олохын тулд молийн массаар үржүүлнэ.' },
};
