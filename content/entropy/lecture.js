// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'entropy' },
  { mn: 'Энтропийн өөрчлөлт', en: 'entropy change', big: '∆S = S(эцэс) − S(эх)', show: { kind: 'particles', state: 'solid' }, to: { kind: 'particles', state: 'gas' }, say: ['Хатуугаас шингэн, шингэнээс хий болоход энтропи ихэснэ.', 'Хийн моль олширвол ∆S > 0.', '2SO₂ + O₂ → 2SO₃: 3 мольоос 2 моль хий, ∆S < 0.'] },
  { mn: 'Гиббсийн энерги', en: 'Gibbs energy', big: '∆G = ∆H − T∆S', show: { kind: 'tower', up: 60, down: 40, l: ['∆H', 'T∆S'] }, to: { kind: 'tower', up: 60, down: 90, l: ['∆H', 'T∆S'] }, say: ['∆G < 0: аяндаа явагдана. ∆G = 0: тэнцвэр.', '∆S Ж/K байвал 1000-д хувааж кЖ/K болгоно.', 'T = {∆H|∆S}: урвал аяндаа явагдаж эхлэх температур.'] },
  { sum: ['Байрлах боломж олон бол энтропи их.', '∆G сөрөг бол урвал аяндаа явагдана.', 'Нэгжийг тааруулна: кЖ, Ж.'] },
];
