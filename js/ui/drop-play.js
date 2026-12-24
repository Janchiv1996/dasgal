// How the drop answers to the pointer: eyes follow it, it leans and wakes up when it comes near,
// a click makes it laugh, many quick clicks make it dizzy, then it splashes and comes together again.
import { h } from '../core/h.js';

import { calm } from '../core/prefs.js';
const move = (el, frames, ms) => !calm() && el.querySelector('.svg')?.animate(frames, { duration: ms, easing: 'ease-out' });
const CLICKS = ['laugh', 'cheer', 'wow', 'proud'];       // one after another
const DIZZY = 5, SPLASH = 8;                              // quick clicks in a row

let x = 0, y = 0, waiting = false;
if (typeof addEventListener === 'function') addEventListener('pointermove', e => {
  x = e.clientX; y = e.clientY;
  if (!waiting) { waiting = true; requestAnimationFrame(() => { waiting = false; document.querySelectorAll('.drop').forEach(watch); }); }
}, { passive: true });

function watch(el) {
  const r = el.getBoundingClientRect();
  if (!r.width || r.bottom < -200 || r.top > innerHeight + 200) return;
  const dx = x - r.left - r.width / 2, dy = y - r.top - r.height / 2, far = Math.hypot(dx, dy) || 1, k = Math.min(1, far / 160);
  el.style.setProperty('--lx', (dx / far * 7 * k).toFixed(1) + 'px');
  el.style.setProperty('--ly', (dy / far * 6 * k).toFixed(1) + 'px');
  const near = far < r.width * 0.95;
  el.style.setProperty('--lean', near && !calm() ? (dx / r.width * 14).toFixed(1) + 'deg' : '0deg');
  if (near !== !!el.near) { el.near = near; el.greet(near); }
}

export function play(el, talk) {
  let quick = 0, last = 0, timer = 0, said = 0;
  const back = ms => { clearTimeout(timer); timer = setTimeout(() => el.face(el.now), ms); };

  el.greet = near => {
    if (el.busy || el.now === 'sad' || el.now === 'cry') return;
    if (!near) return back(250);
    clearTimeout(timer);
    el.face(el.now === 'sleepy' ? 'wow' : 'happy');
    move(el, [{ transform: 'none' }, { transform: 'translateY(-9%)' }, { transform: 'none' }], 380);
  };

  function poke() {
    if (el.busy) return;
    const now = Date.now(); quick = now - last < 700 ? quick + 1 : 1; last = now;
    if (quick >= SPLASH) { quick = 0; return splash(); }
    const m = quick >= DIZZY ? 'dizzy' : el.now === 'sad' || el.now === 'cry' ? 'curious' : CLICKS[(said + quick - 1) % CLICKS.length];
    el.face(m); back(m === 'dizzy' ? 2200 : 1400);
    move(el, [{ transform: 'none' }, { transform: 'scale(1.22, .72)', offset: 0.2 }, { transform: 'scale(.86, 1.18) translateY(-12%)', offset: 0.5 }, { transform: 'scale(1.06, .95)', offset: 0.8 }, { transform: 'none' }], 520);
    if (talk && quick === 1) say(talk[said++ % talk.length]);
  }

  function splash() {
    if (calm()) return;
    el.busy = true;
    const body = el.querySelector('.svg'); body.style.opacity = 0;
    for (let i = 0; i < 14; i++) {
      const bit = h('i.bit'), a = i / 14 * 6.283, far = 70 + (i * 37) % 60, size = 9 + (i * 5) % 13;
      bit.style.width = bit.style.height = size + 'px'; el.append(bit);
      const out = `translate(${Math.cos(a) * far}%, 0) translate(${(Math.cos(a) * far).toFixed(0)}px, ${(Math.sin(a) * far * 0.8 - 20).toFixed(0)}px)`;
      bit.animate([{ transform: 'none' }, { transform: out, offset: 0.4 }, { transform: out, offset: 0.62 }, { transform: 'scale(.6)' }], { duration: 1300, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => bit.remove();
    }
    setTimeout(() => { el.busy = false; el.face('wow'); back(1300); move(el, [{ transform: 'scale(.2)' }, { transform: 'scale(1.18)', offset: 0.6 }, { transform: 'none' }], 420); }, 1250);
  }

  function say(text) {
    el.querySelector('.bubble')?.remove();
    const b = h('span.bubble', { role: 'status' }, text);
    el.append(b); setTimeout(() => b.remove(), 4200);
  }

  el.addEventListener('pointerdown', poke);
  if (talk) { el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'Дусал'); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } }); }
}
