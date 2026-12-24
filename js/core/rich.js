// Small markup for content text:
//   **bold**   _(english term)_   {16|160} = fraction   [r:0.10] red   [b:0.500] blue
import { h } from './h.js';

const PART = /\*\*(.+?)\*\*|_\((.+?)\)_|\{([^|{}]+)\|([^|{}]+)\}|\[([rb]):(.+?)\]/g;

export function rich(text) {
  const out = [];
  let last = 0;
  for (const m of String(text).matchAll(PART)) {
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
export const plain = text => String(text).replace(PART, (_, b, e, a, c, _k, t) => b || (e && `(${e})`) || (a && `${a}/${c}`) || t);
