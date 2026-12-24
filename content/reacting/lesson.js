export default [
  { type: 'predict', ask: '2H₂ + O₂ → 2H₂O. 4 H₂ молекулд хэдэн O₂ хэрэгтэй вэ?', hint: 'Улаан: H₂. Хөх: O₂.',
    options: [{ label: '4', scene: { kind: 'sets', h: 4, o: 4, plain: true } }, { label: '2', scene: { kind: 'sets', h: 4, o: 2, plain: true } }], right: 1,
    ok: '2 H₂ тутамд 1 O₂ хэрэгтэй.', no: '2 H₂ тутамд 1 O₂ л зарцуулагдана. 4 O₂ бол илүүднэ.' },
  { type: 'explore', ask: '2Mg + O₂ → 2MgO. 80 г MgO гаргах Mg-ийн массыг ол.', start: { m: 12 },
    sliders: [{ key: 'm', mn: 'Mg-ийн масс, г', en: 'mass of magnesium', min: 12, max: 72, step: 12 }], scene: x => ({ kind: 'bars', v: [x.m, x.m * 32 / 48, x.m * 80 / 48], l: ['Mg', 'O₂', 'MgO'], hot: 2 }),
    readout: x => `n(Mg) = {[r:${x.m}]|24} = ${x.m / 24} моль,  m(MgO) = ${x.m / 24} · 40 = **${x.m / 24 * 40} г**`, unit: 'M(Mg) = 24 г/моль, M(MgO) = 40 г/моль',
    hit: x => x.m === 48, same: () => 1, need: 1, tell: x => (x.m < 48 ? 'MgO 80 г хүрэхгүй байна.' : 'MgO 80 г-аас их болсон.'), ok: '48 г Mg, 32 г O₂, 80 г MgO. Масс хадгалагдана.' },
  { type: 'link', ask: '2H₂ + O₂ → 2H₂O. O₂-ийн молийг 2 дахин ихэсгэв, H₂ хангалттай. Усны масс хэрхэн өөрчлөгдөх вэ?', before: { kind: 'sets', h: 4, o: 2 }, after: { kind: 'sets', h: 8, o: 4 },
    chain: [{ mn: 'n(O₂)', en: 'moles of oxygen', before: '2 моль', after: '4 моль', note: '2 дахин их', hot: true }, { mn: 'Харьцаа', en: 'ratio', before: '1 : 2', after: '1 : 2', note: 'хэвээр' }, { mn: 'n(H₂O)', en: 'moles of water', before: '4 моль', after: '8 моль', note: '2 дахин их', hot: true }, { mn: 'm(H₂O)', en: 'mass of water', before: '72 г', after: '144 г', note: '2 дахин их', hot: true }],
    options: ['4 дахин ихэснэ', '2 дахин ихэснэ', 'Өөрчлөгдөхгүй'], right: 1, ok: 'Харьцаа тогтмол тул ус мөн 2 дахин их.', no: 'Харьцаа 1 : 2 хэвээр. O₂ 2 дахин их бол ус 2 дахин их.' },
  { type: 'solve', kind: 'mass', seed: 1003 },
];
