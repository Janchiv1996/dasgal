// The settings window, opened by the gear in the menu, in lessons and in practice. A new setting = one row here.
import { h, svg } from '../core/h.js';
import { VERSION } from '../core/config.js';
import { prefs, setPref } from '../core/prefs.js';
import { store, logout } from '../data/store.js';
import { button, link } from './bits.js';
import { play } from './sound.js';
import { T } from '../../content/text.js';

const S = T.settings;
const row = (name, text, control) => h('div.set', h('div', h('b', name), text && h('small', text)), control);
function toggle(pref, name, text) {
  const b = h('button.toggle', { type: 'button', role: 'switch', 'aria-label': name, 'aria-checked': String(prefs[pref]), onclick: () => { setPref(pref, !prefs[pref]); b.setAttribute('aria-checked', String(prefs[pref])); if (prefs[pref]) play(pref === 'sound' ? 'right' : 'tap'); } }, h('i'));
  return row(name, text, b);
}
function oneOf(pref, name, text, options) {
  const bs = Object.entries(options).map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(prefs[pref] === v), onclick: () => { setPref(pref, v); bs.forEach((b, i) => b.setAttribute('aria-pressed', String(Object.keys(options)[i] === v))); } }, t));
  return row(name, text, h('div.one-of', { role: 'group', 'aria-label': name }, bs));
}

export function settings() {
  const box = h('dialog.settings',
    h('div.settings-top', h('h2', S.title), h('button.close', { type: 'button', 'aria-label': T.close, onclick: () => box.close() }, svg('<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 3 L19 19 M19 3 L3 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'))),
    toggle('sound', S.sound, S.soundLine), 'vibrate' in navigator && toggle('buzz', S.buzz, S.buzzLine), toggle('film', S.film, S.filmLine), toggle('en', S.en, S.enLine),
    oneOf('motion', S.motion, S.motionLine, S.motions),
    row(store.user ? store.user.email : S.guest, store.user ? S.saved : S.guestLine, store.user ? button(T.login.out, () => { logout(); box.close(); location.hash === '#home' ? location.reload() : (location.hash = 'home'); }, 'second') : link(T.login.title, '#login', 'btn.second')),
    h('p.fine', S.privacy), h('p.fine', `${T.app} ${VERSION}`));
  box.addEventListener('close', () => box.remove());
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('a')) box.close(); });      // a click beside the window closes it
  document.body.append(box); box.showModal();
}
export const gear = () => h('button.gear', { type: 'button', 'aria-label': S.title, title: S.title, onclick: settings }, svg('<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8 H12 M18 8 H24 M4 20 H9 M15 20 H24"/><circle cx="15" cy="8" r="3"/><circle cx="12" cy="20" r="3"/></svg>'));
