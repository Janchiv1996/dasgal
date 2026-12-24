// The list of topics on the home page. art: a drawing from js/ui/scenes.js; question: the headline on the home page. ready: false shows a topic as coming soon.
// Adding a topic: make content/<id>/ (copy moles/), add a line here, run tests/run.js
export const UNITS = [
  { subject: 'chem', mn: 'Моль ба концентрац', en: 'mole and concentration', topics: ['moles', 'empirical', 'conc', 'limiting'] },
  { subject: 'bio', mn: 'Эс ба эрхтэн', en: 'cells and organs', topics: ['enzyme', 'osmosis', 'respiration', 'nephron'] },
];

export const TOPICS = {
  moles: { mn: 'Моль, молийн масс', en: 'mole, molar mass', art: { kind: 'molecules', n: 4 }, ready: true, load: () => import('./moles/index.js'),
    question: '1 моль усанд хэдэн моль устөрөгчийн атом бий вэ?' },
  empirical: { mn: 'Эмпирик томьёо', en: 'empirical formula', art: { kind: 'mix', a: 4, b: 6 }, ready: true, load: () => import('./empirical/index.js'),
    question: 'Fe₂O₃, Fe₄O₆ хоёрын эмпирик томьёо яагаад ижил вэ?' },
  conc: { mn: 'Молийн концентрац', en: 'molar concentration', art: { kind: 'beaker', n: 10, v: 50 }, ready: true, load: () => import('./conc/index.js'),
    question: 'Ижил хэмжээний давс хоёр саванд. Аль нь илүү концентрацтай вэ?' },
  limiting: { mn: 'Хязгаарлагч урвалж', en: 'limiting reagent', art: { kind: 'sets', h: 8, o: 2 }, ready: true, load: () => import('./limiting/index.js'),
    question: 'Талх хангалттай, бяслаг ганц. Хэдэн сэндвич гарах вэ?' },
  enzyme: { mn: 'Энзим', en: 'enzyme', art: { kind: 'lock', shape: 'wedge' }, ready: true, load: () => import('./enzyme/index.js'),
    question: 'Халуурах үед биеийн энзимд юу тохиолддог вэ?' },
  osmosis: { mn: 'Осмос', en: 'osmosis', art: { kind: 'plant', c: 0, change: 20 }, ready: true, load: () => import('./osmosis/index.js'),
    question: 'Давс цацсан өргөст хэмхнээс ус яагаад гардаг вэ?' },
  respiration: { mn: 'Эсийн амьсгал', en: 'cellular respiration', art: { kind: 'cell', g: 1, o: 6, atp: 32 }, ready: true, load: () => import('./respiration/index.js'),
    question: 'Хурдан гүйхэд булчин яагаад ядардаг вэ?' },
  nephron: { mn: 'Нефрон', en: 'nephron', art: { kind: 'nephron', back: 97 }, ready: true, load: () => import('./nephron/index.js'),
    question: 'Хоногт 180 литр шингэн шүүгдэнэ. Яагаад 1.8 литр л гардаг вэ?' },
};

const cache = {};
export async function loadTopic(id) {
  const info = TOPICS[id];
  if (!info?.ready) throw new Error(`topic "${id}" is not ready in content/topics.js`);
  return cache[id] ??= { id, ...info, ...(await info.load()).default };
}
