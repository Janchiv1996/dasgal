// Small markup for content text:
//   **bold**   _(english term)_   {16|160} = fraction   [r:0.10] red   [b:0.500] blue
import { h } from './h.js';

const PART = /\*\*(.+?)\*\*|_\((.+?)\)_|\{([^|{}]+)\|([^|{}]+)\}|\[([rb]):(.+?)\]/g;

// "F–S", "75 %", "0.5 моль" and "моль/дм³" stay on one line
const whole = t => t.replace(/([A-Z][a-z]?|–)–(?=[A-Z])/g, '$1\u2060–\u2060').replace(/(\d) (?=%)/g, '$1\u00a0').replace(/(\d) (?=(?:кЖ|Ж|г|кг|мг|моль|ммоль|дм³|см³|м³|л|K|°C|В|А|с|кПа|Па|ГФА|жил|цаг|мин)(?![а-яөү]))/g, '$1\u00a0').replace(/([а-яөЖЛ])\/(?=[а-я(])/g, '$1\u2060/\u2060');

export function rich(text) {
  text = whole(String(text));
  const out = [];
  let last = 0;
  for (const m of text.matchAll(PART)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(h('strong', rich(m[1])));
    else if (m[2]) out.push(h('span.en', '(' + m[2] + ')'));
    else if (m[3]) out.push(h('span.frac', h('span', rich(m[3])), h('span', rich(m[4]))));
    else out.push(h('span.' + (m[5] === 'r' ? 'red' : 'blue'), m[6]));
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// the same text with the markup removed, for labels and tests
const strip = text => String(text).replace(PART, (_, b, e, a, c, _k, t) => b || (e && `(${e})`) || (a && `${a}/${c}`) || t);
export const plain = text => strip(strip(text));       // twice: {[r:2]|100} holds one inside the other

// "[words|part]" in the script of a film: the pieces of a line, each with the part of the picture it names, or null
export const cut = text => { const out = []; let i = 0; for (const m of text.matchAll(/\[([^|\]]+)\|(\w+)\]/g)) { if (m.index > i) out.push([text.slice(i, m.index), null]); out.push([m[1], m[2]]); i = m.index + m[0].length; } if (i < text.length) out.push([text.slice(i), null]); return out; };
