// Precipitation, solubility rules, ionic equations
import { bank, s } from '../concept.js';
export default {
  rules: bank(1, [
    ['Аль давс усанд уусдаггүй вэ?', 'AgCl', { sol: ['NaCl', 'KNO₃', 'CuSO₄'] }, s('Хлорид', 'chlorides', 'AgCl, PbCl₂-оос бусад нь уусна'), s('Хариу', 'answer', '**AgCl, цагаан тунадас**')],
    ['Аль давс усанд уусдаг вэ?', 'Pb(NO₃)₂', { insol: ['PbSO₄', 'PbCO₃', 'PbI₂'] }, s('Нитрат', 'nitrates', 'Бүгд уусна'), s('Хариу', 'answer', '**Pb(NO₃)₂**')],
    ['Аль карбонат усанд уусдаг вэ?', 'Na₂CO₃', { insol: ['CaCO₃', 'MgCO₃', 'CuCO₃'] }, s('Карбонат', 'carbonates', 'Na⁺, K⁺, NH₄⁺-ынх л уусна'), s('Хариу', 'answer', '**Na₂CO₃**')],
    ['Аль сульфат усанд уусдаггүй вэ?', 'BaSO₄', { sol: ['MgSO₄', 'Na₂SO₄', 'ZnSO₄'] }, s('Сульфат', 'sulfates', 'BaSO₄, PbSO₄ уусахгүй'), s('Хариу', 'answer', '**BaSO₄**')],
    ['Аль гидроксид усанд сайн уусдаг вэ?', 'KOH', { insol: ['Cu(OH)₂', 'Fe(OH)₃', 'Mg(OH)₂'] }, s('Гидроксид', 'hydroxides', 'Na⁺, K⁺, Ba²⁺-ынх уусна'), s('Хариу', 'answer', '**KOH**')],
  ]),
  mix: bank(2, [
    ['AgNO₃, NaCl уусмалыг нийлүүлэв. Ямар тунадас буух вэ?', 'AgCl', { sol: ['NaNO₃'], noswap: ['AgNO₃', 'NaCl'] }, s('Солилцоо', 'exchange', 'Ag⁺ + Cl⁻, Na⁺ + NO₃⁻'), s('Уусдаггүй', 'insoluble', '**AgCl**')],
    ['BaCl₂, Na₂SO₄ уусмалыг нийлүүлэв. Ямар тунадас буух вэ?', 'BaSO₄', { sol: ['NaCl'], noswap: ['BaCl₂', 'Na₂SO₄'] }, s('Солилцоо', 'exchange', 'Ba²⁺ + SO₄²⁻, Na⁺ + Cl⁻'), s('Уусдаггүй', 'insoluble', '**BaSO₄**')],
    ['Pb(NO₃)₂, KI уусмалыг нийлүүлэв. Ямар тунадас буух вэ?', 'PbI₂, шар', { sol: ['KNO₃, цагаан'], noswap: ['KI, шар', 'Pb(NO₃)₂, цагаан'] }, s('Солилцоо', 'exchange', 'Pb²⁺ + 2I⁻'), s('Уусдаггүй', 'insoluble', '**PbI₂, шар**')],
    ['Аль хос уусмал тунадас үүсгэхгүй вэ?', 'KNO₃ ба NaCl', { insol: ['CaCl₂ ба Na₂CO₃', 'CuSO₄ ба NaOH', 'AgNO₃ ба KBr'] }, s('Боломжит давс', 'possible salts', 'KCl, NaNO₃'), s('Уусах чанар', 'solubility', '**Хоёулаа уусна, урвал явагдахгүй**')],
    ['CuSO₄, NaOH уусмалыг нийлүүлэв. Ямар тунадас буух вэ?', 'Cu(OH)₂, цайвар хөх', { sol: ['Na₂SO₄, цагаан'], noswap: ['CuSO₄, хөх', 'NaOH, цагаан'] }, s('Солилцоо', 'exchange', 'Cu²⁺ + 2OH⁻'), s('Уусдаггүй', 'insoluble', '**Cu(OH)₂**')],
  ]),
  ionic: bank(3, [
    [['Хураангуй ионт тэгшитгэл _(net ionic equation)_ аль нь вэ?', 'AgNO₃ + NaCl → AgCl + NaNO₃'], 'Ag⁺ + Cl⁻ → AgCl', { spect: ['Na⁺ + NO₃⁻ → NaNO₃', 'Ag⁺ + NO₃⁻ → AgNO₃'], unbal: 'Ag⁺ + 2Cl⁻ → AgCl₂' }, s('Тунадас', 'precipitate', 'AgCl'), s('Оролцохгүй ионууд', 'spectator ions', 'Na⁺, NO₃⁻'), s('Тэгшитгэл', 'equation', '**Ag⁺ + Cl⁻ → AgCl**')],
    [['Хураангуй ионт тэгшитгэл _(net ionic equation)_ аль нь вэ?', 'CuSO₄ + 2NaOH → Cu(OH)₂ + Na₂SO₄'], 'Cu²⁺ + 2OH⁻ → Cu(OH)₂', { spect: ['2Na⁺ + SO₄²⁻ → Na₂SO₄', 'Cu²⁺ + SO₄²⁻ → CuSO₄'], unbal: 'Cu²⁺ + OH⁻ → CuOH' }, s('Тунадас', 'precipitate', 'Cu(OH)₂'), s('Цэнэг', 'charge', '2 + 2 · (−1) = 0'), s('Тэгшитгэл', 'equation', '**Cu²⁺ + 2OH⁻ → Cu(OH)₂**')],
    [['Хураангуй ионт тэгшитгэл _(net ionic equation)_ аль нь вэ?', 'BaCl₂ + K₂SO₄ → BaSO₄ + 2KCl'], 'Ba²⁺ + SO₄²⁻ → BaSO₄', { spect: ['K⁺ + Cl⁻ → KCl', '2K⁺ + SO₄²⁻ → K₂SO₄'], unbal: 'Ba²⁺ + 2SO₄²⁻ → Ba(SO₄)₂' }, s('Тунадас', 'precipitate', 'BaSO₄'), s('Тэгшитгэл', 'equation', '**Ba²⁺ + SO₄²⁻ → BaSO₄**')],
    [['Оролцохгүй ионууд _(spectator ions)_ аль нь вэ?', 'Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃'], 'K⁺, NO₃⁻', { spect: ['Pb²⁺, I⁻', 'Pb²⁺, NO₃⁻', 'K⁺, I⁻'] }, s('Тунадас', 'precipitate', 'Pb²⁺ + 2I⁻ → PbI₂'), s('Уусмалд үлдэнэ', 'stay in solution', '**K⁺, NO₃⁻**')],
  ]),
};
