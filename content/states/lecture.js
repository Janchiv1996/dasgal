// The lecture of this topic. How a page is written: js/ui/lecture.js
export default [
  { clip: 'states' },
  { mn: 'Кинетик загвар', en: 'kinetic model', show: { kind: 'particles', state: 'solid' }, to: { kind: 'particles', state: 'liquid' }, say: ['Бодис жижиг хэсгүүдээс _(particles)_ тогтоно. Тэдгээр үргэлж хөдөлгөөнтэй.', 'Халаахад хөдөлгөөн хурдасна, хөргөхөд удааширна.'] },
  { mn: 'Халаалтын муруй', en: 'heating curve', show: { kind: 'heating', x: 10 }, to: { kind: 'heating', x: 70 }, say: ['Хайлах, буцлах үед температур тогтмол байна.', 'Энэ үед дулаан жижиг хэсгүүдийн хоорондох таталцлын хүчийг давахад зарцуулагдана.'] },
  { sum: ['Хатуу, шингэн, хий жижиг хэсгүүдийн зай, хөдөлгөөнөөрөө ялгаатай.', 'Төлөв өөрчлөгдөхөд молекул өөрөө хэвээр.', 'Хайлах, буцлах үед температур тогтмол.'] },
];
