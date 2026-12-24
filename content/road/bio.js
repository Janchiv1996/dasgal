// The biology roadmap: units in order, topics in order. Same shape as chem.js
export default [
  { id: 'organs', mn: 'Эс ба эрхтэн', en: 'cells and organs', grade: '10-р анги', topics: {
    enzyme: { mn: 'Энзим', en: 'enzyme', art: { kind: 'lock', shape: 'wedge' }, question: 'Халуурах үед биеийн энзимд юу тохиолддог вэ?' },
    osmosis: { mn: 'Осмос', en: 'osmosis', art: { kind: 'plant', c: 0, change: 20 }, question: 'Давс цацсан өргөст хэмхнээс ус яагаад гардаг вэ?' },
    respiration: { mn: 'Эсийн амьсгал', en: 'cellular respiration', art: { kind: 'cell', g: 1, o: 6, atp: 32 }, question: 'Хурдан гүйхэд булчин яагаад ядардаг вэ?' },
    nephron: { mn: 'Нефрон', en: 'nephron', art: { kind: 'nephron', back: 97 }, question: 'Хоногт 180 литр шингэн шүүгдэнэ. Яагаад 1.8 литр л гардаг вэ?' },
  } },
];
