// Cellular respiration. Numbers follow Биологи 10: glycolysis 2 ATP, aerobic oxidation 30 ATP, 32 in all, 2830 kJ
import { concept } from '../concept.js';

const s = (mn, en, text) => [mn, en, text];
const ASK = [['CO₂', 'үүсэх'], ['H₂O', 'үүсэх'], ['O₂', 'зарцуулагдах']];

export default {
  equation: {
    level: 1, mistakes: ['one', 'atoms', 'added'],
    make(r) {
      const n = r.pick([2, 3, 4, 5, 10]), [f, verb] = r.pick(ASK);
      return {
        ask: `${n} молекул глюкоз _(glucose)_ бүрэн исэлдэхэд хэдэн молекул ${f} ${verb} вэ?`, unit: 'молекул',
        answer: 6 * n, wrong: { one: n, atoms: (f === 'CO₂' ? 18 : 12) * n, added: 6 + n },
        steps: [
          { mn: 'Тэгшитгэл', en: 'equation', text: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O' },
          { mn: 'Нэг глюкоз', en: 'one glucose', text: `1 глюкоз → [r:6 ${f}]` },
          { mn: 'Тооцоо', en: 'calculation', text: `${n} · [r:6] = **${6 * n} молекул**` }],
      };
    },
  },

  atp: {
    level: 2, mistakes: ['onlyglyc', 'minus', 'perone', 'aerobic'],
    make(r) {
      const n = r.pick([2, 3, 4, 5, 10]), air = r.next() < 0.6;
      return {
        ask: `${n} молекул глюкоз ${air ? 'аэроб' : 'анаэроб'} амьсгалаар _(${air ? 'aerobic' : 'anaerobic'})_ задрав. Нийт хэдэн молекул ГФА (ATP) үүсэх вэ?`, unit: 'ГФА',
        answer: (air ? 32 : 2) * n, wrong: air ? { onlyglyc: 2 * n, minus: 30 * n, perone: 32 } : { aerobic: [32 * n, 30 * n], perone: 2 },
        steps: [
          { mn: 'Гликолиз', en: 'glycolysis', text: 'Эсийн сийвэнд: 1 глюкоз → [b:2 ГФА]' },
          { mn: 'Аэроб исэлдэлт', en: 'aerobic oxidation', text: air ? 'Митохондрид: [r:30 ГФА], нийт 32' : 'Хүчилтөрөгчгүй тул явагдахгүй' },
          { mn: 'Тооцоо', en: 'calculation', text: `${n} · ${air ? 32 : 2} = **${(air ? 32 : 2) * n} ГФА**` }],
      };
    },
  },

  where: concept(3, [
    { ask: 'Гликолиз _(glycolysis)_ эсийн аль хэсэгт явагдах вэ?', right: 'Эсийн сийвэн', wrong: { place: ['Митохондри', 'Бөөм', 'Рибосом'] },
      steps: [s('Гликолиз', 'glycolysis', 'Хүчилтөрөгч хэрэггүй'), s('Байршил', 'place', '**Эсийн сийвэнд** _(cytoplasm)_'), s('Гарц', 'yield', '2 ГФА')] },
    { ask: 'Аэроб исэлдэлт _(aerobic oxidation)_ эсийн аль хэсэгт явагдах вэ?', right: 'Митохондри', wrong: { place: ['Эсийн сийвэн', 'Бөөм', 'Хлоропласт'] },
      steps: [s('Аэроб исэлдэлт', 'aerobic oxidation', 'Хүчилтөрөгчийн оролцоотой'), s('Байршил', 'place', '**Митохондрид**'), s('Гарц', 'yield', '30 ГФА')] },
    { ask: 'Хурдан гүйхэд булчинд хүчилтөрөгч дутав. Аль бодис хуримтлагдах вэ?', right: 'Сүүний хүчил', wrong: { waste: ['Этилийн спирт', 'Хүчилтөрөгч', 'Цардуул'] },
      steps: [s('Хүчилтөрөгч', 'oxygen', 'Дутмаг'), s('Амьсгал', 'respiration', 'Анаэроб'), s('Бүтээгдэхүүн', 'product', '**Сүүний хүчил** _(lactic acid)_, 2 ГФА')] },
    { ask: 'Хөрөнгө мөөг _(yeast)_ хүчилтөрөгчгүй орчинд юу үүсгэх вэ?', right: 'Этилийн спирт ба CO₂', wrong: { waste: ['Сүүний хүчил', 'Хүчилтөрөгч ба ус', 'Цардуул ба CO₂'] },
      steps: [s('Орчин', 'conditions', 'Хүчилтөрөгчгүй'), s('Амьсгал', 'respiration', 'Анаэроб'), s('Бүтээгдэхүүн', 'products', '**Этилийн спирт ба CO₂**, зуурмаг үүнээс болж хөөрнө')] },
    { ask: 'Эсийн амьсгал хүний биеийн хаана явагдах вэ?', right: 'Бүх амьд эсэд', wrong: { breathing: ['Зөвхөн уушгинд', 'Зөвхөн цусанд', 'Зөвхөн булчинд'] },
      steps: [s('Амьсгалах', 'breathing', 'Уушгинд хий солилцоно'), s('Эсийн амьсгал', 'cellular respiration', 'Глюкоз задарч энерги ялгарна'), s('Байршил', 'place', '**Амьд эс бүрд**')] },
    { ask: 'Ургамал эсийн амьсгалыг хэзээ явуулах вэ?', right: 'Өдөр ч, шөнө ч', wrong: { breathing: ['Зөвхөн шөнө', 'Зөвхөн өдөр', 'Ургамалд явагдахгүй'] },
      steps: [s('Фотосинтез', 'photosynthesis', 'Гэрэлд явагдана'), s('Эсийн амьсгал', 'cellular respiration', 'Гэрлээс хамаарахгүй'), s('Хугацаа', 'time', '**Өдөр шөнөгүй**, энерги үргэлж хэрэгтэй')] },
  ]),
};
