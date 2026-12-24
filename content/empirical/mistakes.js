// Same shape as conc/mistakes.js
export default {
  unreduced: { clip: 'empirical', name: 'Харьцааг хураагаагүй', en: 'ratio not simplified', why: 'Энэ бол молекулын томьёо. Харьцааг хамгийн бага бүхэл тоо болтол хураана.' },
  onlyone: { name: 'Нэг индексийг л өөрчилсөн', en: 'only one index changed', why: 'Зөвхөн эхний индекс өөрчлөгдсөн байна. Хоёр индекс ижил дахин өөрчлөгдөнө.' },
  noindex: { name: 'Индексийг хаясан', en: 'index left out', why: 'Индекс алга. Элементүүдийн атомын тоо тэнцүү биш.' },
  massratio: { clip: 'samecount', name: 'Массын харьцааг авсан', en: 'mass ratio used', why: 'Массын _(mass)_ харьцааг шууд авсан байна. Эхлээд элемент бүрийн молийг олно.' },
  swapped: { name: 'Индексийг сольсон', en: 'indices swapped', why: 'Индексүүд байраа сольсон байна. Их мольтой элемент их индекстэй.' },
  rounded: { name: 'Харьцааг тоймлосон', en: 'ratio rounded', why: 'Харьцааг тоймлосон байна. 1 : 1.5 бол 2 : 3, хоёуланг 2-оор үржүүлнэ.' },
  stopped: { name: 'Эмпирик томьёонд зогссон', en: 'stopped at the empirical formula', why: 'Энэ бол эмпирик томьёо. Молийн массыг харьцуулж k-г олно.' },
  added: { name: 'k-г нэмсэн', en: 'k added, not multiplied', why: 'Индексэд k-г нэмсэн байна. Индекс бүрийг k-аар үржүүлнэ.' },
};
