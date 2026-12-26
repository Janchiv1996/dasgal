// Starts the app and opens screens. Each screen is its own file, loaded when needed:
// a broken screen shows a message, the others keep working. Errors store themselves: js/data/errors.js
import { h } from './core/h.js';
import { log, fail, at } from './core/log.js';
import { open, store } from './data/store.js';
import { watch } from './data/errors.js';
import { ERRORS } from './core/config.js';
import { mayOpen } from './brain/gate.js';
import { applyPrefs, calm } from './core/prefs.js';
import { listen } from './ui/sound.js';
import { menu } from './ui/menu.js';
import { broken, askReport } from './ui/report.js';
import { sweep } from './ui/whoosh.js';

// route name -> file in js/screens/, and which menu item is lit. No menu = full attention (lesson, practice)
const ROUTES = {
  home: { file: 'home', menu: 'home' }, chem: { file: 'road', menu: 'chem' }, bio: { file: 'road', menu: 'bio' }, review: { file: 'review', menu: 'review' }, mistakes: { file: 'mistakes', menu: 'mistakes' },
  clips: { file: 'clips', menu: 'clips' }, sounds: { file: 'sounds', menu: '' }, teacher: { file: 'teacher', menu: 'teacher' }, stickers: { file: 'stickers', menu: 'stickers' }, login: { file: 'login', menu: 'login' }, debug: { file: 'debug', menu: '' }, voice: { file: 'voice' },
  lesson: { file: 'lesson' }, practice: { file: 'practice' }, fix: { file: 'practice' }, check: { file: 'check' }, film: { file: 'film' },
};

const root = document.getElementById('app');
const go = where => { if (location.hash === '#' + where) show(); else location.hash = where; };
let turn = 0;

async function show(again = false) {      // again: the same page once more, without the wave (another form on the sign-in page)
  const [route, ...args] = location.hash.slice(1).split('-'), name = ROUTES[route] ? route : 'home', mine = ++turn;
  const shut = !store.user && !mayOpen(name, args[0]), r = shut ? { file: 'login', menu: ROUTES[name].menu || '' } : ROUTES[name];      // shut: the sign-in page in place of this one; after signing in it opens
  at({ screen: r.file, problem: null }); log('screen', location.hash || '#home');
  const load = (async () => {
    try { return await (await import(`./screens/${r.file}.js`)).render({ route: name, args, go, redraw: () => show(true), again: again === true, shut }); }
    catch (e) { fail(`js/screens/${r.file}.js`, e); if (fresh(e)) return new Promise(() => location.reload()); return broken(); }
  })();
  const slow = setTimeout(() => { if (mine === turn) fail(`js/screens/${r.file}.js`, 'the page did not open in time', 'slow'); }, ERRORS.slow); load.finally(() => clearTimeout(slow));
  const swap = page => {
    if (mine !== turn) return;       // the student has already gone somewhere else
    root.className = r.menu === undefined ? 'alone' : '';
    root.replaceChildren(...(r.menu === undefined ? [] : [menu(r.menu)]), h('main' + (r.file === 'home' || r.file === 'road' ? '' : '.page'), page));
    if (again !== true) scrollTo(0, 0);
  };
  if (again === true) return swap(await load);
  if (!root.querySelector('.start')) return sweep(load, swap);
  if (await hello() && mine === turn) sweep(load, swap); else swap(await load);      // the first screen
}

// a file of the page could not be fetched: a new version may have come meanwhile. Opens the page again, once in a minute at most
function fresh(e) {
  if (!/dynamically imported|importing a module/i.test(e?.message || '') || !navigator.onLine) return false;
  try { const last = Number(sessionStorage.getItem('dasgal:fresh') || 0); if (Date.now() - last < 60000) return false; sessionStorage.setItem('dasgal:fresh', Date.now()); return true; } catch { return false; }
}

// the first screen (index.html) stays long enough to be seen, once in a visit: true when it was this time
async function hello() {
  try { if (calm() || sessionStorage.getItem('dasgal:hello')) return false; sessionStorage.setItem('dasgal:hello', '1'); } catch { return false; }
  await new Promise(go => setTimeout(go, Math.max(0, 1500 - performance.now())));
  return true;
}

addEventListener('hashchange', () => show());
addEventListener('error', e => fail(e.filename?.match(/js\/.*\.js/)?.[0] || 'js/main.js', e.error || e.message));
addEventListener('unhandledrejection', e => fail('js/main.js', e.reason));
addEventListener('keydown', e => { if (e.ctrlKey && e.shiftKey && e.code === 'KeyE') { e.preventDefault(); askReport(); } });   // report from anywhere

watch(); applyPrefs(); listen();
const late = setTimeout(() => fail('js/data/store.js', 'the site did not start in time', 'slow'), ERRORS.slow);
try { await open(); } catch (e) { fail('js/data/store.js', e); }
clearTimeout(late);
show();
