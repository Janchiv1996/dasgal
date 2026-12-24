// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'polarity' },
  { mn: 'Цахилгаан сөрөг чанар', en: 'electronegativity', show: { kind: 'dipole', d: 0, a: 'C', b: 'C' }, to: { kind: 'dipole', d: 4, a: 'C', b: 'F' }, say: ['Атом дундын хос электроныг өөр рүүгээ татах чадвар.', 'Хамгийн их нь F. Дараа нь O, Cl, N.', 'Ялгаа их бол холбоо илүү туйлт.'] },
  { mn: 'Молекул туйлт уу?', en: 'polar molecule', show: { kind: 'vsepr', b: 2, l: 0, c: 'C' }, to: { kind: 'vsepr', b: 2, l: 2, c: 'O' }, say: ['CO₂: хоёр туйлт холбоо эсрэг чиглэж тэнцэнэ. Молекул туйлгүй.', 'H₂O: V-хэлбэртэй, тэнцэхгүй. Молекул туйлт.'] },
  { sum: ['Өөр атомуудын хоорондох холбоо туйлт.', 'Тэгш хэмтэй молекул туйлгүй.', 'Холбоо, хэлбэр хоёрыг хамтад нь харна.'] },
];
