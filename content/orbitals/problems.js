// Electron configurations of elements 1-36 and their ions
import { calc, bank, s } from '../concept.js';
const SYM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const SUB = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6]], up = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
export function config(z) {                     // [[subshell, electrons]...] in filling order; Cr and Cu as they really are
  const out = []; let left = z;
  for (const [n, m] of SUB) { if (left <= 0) break; out.push([n, Math.min(left, m)]); left -= m; }
  if (z === 24 || z === 29) { out[5][1] = 1; out[6][1] += 1; }
  return out;
}
const order = c => [...c].sort((a, b) => a[0][0] - b[0][0] || 'spd'.indexOf(a[0][1]) - 'spd'.indexOf(b[0][1])), write = c => order(c).filter(x => x[1]).map(x => x[0] + up(x[1])).join(' ');
const short = z => { const g = z > 18 ? 18 : z > 10 ? 10 : 2; return `[${SYM[g - 1]}] ${write(config(z).slice(config(g).length))}`; };
const unpaired = z => config(z).reduce((a, [n, e]) => { const k = { s: 1, p: 3, d: 5 }[n[1]]; return a + (e <= k ? e : 2 * k - e); }, 0);
export default {
  write: calc(1, ['level2', 'less', 'more'], r => {
    const z = r.pick([5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17]), c = config(z), a = write(c), shift = d => { const x = c.map(y => [...y]); x[x.length - 1][1] += d; return x; };
    const bad = c.filter(x => x[0] !== '2p').map(y => [...y]); if (z > 10) bad.push(['3d', 6]); else { bad[1][1] = z - 2; }
    return { ask: `${SYM[z - 1]} (Z = ${z}) атомын электронт бүтцийг _(electron configuration)_ бич.`, answer: a, wrong: { level2: write(bad), less: c[c.length - 1][1] > 1 ? write(shift(-1)) : write(config(z - 1)), more: write(config(z + 1)) },
      steps: [s('Дүүргэх дараалал', 'filling order', '1s, 2s, 2p, 3s, 3p, 4s, 3d'), s('Багтаамж', 'capacity', 's 2, p 6, d 10'), s('Бүтэц', 'configuration', `**${a}**`)] };
  }),
  short: calc(2, ['core', 'no4s', 'more'], r => {
    const z = r.pick([19, 20, 21, 22, 23, 25, 26, 27, 28, 30]), a = short(z), d = z - 18;
    return { ask: `${SYM[z - 1]} (Z = ${z}) атомын электронт бүтцийг хураангуйлан бич.`, answer: a, wrong: { core: a.replace('Ar', 'Kr'), no4s: d <= 10 ? `[Ar] 3d${up(d)}` : `[Ar] 3d${up(10)} 4p²`, more: z === 23 || z === 28 ? `[Ar] 3d${up(z - 19)} 4s¹` : short(z + 1) },
      steps: [s('Инертийн хий', 'noble gas', '[Ar]: 18 электрон'), s('Үлдсэн', 'left', `${z} − 18 = ${d} электрон: эхлээд 4s`), s('Бүтэц', 'configuration', `**${a}**`)] };
  }),
  unpaired: calc(2, ['paired', 'outer', 'less'], r => {
    const z = r.pick([7, 8, 15, 16, 22, 23, 24, 25, 26, 27]), a = unpaired(z), c = config(z), [n, e] = z === 24 ? ['3d', 5] : c[c.length - 1], box = { s: 1, p: 3, d: 5 }[n[1]];
    const set = { paired: a % 2 ? 1 : 0, outer: e === a ? e + 2 : e, less: box === a ? a - 1 : box }; if (set.outer === a) set.outer = a + 2; if (new Set(Object.values(set)).size < 3) set.less = a + 1; if (new Set(Object.values(set)).size < 3) set.outer = a + 3;
    return { ask: `${SYM[z - 1]} (Z = ${z}) атомд хэдэн хослоогүй электрон _(unpaired electrons)_ байх вэ?`, given: write(c), unit: 'электрон', answer: a, wrong: set,
      steps: [s('Сүүлийн дэд түвшин', 'last subshell', `${n}${up(e)}, ${box} орбитал`), s('Дүүргэх', 'filling', 'Орбитал бүрд эхлээд нэг нэгээр'), s('Хослоогүй', 'unpaired', `**${a} электрон**`)] };
  }, { zero: true }),
  special: bank(3, [
    ['Cr (Z = 24) атомын электронт бүтэц аль нь вэ?', '[Ar] 3d⁵ 4s¹', { half: ['[Ar] 3d⁴ 4s²', '[Ar] 3d⁶', '[Ar] 3d³ 4s² 4p¹'] }, s('Хүлээгдэх', 'expected', '3d⁴ 4s²'), s('Бодит', 'real', '**Хагас дүүрсэн 3d⁵ илүү батжилтай**')],
    ['Cu (Z = 29) атомын электронт бүтэц аль нь вэ?', '[Ar] 3d¹⁰ 4s¹', { half: ['[Ar] 3d⁹ 4s²', '[Ar] 3d¹¹', '[Ar] 3d⁸ 4s² 4p¹'] }, s('Хүлээгдэх', 'expected', '3d⁹ 4s²'), s('Бодит', 'real', '**Бүрэн дүүрсэн 3d¹⁰ илүү батжилтай**')],
    ['Fe²⁺ ионы электронт бүтэц аль нь вэ?', '[Ar] 3d⁶', { ion4s: ['[Ar] 3d⁴ 4s²', '[Ar] 3d⁵ 4s¹', '[Ar] 3d⁶ 4s²'] }, s('Fe', 'iron', '[Ar] 3d⁶ 4s²'), s('2 электрон', '2 electrons', '**4s-ээс түрүүлж алдана**')],
    ['Fe³⁺ ионы электронт бүтэц аль нь вэ?', '[Ar] 3d⁵', { ion4s: ['[Ar] 3d³ 4s²', '[Ar] 3d⁴ 4s¹', '[Ar] 3d⁶'] }, s('Fe', 'iron', '[Ar] 3d⁶ 4s²'), s('3 электрон', '3 electrons', '**4s-ээс 2, 3d-ээс 1**')],
    ['Аль орбитал оршихгүй вэ?', '2d', { exist: ['3d', '4s', '2p'] }, s('n = 1', 'level 1', 's'), s('n = 2', 'level 2', 's, p'), s('n = 3', 'level 3', '**d дэд түвшин 3-аас эхэлнэ**')],
    ['3-р энергийн түвшинд хамгийн ихдээ хэдэн электрон багтах вэ?', '18', { exist: ['8', '10', '32'] }, s('Дэд түвшин', 'subshells', '3s 2, 3p 6, 3d 10'), s('Нийт', 'total', '2n² = **18**')],
  ]),
};
