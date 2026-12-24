export default [
  { type: 'predict', ask: 'Аль нь амин хүчил вэ?', hint: 'Нэг молекулд амин, карбоксил бүлэг.', options: [{ label: 'A', scene: { kind: 'chain', parts: ['CH₃', 'CH₂', 'NH₂'], hot: [2] } }, { label: 'B', scene: { kind: 'chain', parts: ['NH₂', 'CH₂', 'COOH'], hot: [0, 2] } }], right: 1, ok: 'Глицин: хамгийн энгийн амин хүчил.', no: 'A бол этиламин. –COOH бүлэггүй.' },
  { type: 'explore', ask: 'Амин хүчлийг холбож 6 H₂O ялгаруул.', start: { n: 2 }, sliders: [{ key: 'n', mn: 'Амин хүчлийн тоо', en: 'amino acids', min: 2, max: 10, step: 1 }], scene: x => ({ kind: 'beadchain', n: x.n }), readout: x => `Пептидийн холбоо [r:${x.n - 1}],  ялгарсан ус **${x.n - 1}**`, unit: 'поликонденсац _(condensation)_', hit: x => x.n === 7, same: () => 1, need: 1, tell: x => (x.n < 7 ? 'Ус цөөн ялгарсан.' : 'Ус олон ялгарсан.'), ok: '7 амин хүчил, 6 холбоо, 6 H₂O.' },
  { type: 'molecule', mol: ['glycine'], ask: 'Глициний дунд талын C атом хэдэн H атомтай вэ?',
    options: ['1', '2', '3'], right: 1, ok: '2 H, нэг –NH₂, нэг –COOH. Бусад амин хүчилд нэг H-ийн оронд R бүлэг байна.', no: 'N болон –COOH бүлгийн хооронд байгаа C атомыг ол.' },
  { type: 'link', ask: 'Глициний уусмалд хүчил нэмэв. Ион нь аль электрод руу хөдлөх вэ?', before: { kind: 'chain', parts: ['H₃N⁺', 'CH₂', 'COO⁻'], hot: [0] }, after: { kind: 'chain', parts: ['H₃N⁺', 'CH₂', 'COOH'], hot: [0] },
    chain: [{ mn: '–COO⁻', en: 'acid end', before: '−1', after: '0', note: 'H⁺ авсан', hot: true }, { mn: '–NH₃⁺', en: 'amine end', before: '+1', after: '+1', note: 'хэвээр' }, { mn: 'Нийт цэнэг', en: 'total charge', before: '0', after: '+1', note: 'эерэг', hot: true }, { mn: 'pH', en: 'pH', before: '6', after: '1', note: 'буурсан', hot: true }],
    options: ['Хөдлөхгүй', 'Сөрөг электрод', 'Эерэг электрод'], right: 1, ok: 'Эерэг ион катод руу хөдөлнө: электрофорез.', no: 'Нийт цэнэг +1 болсон. Сөрөг электрод руу татагдана.' },
  { type: 'solve', kind: 'aminoacid', seed: 1003 },
];
