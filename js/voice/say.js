// A line of the script: its words on the page and which part of the picture belongs to them.
//   const s = say('Гадаа [хасах 30 градус|cold].');  s.at(0.5)  half of the line has been said -> the parts to light
import { h } from '../core/h.js';

export const cut = text => { const out = []; let i = 0; for (const m of text.matchAll(/\[([^|\]]+)\|(\w+)\]/g)) { if (m.index > i) out.push([text.slice(i, m.index), null]); out.push([m[1], m[2]]); i = m.index + m[0].length; } if (i < text.length) out.push([text.slice(i), null]); return out; };
export const plain = text => cut(text).map(c => c[0]).join('');
export const parts = text => [...new Set(cut(text).map(c => c[1]).filter(Boolean))];

// how long words take to say: letters, more for numbers, a rest at a full stop
const weight = w => [...w].reduce((n, c) => n + (/\d/.test(c) ? 5 : /[.!?:]/.test(c) ? 4 : /,/.test(c) ? 2 : /\s/.test(c) ? 0.6 : 1), 0);
export const heavy = text => weight(plain(text));

// the teacher changed the words: the lights stay on the words that are still there
export function relight(old, now) { let rest = now.replace(/[[\]|]/g, ''), out = ''; for (const [words, id] of cut(old)) { if (!id) continue; const i = rest.toLowerCase().indexOf(words.toLowerCase()); if (i < 0) continue; out += rest.slice(0, i) + `[${rest.slice(i, i + words.length)}|${id}]`; rest = rest.slice(i + words.length); } return out + rest; }

export function say(text) {
  const words = [], all = heavy(text) || 1; let sum = 0;
  const el = h('p.voice-say', { lang: 'mn' }, cut(text).map(([chunk, id]) => { const kids = (chunk.match(/\s*\S+\s*/g) || [chunk]).map(w => { const x = h('span', w), from = sum / all; sum += weight(w); words.push({ x, id, from, to: sum / all }); return x; }); return id ? h('b', kids) : kids; }));
  return { el, at(k) {        // k: 0 to 1
    let on = null; const seen = new Set();                  // a part stays lit until the next one is named
    for (const w of words) { const said = k >= w.to - 0.001, now = k > w.from; w.x.className = said ? 'done' : now ? 'now' : ''; if (now && w.id) { on = w.id; seen.add(w.id); } }
    return { on: on ? [on] : [], seen: [...seen] };
  } };
}
