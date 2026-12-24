// Sign in, or make an account with the class code. The server side is js/data/online.js and server/account.ts
import { h } from '../core/h.js';
import * as net from '../data/online.js';
import { store, login, logout } from '../data/store.js';
import { log } from '../core/log.js';
import { drop } from '../ui/drop.js';
import { button, link } from '../ui/bits.js';
import { freeTopics } from '../brain/gate.js';
import { TOPICS } from '../../content/topics.js';
import { T } from '../../content/text.js';
import { TT } from '../../content/text-teacher.js';

const L = T.login;
// the three forms: which boxes, what the button says, what it does
const FORMS = {
  login: { title: L.title, boxes: ['email', 'password'], button: L.enter, send: v => net.login(v.email, v.password), more: ['join', 'reset'] },
  join: { title: L.join, boxes: ['name', 'email', 'password', 'code'], button: L.make, send: net.join, more: ['login'], note: L.codeHint },
  reset: { title: L.reset, boxes: ['email', 'code', 'password'], button: L.reset, send: net.reset, more: ['login'], note: L.resetHint },
};
const LINKS = { login: L.enter, join: L.join, reset: L.forgot };
let form = 'login';      // #login-join opens the second one

// shut: this page stands in place of a page that needs an account; after signing in that page opens
export function render({ args, go, redraw, again, shut }) {
  if (store.user) return h('div.login', drop('happy', { size: 110 }), h('h1', store.user.email), store.mine?.teacher && link(TT.title, '#teacher'), button(L.out, () => { logout(); go('home'); }, 'second'));
  if (!again) form = !shut && FORMS[args[0]] ? args[0] : 'login';
  const f = FORMS[form], fresh = form !== 'login', face = drop('happy', { size: 110 }), problem = h('p.problem', { 'aria-live': 'assertive' });
  const BOX = {
    name: [L.name, 'text', 'name', { maxlength: 60 }],
    email: [L.email, 'email', 'email', { inputmode: 'email' }],
    password: [L.password + (fresh ? ` (${L.passwordHint})` : ''), 'password', fresh ? 'new-password' : 'current-password'],
    code: [form === 'reset' ? L.resetCode : L.code, 'text', 'off', { autocapitalize: 'characters' }],
  };
  const el = h('form', { novalidate: true, onsubmit: send },
    f.boxes.map(id => { const [label, type, autocomplete, more] = BOX[id]; return h('label', h('span', label), h('input', { id: 'login-' + id, name: id, type, autocomplete, ...more })); }),
    problem, h('button.btn', { type: 'submit' }, f.button));

  async function send(e) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(el)); v.email = v.email.trim();
    const OK = { name: x => x.trim(), email: x => /^\S+@\S+\.\S+$/.test(x), password: x => x.length >= (fresh ? 8 : 1), code: x => x.trim() };
    const wrong = f.boxes.find(id => !OK[id](v[id]));
    if (wrong) return stop(wrong === 'password' && !fresh ? 'login' : wrong);
    if (!net.online()) return stop(null, L.off);
    el.classList.add('busy'); face.mood('think'); problem.textContent = '';
    try { await login(await f.send(v), form === 'join'); form = 'login'; go(shut ? location.hash.slice(1) : 'home'); }   // a new account keeps what was done as a guest
    catch (err) { log('login failed', err.code || err.message); stop(err.code || 'server'); }
    finally { el.classList.remove('busy'); }
  }
  const stop = (code, text) => { problem.textContent = text || L.errors[code] || L.errors.server; face.mood('sad', 'curious'); };

  return h('div.login', face, h('h1', f.title), shut && h('p.closed-line', L.closed), !net.online() && h('p.note', L.off), f.note && h('p.note', f.note), el,
    h('div.row', f.more.map(id => h('button.' + (id === 'join' ? 'btn.second' : 'quiet'), { type: 'button', onclick: () => { form = id; redraw(); } }, LINKS[id]))),
    shut && freeTopics && h('div.open-now', h('p', L.openNow), h('div.row', freeTopics.map(t => link(TOPICS[t].mn, '#lesson-' + t, 'plain')))),
    h('div.row', link(T.back, '#home', 'plain'), link(TT.title, '#teacher', 'plain')));
}
