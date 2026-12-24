// Reads a typed answer and finds which answer it is: the right one, or the one a known mistake gives.
import { fmt } from '../core/num.js';

const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹', NUMBER = /^([+−-]?\d+(?:\.\d+)?)(?:\s·\s10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?(?:\s([^\d\s,·]\S*)|([%°]))?$/u;
const power = t => Number([...t].map(c => (c === '⁻' ? '-' : UP.indexOf(c))).join(''));

// "1.0 · 10⁻⁵ г" -> { value, unit, sign, exp }, null when the text is not a number
export function numberOf(text) {
  const m = String(text).trim().match(NUMBER); if (!m) return null;
  return { value: Number(m[1].replace('−', '-')) * (m[2] ? 10 ** power(m[2]) : 1), unit: m[3] || m[4] || '', sign: /^[+−-]/.test(m[1]), exp: !!m[2] };
}
const listOf = text => (/^\d+(, \d+)+$/.test(text) ? text.split(', ').map(Number) : null);

// how a problem can be typed: { type: 'number', unit, signed, exp }, { type: 'list', n }, or null = only choices
export function entryOf(ask, unit, options) {
  if (/аль нь/i.test(ask)) return null;                       // "which one" needs the answers on the screen
  const right = options.find(o => o.mistake === null).text;
  if (options.every(o => listOf(o.text))) return { type: 'list', n: listOf(right).length };
  const all = options.map(o => numberOf(o.text)); if (all.some(x => !x || x.unit !== all[0].unit)) return null;
  const mine = numberOf(right);
  return { type: 'number', unit: unit || mine.unit, signed: all.some(x => x.sign), exp: mine.exp };
}

const near = (x, a, part) => Math.abs(x - a) <= Math.abs(a) * part;
const digits = t => t.replace(/^[-+0.]+|\./g, '').length;    // digits the student wrote, without the zeros in front

// typed: { value, text } or [2, 8, 1]. Gives { right, mistake, text, note }; note: 'round' | 'sign' | 'ten' | 'far' when no known mistake fits
export function judge(p, typed) {
  if (Array.isArray(typed)) {
    const text = typed.join(', '), o = p.options.find(o => o.text === text);
    return o ? { ...o } : { right: false, mistake: null, text, note: 'far' };
  }
  const x = typed.value, list = p.options.map(o => ({ ...o, value: numberOf(o.text).value })), good = list.find(o => o.right), a = good.value;
  const text = typed.show || fmt(x);
  const same = list.find(o => near(x, o.value, 1e-9)); if (same) return { right: same.right, mistake: same.mistake, text };
  // small differences from rounding are fine, but a count has to be exact
  const loose = Number.isInteger(a) && !p.unit.includes('/') ? 0.005 : 0.012;
  const close = list.filter(o => near(x, o.value, loose)).sort((m, n) => Math.abs(x - m.value) - Math.abs(x - n.value))[0];
  if (close) return { right: close.right, mistake: close.mistake, text };
  const n = digits(typed.text || '');
  if (n >= 2 && x === Number(a.toPrecision(n))) return { right: true, mistake: null, text };
  const note = n < 3 && near(x, a, 0.12) && !Number.isInteger(a) ? 'round' : near(-x, a, loose) ? 'sign' : x && a && Number.isInteger(+Math.log10(Math.abs(x / a)).toFixed(3)) ? 'ten' : 'far';
  return { right: false, mistake: null, text, note };
}
