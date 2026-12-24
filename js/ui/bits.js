// Small shared pieces: buttons, answers, the solution, dots.
import { h, svg } from '../core/h.js';
import { rich } from '../core/rich.js';
import { note } from './sound.js';
import { T } from '../../content/text.js';

// sound: a name from content/sounds.js in place of the ordinary click
export const button = (text, onclick, kind = '', sound) => h('button.btn' + (kind && '.' + kind), { type: 'button', 'data-sound': sound, onclick }, text);
export const link = (text, href, kind = 'btn') => h('a.' + kind, { href }, text);

// a row of answers (texts or rich pieces). pick(index) is called on a click; show(index, 'ok' | 'no' | 'on') colours one
export function choices(texts, pick, columns = '') {
  const items = texts.map((t, i) => h('button.choice', { type: 'button', 'aria-pressed': 'false', onclick: () => { note(i); pick(i); } }, t));
  const el = h('div.choices' + (columns && '.' + columns), { 'data-own': true }, items);
  el.show = (i, state) => { items[i].className = 'choice ' + state; items[i].setAttribute('aria-pressed', String(state !== '')); };
  el.clear = () => items.forEach((_, i) => el.show(i, ''));
  el.lock = () => items.forEach(b => { b.disabled = true; });
  return el;
}

// long answers get two columns, short ones four
export const columnsFor = options => (options.some(o => o.text.length > 14) ? 'two' : 'four');

export const solution = steps => h('ol.solution', steps.map(s =>
  h('li', h('div', h('span.label', s.mn + ' (' + s.en + ')'), h('span.work', rich(s.text))))));

export const beads = (full, of, label) => h('span.beads', { role: 'img', 'aria-label': label || `${full} / ${of}` },
  Array.from({ length: of }, (_, i) => h('i' + (i < full ? '.on' : ''))));

// one chemistry topic = one element of the periodic table
export const element = ([symbol, n], got) => h('span.element' + (got ? '.got' : ''), h('small', n), h('b', got ? symbol : ''));

export const sticker = (s, got) => h('figure.sticker' + (got ? '' : '.locked'),
  h('img', { src: `assets/stickers/${s.who}.webp`, alt: got ? s.name : T.stickers.locked, width: 141, height: 139, loading: 'lazy' }));

// the X that leaves a lesson or practice
export const closeX = () => h('a.close', { href: '#home', 'aria-label': T.back }, svg('<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 3 L19 19 M19 3 L3 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'));

// a small padlock: closed topics, assignments with a lock
export const lock = () => svg('<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3" fill="currentColor"/><path d="M8 10 V7.500 A4 4 0 0 1 16 7.500 V10" fill="none" stroke="currentColor" stroke-width="2.600"/></svg>', 'lock');
