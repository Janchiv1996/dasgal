// The explanation part of this lesson: every formula and idea its problems need. How a page is written: js/ui/learn.js
export default [
  { mn: 'Уусах дүрэм', en: 'solubility rules', kinds: ['rules'], show: { kind: 'tube', color: '#E8F3FF', solid: '#fff' },
    keys: [['Na⁺, K⁺, NH₄⁺', 'бүх давс нь уусна', 'always soluble'], ['NO₃⁻', 'бүх нитрат уусна', 'nitrates'], ['Cl⁻', 'уусна, AgCl, PbCl₂-оос бусад', 'chlorides'], ['SO₄²⁻', 'уусна, BaSO₄, PbSO₄-оос бусад', 'sulfates'], ['CO₃²⁻, OH⁻', 'уусдаггүй, Na⁺, K⁺, NH₄⁺-ынхоос бусад', 'carbonates, hydroxides']],
    say: ['Давс уусах эсэхийг хоёр ионоор нь шүүнэ.', 'Pb(NO₃)₂: нитрат тул уусна. Na₂CO₃: натрийн давс тул уусна. CaCO₃ уусдаггүй.', 'Ca(OH)₂, CaSO₄ бага зэрэг уусдаг.'] },
  { mn: 'Тунадас буух эсэхийг таамаглах', en: 'predicting a precipitate', kinds: ['mix'], big: 'AB + CD → AD + CB', show: { kind: 'tube', color: '#EAF4FF', solid: '#FFC21A' },
    say: ['Хоёр уусмалд дөрвөн ион бий. Эерэг ион нөгөө уусмалын сөрөг ионтой нийлж болох хоёр хослолыг бичнэ.', 'Аль нэг хослол уусдаггүй бол тунадас _(precipitate)_ бууна. Хоёулаа уусдаг бол урвал явагдахгүй.', 'Pb(NO₃)₂ + KI: PbI₂ уусдаггүй, KNO₃ уусна. Шар тунадас бол PbI₂.', 'Өнгө: AgCl, BaSO₄ цагаан, PbI₂ шар, Cu(OH)₂ цайвар хөх.'] },
  { mn: 'Хураангуй ионт тэгшитгэл', en: 'net ionic equation', kinds: ['ionic'], big: 'Ba²⁺ + SO₄²⁻ → BaSO₄',
    say: ['Уусдаг давсыг ионоор нь, тунадас, ус, хийг бүтэн томьёогоор бичнэ.', 'BaCl₂ + K₂SO₄: Ba²⁺ + 2Cl⁻ + 2K⁺ + SO₄²⁻ → BaSO₄ + 2K⁺ + 2Cl⁻.', 'Хоёр талд өөрчлөгдөөгүй байгаа ионыг оролцохгүй ион _(spectator ion)_ гэнэ. Энд K⁺, Cl⁻.', 'Тэдгээрийг хасахад хураангуй ионт тэгшитгэл үлдэнэ. Атом, цэнэг хоёр талд тэнцүү байна.'] },
];
