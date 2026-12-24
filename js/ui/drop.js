// Дусал, the water drop with lab goggles. drop('sad') gives an element; el.mood('happy') changes the face.
// A new feeling = one new line in MOODS. Movement for each .m-<mood> is in css/drop.css, hover and clicks in js/ui/drop-play.js
import { h, svg } from '../core/h.js';
import { play } from './drop-play.js';

const INK = '#101828';
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
const pupils = (dx = 0, dy = 0, r = 6) => `<g class="look"><circle cx="${36 + dx}" cy="${63 + dy}" r="${r}" fill="${INK}"/><circle cx="${64 + dx}" cy="${63 + dy}" r="${r}" fill="${INK}"/></g>`;
const arcs = up => line(up ? 'M29 65 Q35 56 41 65 M59 65 Q65 56 71 65' : 'M29 62 Q35 69 41 62 M59 62 Q65 69 71 62');
const star = x => `<path d="M${x} 53 l3 6.6 7 .8 -5.200 4.800 1.400 7 -6.200 -3.500 -6.200 3.500 1.400 -7 -5.200 -4.800 7 -.8Z" fill="#FF2D3F"/>`;
const spiral = x => `<path class="spin" style="transform-origin:${x}px 62px" d="M${x} 62 q3 -4 5 0 q1 7 -6 6 q-8 -2 -6 -9 q4 -8 12 -4" fill="none" stroke="${INK}" stroke-width="3.200" stroke-linecap="round"/>`;
const tear = `<path class="tear" d="M27 76 C31 82 32 85 32 87 A5 5 0 0 1 22 87 C22 85 23 82 27 76Z" fill="#BFE3FF" stroke="#1160E0" stroke-width="1.500"/>`;
const sparks = `<g class="sparks" stroke="#2ED158" stroke-width="5" stroke-linecap="round"><path d="M6 30 L-2 24 M94 30 L102 24 M4 48 L-7 48 M96 48 L107 48"/></g>`;

const MOODS = {
  happy: { eyes: pupils(), mouth: `<path d="M38 82 Q50 96 62 82Z" fill="${INK}"/>` },
  curious: { eyes: pupils(4, -3), mouth: `<ellipse cx="52" cy="88" rx="5" ry="5.500" fill="${INK}"/>`, brows: line('M26 38 Q35 32 43 38 M58 33 Q67 27 75 33') },
  think: { eyes: pupils(3, -5), mouth: line('M43 88 L58 85'), brows: line('M26 37 L43 39 M58 35 Q67 29 75 34') },
  sad: { eyes: pupils(0, 4), mouth: line('M39 91 Q50 81 61 91'), brows: line('M25 42 L42 35 M58 35 L75 42'), extra: tear },
  cry: { eyes: pupils(0, 5), mouth: `<path class="sob" d="M36 95 Q50 76 64 95 Q50 88 36 95Z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`, brows: line('M24 44 L42 34 M58 34 L76 44'), extra: `${tear}<g class="late">${tear.replace('class="tear"', 'class="tear" style="animation-delay:.7s"')}</g>`, under: '<ellipse class="puddle" cx="50" cy="110" rx="46" ry="7" fill="#8CC1FF"/>' },
  cheer: { eyes: arcs(true), mouth: `<path d="M34 80 Q50 104 66 80Z" fill="${INK}"/><path d="M42 90 Q50 85 58 90 Q50 97 42 90Z" fill="#FF2D3F"/>`, extra: sparks },
  proud: { eyes: star(35) + star(65), mouth: `<path d="M36 81 Q50 99 64 81Z" fill="${INK}"/>`, extra: sparks },
  wow: { eyes: pupils(0, 0, 8), mouth: `<ellipse cx="50" cy="89" rx="7" ry="9" fill="${INK}"/>`, brows: line('M26 33 Q35 26 43 33 M58 33 Q67 26 75 33') },
  sleepy: { eyes: arcs(false), mouth: line('M45 87 Q50 90 55 87'), extra: `<text class="zzz" x="84" y="26" font-size="22" font-weight="800" fill="#1160E0">z</text>` },
  laugh: { eyes: arcs(true), mouth: `<path d="M33 79 Q50 106 67 79Z" fill="${INK}"/><path d="M41 91 Q50 86 59 91 Q50 99 41 91Z" fill="#FF2D3F"/>` },
  dizzy: { eyes: spiral(35) + spiral(65), mouth: line('M38 88 q4 -6 8 0 t8 0 t8 0'), extra: `<g class="stars" fill="#FF2D3F"><circle cx="26" cy="20" r="4"/><circle cx="50" cy="-4" r="4" fill="#2ED158"/><circle cx="76" cy="20" r="4"/></g>` },
};
export const moods = Object.keys(MOODS);

const face = m => `<svg viewBox="-10 0 120 116" aria-hidden="true"><ellipse class="floor" cx="50" cy="110" rx="26" ry="5" fill="${INK}" opacity=".14"/>${m.under || ''}
<g class="body"><path d="M50 4 C62 26 88 44 88 70 A38 38 0 0 1 12 70 C12 44 38 26 50 4Z" fill="#1E7BFF"/><path d="M24 76 A28 28 0 0 0 34 95" fill="none" stroke="#8CC1FF" stroke-width="6" stroke-linecap="round"/>
<path d="M13 62 H87" stroke="#17963A" stroke-width="7"/><g fill="#fff" stroke="#2ED158" stroke-width="6"><circle cx="35" cy="62" r="16"/><circle cx="65" cy="62" r="16"/></g>
<g class="eyes">${m.eyes}</g>${m.brows || ''}${m.mouth}${m.extra || ''}</g></svg>`;

// then: a second mood after `after` milliseconds, e.g. sad first, then curious to find out why
// talk: a list of short facts it says when clicked
export function drop(mood = 'happy', { size = 72, then, after = 1700, talk } = {}) {
  const el = h('span.drop', { style: { '--size': size + 'px' } });
  let timer = 0;
  // shows a face for a while without forgetting the real mood
  el.face = m => { el.dataset.face = m; el.className = el.className.replace(/\bm-\w+|\bdrop\b/g, '').trim() + ' drop m-' + m; el.querySelector('.svg')?.remove(); el.prepend(svg(face(MOODS[m] || MOODS.happy))); };
  el.mood = (m, next, ms = after) => {
    clearTimeout(timer);
    el.now = m; el.face(m);
    if (next) timer = setTimeout(() => el.mood(next), ms);
    return el;
  };
  el.mood(mood, then);
  play(el, talk);
  return el;
}
