export default [
  { type: 'predict', ask: 'Цайрыг CuSO₄ уусмалд дүрэв. Электрон хаашаа шилжих вэ?', hint: 'Цайр уусаж, улаан зэс бууна.',
    options: [{ label: 'Zn → Cu²⁺', scene: { kind: 'jump', n: 2, a: 'Zn', b: 'Cu²⁺' } }, { label: 'Cu²⁺ → Zn', scene: { kind: 'jump', n: 2, a: 'Cu²⁺', b: 'Zn' } }], right: 0, ok: 'Zn 2 электрон алдаж Zn²⁺ болно: исэлдэв _(oxidation)_.', no: 'Cu²⁺ электрон дутуу. Zn-ээс 2 электрон авч Cu болно.' },
  { type: 'explore', ask: 'KMnO₄-ийн Mn-ий исэлдэхүйн хэмийг ол. Нийлбэр 0 болно.', start: { x: 2 }, sliders: [{ key: 'x', mn: 'Mn-ий исэлдэхүйн хэм', en: 'oxidation number', min: 1, max: 8, step: 1 }], scene: x => ({ kind: 'balance', l: 1 + x.x, r: 8 }),
    readout: x => `[r:(+1) + (+${x.x})] + [b:4 · (−2)] = **${x.x - 7 > 0 ? '+' : x.x < 7 ? '−' : ''}${Math.abs(x.x - 7)}**`, unit: 'K +1, O −2', hit: x => x.x === 7, same: () => 1, need: 1, tell: x => (x.x < 7 ? 'Нийлбэр сөрөг байна.' : 'Нийлбэр эерэг байна.'), ok: 'Mn +7. Хүчтэй исэлдүүлэгч.' },
  { type: 'link', ask: 'Zn + Cu²⁺ → Zn²⁺ + Cu. Cu-ийн исэлдэхүйн хэм буурав. Cu²⁺ ямар үүрэгтэй вэ?', before: { kind: 'tube', color: '#74BFFF', metal: '#98A2B3' }, after: { kind: 'tube', color: '#E8F3FF', metal: '#98A2B3', coat: '#C96A3B' },
    chain: [{ mn: 'Zn', en: 'zinc', before: '0', after: '+2', note: 'исэлдсэн', hot: true }, { mn: 'Электрон', en: 'electrons', before: 'Zn-д', after: 'Cu-д', note: '2 шилжсэн', hot: true }, { mn: 'Cu', en: 'copper', before: '+2', after: '0', note: 'ангижирсан', hot: true }, { mn: 'SO₄²⁻', en: 'sulfate ion', before: 'уусмалд', after: 'уусмалд', note: 'хэвээр' }],
    options: ['Исэлдүүлэгч', 'Ангижруулагч', 'Катализатор'], right: 0, ok: 'Cu²⁺ электрон авч цайрыг исэлдүүлсэн.', no: 'Cu²⁺ электрон авсан. Электрон авдаг бодис бусдыг исэлдүүлнэ.' },
  { type: 'solve', kind: 'ion', seed: 1003 },
];
