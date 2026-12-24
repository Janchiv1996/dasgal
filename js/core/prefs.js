// The student's settings, kept on this device. A new setting = one line in START and one row in js/ui/settings.js
const KEY = 'dasgal:prefs', START = { sound: true, buzz: true, motion: 'auto', en: true, film: true, set: null };       // set: a sound set of content/sounds.js, null = the one for everyone
export const prefs = { ...START };
try { Object.assign(prefs, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* storage blocked: the settings last until the page is closed */ }

const small = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
export const calm = () => (prefs.motion === 'auto' ? !!small?.matches : prefs.motion === 'less');     // true: nothing moves by itself

export function applyPrefs() {
  const page = globalThis.document?.documentElement; if (!page) return;
  page.classList.toggle('calm', calm()); page.classList.toggle('no-en', !prefs.en);
}
export function setPref(name, value) {
  prefs[name] = value; applyPrefs();
  try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* the same */ }
}
small?.addEventListener?.('change', applyPrefs);
