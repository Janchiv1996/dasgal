// The explanation part of this lesson: every formula and idea its problems need. How a page is written: js/ui/learn.js
export default [
  { mn: 'Гинжний уртаар нэрлэх', en: 'naming by chain length', kinds: ['chain'], show: { kind: 'chain', parts: ['CH₃', 'CH₂', 'CH₂', 'CH₃'] },
    keys: [['мет-', '1 C', 'meth-'], ['эт-', '2 C', 'eth-'], ['проп-', '3 C', 'prop-'], ['бут-', '4 C', 'but-'], ['пент-', '5 C', 'pent-'], ['гекс-', '6 C', 'hex-']],
    say: ['Нэр хоёр хэсэгтэй: угтвар нь C атомын тоо, дагавар нь нэгдлийн анги.', 'Бүх холбоо дан бол -ан: алкан. CH₃CH₂CH₃: проп + ан = пропан.', 'C атом 4 холбоо үүсгэнэ: төгсгөлийн CH₃, дундын CH₂.'] },
  { mn: 'Ерөнхий томьёо', en: 'general formula', kinds: ['formula'], big: ['алкан: CₙH₂ₙ₊₂', 'алкен: CₙH₂ₙ'],
    keys: [['n', 'C атомын тоо', 'number of carbon atoms']],
    say: ['n = 3: алкан C₃H₈, алкен C₃H₆.', 'Хоёрлосон холбоо үүсэхэд хоёр C атом тус бүр нэг H-ээ алддаг тул алкен 2 H-ээр цөөн.'] },
  { mn: 'Функциональ бүлэг', en: 'functional groups', kinds: ['group'], show: { kind: 'chain', parts: ['CH₃', 'CH₂', 'OH'], hot: [2] },
    keys: [['–OH', 'спирт, -ол', 'alcohol'], ['–CHO', 'альдегид, -аль', 'aldehyde'], ['C–CO–C', 'кетон, -он', 'ketone'], ['–COOH', 'карбон хүчил, -ы хүчил', 'carboxylic acid'], ['–COO–', 'нийлмэл эфир, -оат', 'ester'], ['–NH₂', 'амин', 'amine'], ['C=C', 'алкен, -ен', 'alkene']],
    say: ['Нэгдлийн химийн шинжийг тодорхойлдог атом эсвэл бүлэг атомыг функциональ бүлэг гэнэ.', 'CHO, CO хоёрыг ялгах: гинжний төгсгөлд бол альдегид, дунд нь бол кетон.', 'COOH-ийн C атомыг гинжинд тоолно: CH₃COOH бол 2 C, этаны хүчил.'] },
  { mn: 'Салаа гинж, дугаарлалт', en: 'branched chains, numbering', kinds: ['branched'], big: 'CH₃CH(CH₃)CH₂CH₃: 2-метилбутан', show: { kind: 'chain', parts: ['CH₃', 'CH', 'CH₂', 'CH₃'], up: { 1: 'CH₃' }, hot: ['up1'] },
    say: ['1. Хамгийн урт гинжийг олж үндсэн нэрийг өгнө.', '2. Функциональ бүлэг эсвэл салаанд ойр талаас дугаарлана.', '3. Салааг байрлалын дугаартай нь өмнө нь бичнэ: метил –CH₃, этил –C₂H₅, бром –Br.', '4. Ижил салаа хоёр бол ди-, гурав бол три-: 2,2-диметилпропан.'] },
];
