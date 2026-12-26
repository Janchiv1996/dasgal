// The explanation part of this lesson: every formula and idea its problems need. How a page is written: js/ui/learn.js
export default [
  { mn: 'Бренстед-Лоуригийн хүчил, суурь', en: 'Brønsted–Lowry acids and bases', kinds: ['pairs'], big: 'CH₃COOH ⇄ CH₃COO⁻ + H⁺', show: { kind: 'split', whole: 8, ions: 1 },
    say: ['Хүчил H⁺ (протон) өгнө, суурь H⁺ авна.', 'Хүчил H⁺ өгөөд үлдсэн хэсэг нь коньюгат суурь: CH₃COOH → CH₃COO⁻. Суурь H⁺ аваад коньюгат хүчил болно: NH₃ → NH₄⁺.', 'Коньюгат хос нэг H⁺-оор л ялгаатай.', 'Хүчтэй хүчил бүрэн задарна: HCl, HNO₃, H₂SO₄. Сул хүчил хэсэгчлэн: CH₃COOH-ийн 1 % орчим.'] },
  { mn: 'Ka ба pKa', en: 'Ka and pKa', kinds: ['compare'], big: ['Ka = {[H⁺][A⁻]|[HA]}', 'pKa = −lg Ka'],
    keys: ['Ka', 'pKa', '[H⁺]', ['[A⁻]', 'коньюгат суурийн концентрац', 'conjugate base', 'моль/дм³'], ['[HA]', 'задраагүй хүчлийн концентрац', 'undissociated acid', 'моль/дм³'], 'lg'],
    say: ['Ka их бол хүчил илүү задарна: хүчтэй. pKa эсрэгээр: бага байх тусам хүчтэй.', 'Шингэлэхэд тэнцвэр баруун тийш шилжиж диссоциацийн зэрэг ихэснэ, харин [H⁺] буурна.', 'Ижил концентрацтай HCl, CH₃COOH ижил хэмжээний NaOH-той саармагжина: зарцуулагдсан H⁺-ийн оронд шинэ нь задарч гарна.', 'Сул хүчлийн давс усанд суурилаг: CH₃COO⁻ + H₂O ⇄ CH₃COOH + OH⁻.'] },
  { mn: 'Сул хүчлийн pH', en: 'pH of a weak acid', kinds: ['phweak'], big: '[H⁺] = √(Ka · c)',
    keys: ['[H⁺]', 'Ka', ['c', 'хүчлийн анхны концентрац', 'initial concentration', 'моль/дм³'], 'pH'],
    say: ['Хүчил задрахад [H⁺] = [A⁻]. Задарсан хэсэг бага тул [HA] ≈ c.', 'Ka = {[H⁺]²|c}. Эндээс [H⁺]-ийг квадрат язгуураар олно.', 'Дараа нь pH = −lg [H⁺]. Сул хүчлийн pH ижил концентрацтай хүчтэй хүчлийнхээс их.'] },
  { mn: 'pH-ээс Ka олох', en: 'finding Ka from pH', kinds: ['ka'], big: 'Ka = {[H⁺]²|c}',
    keys: ['Ka', '[H⁺]', ['c', 'хүчлийн анхны концентрац', 'initial concentration', 'моль/дм³'], 'pH'],
    say: ['Эхлээд pH-ээс [H⁺] = 10⁻ᵖᴴ олно. pH 3.00: 10⁻³.', 'Квадрат зэрэгт дэвшүүлнэ: (10⁻³)² = 10⁻⁶. Дараа нь c-д хуваана.'] },
  { mn: 'Массаас pH хүртэл', en: 'from mass to pH', kinds: ['longmass'], big: 'm → n → c → [H⁺] → pH',
    keys: ['n', 'm', 'M', 'c', 'V', '[H⁺]', 'Ka', 'pH', 'lg'],
    say: ['n = {m|M}, дараа нь c = {n|V}. Эзлэхүүнийг дм³-ээр авна.', '[H⁺] = √(Ka · c), pH = −lg [H⁺].'] },
];
