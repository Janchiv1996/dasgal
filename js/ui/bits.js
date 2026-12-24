// Small shared pieces: buttons, answers, the solution, dots, clips.
import { h, svg } from '../core/h.js';
import { rich } from '../core/rich.js';
import { CLIPS } from '../../content/clips.js';
import { T } from '../../content/text.js';

export const button = (text, onclick, kind = '') => h('button.btn' + (kind && '.' + kind), { type: 'button', onclick }, text);
export const link = (text, href, kind = 'btn') => h('a.' + kind, { href }, text);

// a row of answers (texts or rich pieces). pick(index) is called on a click; show(index, 'ok' | 'no' | 'on') colours one
export function choices(texts, pick, columns = '') {
  const items = texts.map((t, i) => h('button.choice', { type: 'button', 'aria-pressed': 'false', onclick: () => pick(i) }, t));
  const el = h('div.choices' + (columns && '.' + columns), items);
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

// a silent looping clip. auto: plays by itself (unless the device asks for less motion). A click plays and pauses.
export function clip(id, { auto = false } = {}) {
  const c = CLIPS[id];
  if (!c) throw new Error(`no clip "${id}" in content/clips.js`);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const v = h('video', { src: `assets/clips/${c.file}.mp4`, poster: `assets/clips/${c.file}.jpg`, loop: true, playsinline: true, preload: auto ? 'auto' : 'none', style: { 'aspect-ratio': c.ratio } });
  const play = h('button.clip', { type: 'button', 'aria-label': `${T.clips.play}: ${c.mn} (${c.en})`, onclick: () => (v.paused ? v.play() : v.pause()) },
    v, svg('<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="29" fill="#1E7BFF" stroke="#fff" stroke-width="3"/><path d="M24 18 L43 30 L24 42Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>', 'play'));
  v.addEventListener('play', () => play.classList.add('on')); v.addEventListener('pause', () => play.classList.remove('on'));
  v.muted = true;
  if (auto && !calm) v.autoplay = true;
  return play;
}

// one chemistry topic = one element of the periodic table
export const element = ([symbol, n], got) => h('span.element' + (got ? '.got' : ''), h('small', n), h('b', got ? symbol : ''));

export const sticker = (s, got) => h('figure.sticker' + (got ? '' : '.locked'),
  h('img', { src: `assets/stickers/${s.who}.webp`, alt: got ? s.name : T.stickers.locked, width: 141, height: 139, loading: 'lazy' }));

// the X that leaves a lesson or practice
export const closeX = () => h('a.close', { href: '#home', 'aria-label': T.back }, svg('<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 3 L19 19 M19 3 L3 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'));
