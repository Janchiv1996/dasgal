// The explanation part of this lesson: every formula and idea its problems need. How a page is written: js/ui/learn.js
export default [
  { mn: 'Ksp-ийн илэрхийлэл', en: 'Ksp expression', kinds: ['write'], big: 'Ksp = [Mⁿ⁺]ᵃ · [Xᵐ⁻]ᵇ', show: { kind: 'tube', color: '#EAF4FF', solid: '#B5432A' },
    keys: ['Ksp', ['[Mⁿ⁺], [Xᵐ⁻]', 'ханасан уусмал дахь ионы концентрац', 'ion concentrations', 'моль/дм³'], ['a, b', 'ионы тоо: томьёоны индекс', 'number of ions']],
    say: ['Уусдаггүй гэдэг давс ч маш бага уусна. Ханасан уусмалд тэнцвэр тогтоно: Ag₂CrO₄(хат) ⇄ 2Ag⁺ + CrO₄²⁻.', 'Хатуу бодисыг илэрхийлэлд бичихгүй. Ионы өмнөх коэффициент зэрэг болно.', 'Ag₂CrO₄: Ksp = [Ag⁺]² · [CrO₄²⁻].'] },
  { mn: 'Уусах чанараас Ksp', en: 'Ksp from solubility', kinds: ['froms'], big: ['MX: Ksp = S²', 'MX₂: Ksp = S · (2S)² = 4S³'],
    keys: ['Ksp', ['S', 'уусах чанар: 1 дм³-д уусах моль', 'solubility', 'моль/дм³'], ['MX, MX₂', 'давсны ерөнхий томьёо: M металл, X анион', 'type of salt']],
    say: ['MX уусахад [M⁺] = [X⁻] = S.', 'MX₂ уусахад [M²⁺] = S, [X⁻] = 2S. Эхлээд 2S-ийг квадрат зэрэгт дэвшүүлнэ: (2S)² = 4S².'] },
  { mn: 'Ksp-ээс уусах чанар', en: 'solubility from Ksp', kinds: ['tos'], big: 'S = √Ksp',
    keys: [['S', 'уусах чанар', 'solubility', 'моль/дм³'], 'Ksp'],
    say: ['MX давсанд Ksp = S², тиймээс квадрат язгуур авна.', 'MX₂ давсанд S = ∛({Ksp|4}).', 'Ижил төрлийн давсуудыг л Ksp-ээр шууд харьцуулна: AgI < AgBr < AgCl.'] },
  { mn: 'Тунадас буух эсэх, ижил ион', en: 'will it precipitate, common ion', kinds: ['predict'], big: 'Q > Ksp: тунадас бууна', show: { kind: 'tube', color: '#EAF4FF', solid: '#fff' },
    keys: [['Q', 'одоогийн ионы концентрацын үржвэр', 'ion product'], 'Ksp'],
    say: ['Q-г Ksp-тай ижил томьёогоор, өгсөн концентрацаар бодно. Q < Ksp бол уусмал ханаагүй, тунадас буухгүй.', 'Ижил ион: NaCl уусмалд Cl⁻ аль хэдийн байгаа тул AgCl-ийн тэнцвэр зүүн тийш шилжиж, уусах чанар буурна.', 'Хүчил OH⁻-ийг зарцуулдаг тул Mg(OH)₂ хүчилд илүү уусна. Ksp өөрчлөгдөхгүй.', 'Ижил Cl⁻, Br⁻, I⁻ концентрацтай уусмалд Ksp хамгийн бага AgI түрүүлж бууна.'] },
  { mn: 'Ижил ионтой бодлого', en: 'common ion calculation', kinds: ['longcommon'], big: ['цэвэр усанд: s = ∛({Ksp|4})', 'шүлтэд: s = {Ksp|[OH⁻]²}'],
    keys: ['Ksp', ['s', 'уусах чанар', 'solubility', 'моль/дм³'], '[OH⁻]'],
    say: ['Mg(OH)₂ ⇄ Mg²⁺ + 2OH⁻. Цэвэр усанд [Mg²⁺] = s, [OH⁻] = 2s тул Ksp = 4s³.', 'NaOH уусмалд [OH⁻]-ийг NaOH тогтооно. Mg(OH)₂-оос гарах нь хэт бага тул тооцохгүй.', '[Mg²⁺] = s = {Ksp|[OH⁻]²}. Хоёр утгыг хувааж хэд дахин болохыг олно.'] },
];
