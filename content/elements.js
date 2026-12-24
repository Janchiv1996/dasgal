// Every finished chemistry topic lights up one element: first topic H, second He, ... in roadmap order.
export const ELEMENTS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'.split(' ');
// column 1 to 18 and row of element number n (up to 54)
export function cell(n) {
  const [first, row] = [[37, 5], [19, 4], [11, 3], [3, 2], [1, 1]].find(([f]) => n >= f), k = n - first + 1;
  return { row, column: row === 1 ? (n === 1 ? 1 : 18) : row < 4 && k > 2 ? k + 10 : k };
}
