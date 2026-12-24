// Molar masses used in problems, g/mol. sol: a concentration that really dissolves at room temperature, mol/dm3
export const SALTS = [
  { f: 'CuSO₄', M: 160, sol: 1 },
  { f: 'NaOH', M: 40, sol: 2 },
  { f: 'NaCl', M: 58.5, sol: 2 },
  { f: 'KNO₃', M: 101, sol: 2 },
];

export const PURE = [
  { f: 'H₂O', M: 18 }, { f: 'CO₂', M: 44 }, { f: 'NaOH', M: 40 }, { f: 'NaCl', M: 58.5 },
  { f: 'CaCO₃', M: 100 }, { f: 'H₂SO₄', M: 98 }, { f: 'NH₃', M: 17 }, { f: 'CuSO₄', M: 160 },
];

// el: the element asked about, k: its atoms in one molecule, all: atoms in one molecule
export const MOLECULES = [
  { f: 'H₂O', el: 'H', k: 2, all: 3 }, { f: 'CO₂', el: 'O', k: 2, all: 3 },
  { f: 'NH₃', el: 'H', k: 3, all: 4 }, { f: 'CH₄', el: 'H', k: 4, all: 5 },
  { f: 'H₂SO₄', el: 'O', k: 4, all: 7 }, { f: 'C₂H₆', el: 'H', k: 6, all: 8 },
];

// relative atomic masses as used in class
export const AR = { H: 1, C: 12, N: 14, O: 16, Al: 27, P: 31, Cl: 35.5, Cr: 52, Mn: 55, Fe: 56 };
const low = n => (n === 1 ? '' : String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]));
export const formula = (a, x, b, y) => a + low(x) + b + low(y);
