// A 3D clip from content/clips.js with its words under it. A click plays and pauses; starting one stops the others.
//   auto: plays by itself (not when the student asked for less motion)   part: belongs to something that plays, so it does not stop it
import { h, svg } from '../core/h.js';
import { calm } from '../core/prefs.js';
import { rich } from '../core/rich.js';
import { CLIPS } from '../../content/clips.js';
import { myTurn } from './turn.js';
import { T } from '../../content/text.js';

const PLAY = '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="29" fill="#1E7BFF" stroke="#fff" stroke-width="3"/><path d="M24 18 L43 30 L24 42Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';

export function clip(id, { auto = false, part = false } = {}) {
  const c = CLIPS[id];
  if (!c) throw new Error(`no clip "${id}" in content/clips.js`);
  const v = h('video', { src: `assets/clips/${c.file || id}.mp4`, poster: `assets/clips/${c.file || id}.jpg`, loop: true, playsinline: true, preload: auto ? 'auto' : 'none', style: { 'aspect-ratio': c.ratio || '720 / 450' } });
  const bar = h('i'), text = h('span'), words = c.say && h('p.words', { 'aria-live': 'off' }, text);
  const el = h('div.clip', { 'data-own': true }, h('button.film-button', { type: 'button', 'aria-label': `${T.clips.play}: ${c.mn} (${c.en})`, onclick: () => (v.paused ? v.play() : v.pause()) },
    v, svg(PLAY, 'play'), h('span.time', bar)), words);
  const stop = () => v.pause();
  let shown = -1;
  const say = () => {
    if (v.duration) bar.style.width = v.currentTime / v.duration * 100 + '%';
    if (!words) return;
    const n = c.say.findLastIndex(([at]) => v.currentTime >= at);
    if (n !== shown && n >= 0) { shown = n; text.replaceChildren(...rich(c.say[n][1])); }
  };
  v.addEventListener('play', () => { if (!part) myTurn(stop); el.classList.add('on'); }); v.addEventListener('pause', () => el.classList.remove('on'));
  v.addEventListener('timeupdate', say); say();
  v.muted = true;
  if (auto && !calm()) v.autoplay = true;
  return el;
}
