export default [
  { type: 'predict', ask: 'Аль атом гадаад электроноо амархан алдах вэ?', hint: 'Гадаад электрон цөмөөс хэр хол байгааг хар.',
    options: [{ label: 'Li', scene: { kind: 'shells', list: [2, 1], name: 'Li' } }, { label: 'K', scene: { kind: 'shells', list: [2, 8, 8, 1], name: 'K' } }], right: 1,
    ok: 'K-ийн гадаад электрон цөмөөс хол, таталцал сул.', no: 'Li-ийн гадаад электрон цөмд ойрхон, хүчтэй татагдана.' },
  { type: 'explore', ask: 'Галогенуудын баганыг ол.', start: { c: 4 },
    sliders: [{ key: 'c', mn: 'Хүснэгтийн багана', en: 'column', min: 1, max: 18, step: 1 }], scene: x => ({ kind: 'table', hot: x.c }),
    readout: x => `${x.c}-р багана: **${{ 1: 'IA, шүлтийн металл', 2: 'IIA', 13: 'IIIA', 14: 'IVA', 15: 'VA', 16: 'VIA', 17: 'VIIA, галоген', 18: 'VIIIA, инертийн хий' }[x.c] || 'шилжилтийн металл'}**`, unit: 'бүлэг _(group)_',
    hit: x => x.c === 17, same: () => 1, need: 1, tell: x => (x.c < 3 ? 'Эдгээр металл электрон алддаг.' : x.c < 13 ? 'Шилжилтийн металлууд.' : x.c === 18 ? 'Инертийн хий. Галоген хажууд нь.' : 'Гадаад давхраанд 7 электронтой баганыг хай.'),
    ok: 'F, Cl, Br, I. Гадаад давхраанд 7 электрон.' },
  { type: 'link', ask: 'Литиэс кали руу бүлгийн дагуу доошиллоо. Устай урвалд орох идэвх хэрхэн өөрчлөгдөх вэ?', before: { kind: 'shells', list: [2, 1], name: 'Li' }, after: { kind: 'shells', list: [2, 8, 8, 1], name: 'K' },
    chain: [{ mn: 'Давхрааны тоо', en: 'shells', before: '2', after: '4', note: 'ихэссэн', hot: true }, { mn: 'Атомын радиус', en: 'radius', before: 'бага', after: 'их', note: 'ихэссэн', hot: true }, { mn: 'Цөмийн таталцал', en: 'attraction', before: 'хүчтэй', after: 'сул', note: 'буурсан', hot: true }, { mn: 'Гадаад электрон', en: 'outer electrons', before: '1', after: '1', note: 'хэвээр' }],
    options: ['Ихэснэ', 'Өөрчлөгдөхгүй', 'Буурна'], right: 0, ok: 'Электрон амархан салах тул урвал хүчтэй болно.', no: 'Гадаад электрон холдож, амархан салах болно. Идэвх ихэснэ.' },
  { type: 'solve', kind: 'react', seed: 1003 },
];
