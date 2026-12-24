// The drop moves the pages.
//   sweep(work, swap)   another page: it rides a wave across the screen; under the wave the new page is put in place
//   dash(where, mood)   the next step or problem: it runs past, the new content follows
// With less motion (settings) nothing moves and nothing sounds. Looks: css/whoosh.css
import { h, svg } from '../core/h.js';
import { calm } from '../core/prefs.js';
import { drop } from './drop.js';
import { play } from './sound.js';

const IN = 340, OUT = 400, wait = ms => new Promise(go => setTimeout(go, ms));
// how it rides: one after another, so that it is not the same every time
const TRICKS = [['surf', 'cheer'], ['roll', 'laugh'], ['leap', 'wow'], ['fly', 'proud']];
let turn = Math.floor(Math.random() * TRICKS.length), covering = false, latest = null;

// three layers of water, each with a wavy edge on both sides; the last one covers the whole screen
const edge = (x, d) => [[x, 0], [x + d, 17], [x - d, 34], [x + d, 51], [x - d, 68], [x + d, 85], [x, 104]];
const layer = (from, to, color) => { const curve = pts => pts.slice(1).map(([x, y], i) => { const [a, b] = pts[i], m = (b + y) / 2; return `C${a} ${m} ${x} ${m} ${x} ${y}`; }).join(' '), l = edge(from, 2.4), r = edge(to, 2.4).reverse(); return `<path fill="${color}" d="M${l[0]} ${curve(l)} L${r[0]} ${curve(r)}Z"/>`; };
const WATER = `<svg viewBox="0 0 160 104" preserveAspectRatio="none" aria-hidden="true">${layer(4, 156, '#1E7BFF')}${layer(10, 150, '#7DB8FF')}${layer(17, 143, '#DCEBFF')}</svg>`;
const rider = (size, big) => { const [trick, mood] = TRICKS[turn = (turn + 1) % TRICKS.length]; return h('div.rider.' + trick, { style: { '--ride': size + 'px' } }, h('div.trick', drop(mood, { size })), h('div.wake' + (big ? '.big' : ''), h('i'), h('i'), h('i'))); };

export async function sweep(work, swap) {
  latest = [work, swap];
  if (covering) return;                                 // the wave on its way takes the newest page
  if (calm() || document.hidden) return swap(await work);
  covering = true; document.querySelector('.sweep')?.remove(); play('whoosh');
  const water = svg(WATER, 'water'), ride = rider(Math.round(Math.max(130, Math.min(300, innerWidth * 0.11))), true), el = h('div.sweep', { 'aria-hidden': 'true' }, water, ride);
  document.documentElement.append(el);
  const move = (what, from, to, ms, easing) => what.animate([{ transform: `translateX(${from}vw)` }, { transform: `translateX(${to}vw)` }], { duration: ms, easing, fill: 'forwards' });
  move(water, -160, 0, IN, 'cubic-bezier(.3, .1, .5, 1)'); move(ride, -75, -6, IN, 'cubic-bezier(.2, .4, .6, 1)');
  await wait(IN);
  let now, page; do { now = latest; page = await now[0]; } while (now !== latest);
  covering = false; now[1](page);
  await new Promise(go => requestAnimationFrame(go));
  move(water, 0, 160, OUT, 'cubic-bezier(.5, 0, .7, .9)'); move(ride, -6, 80, OUT, 'cubic-bezier(.5, 0, .8, .7)');
  await wait(OUT + 30); el.remove();
}

export function dash(content, quiet) {
  if (calm()) return;
  if (!quiet) play('swish');
  document.querySelector('.dash')?.remove();
  const size = Math.round(Math.max(84, Math.min(170, innerWidth * 0.06))), el = h('div.dash', { 'aria-hidden': 'true' }, rider(size));
  document.documentElement.append(el);
  el.animate([{ transform: 'translateX(-22vw)' }, { transform: 'translateX(112vw)' }], { duration: 640, easing: 'cubic-bezier(.35, .1, .6, 1)', fill: 'forwards' });
  setTimeout(() => el.remove(), 660);
  const room = part => Math.max(0, Math.min(46, document.documentElement.clientWidth - part.getBoundingClientRect().right));      // never past the edge of a phone
  for (const part of [content].flat().filter(Boolean)) part.animate([{ transform: `translateX(${room(part)}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2, .8, .3, 1)' });
}
