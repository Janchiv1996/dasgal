// #teacher: the teacher's own page. Classes on top, then the tabs, each in its own file in js/teacher/.
//   #teacher-10-1-kids-<student>     class, tab, one student
import { h } from '../core/h.js';
import { fail } from '../core/log.js';
import { store } from '../data/store.js';
import { teacher } from '../data/teacher.js';
import { button, link } from '../ui/bits.js';
import { drop } from '../ui/drop.js';
import { T } from '../../content/text.js';
import { TT } from '../../content/text-teacher.js';
import look from '../teacher/look.js';
import kids from '../teacher/kids.js';
import topics from '../teacher/topics.js';
import mistakes from '../teacher/mistakes.js';
import tasks from '../teacher/tasks.js';
import set from '../teacher/set.js';

const TABS = { look, kids, topics, mistakes, tasks, set };
let days = 7;

export async function render({ args, redraw: again }) {
  if (!store.user) return h('div.empty', drop('curious', { size: 130 }), h('h1', TT.title), h('p', TT.login), link(T.login.title, '#login'));
  let classes; try { classes = await teacher.classes(); } catch (e) { return h('div.empty', drop('sad', { size: 130 }), h('h1', TT.title), h('p', TT.failed), button(TT.again, again)); }
  if (!classes.length) return enter(again);
  const rest = args.join('-'), at = classes.find(c => rest === c.id || rest.startsWith(c.id + '-')) || classes[0], [tab, ...more] = rest.startsWith(at.id + '-') ? rest.slice(at.id.length + 1).split('-') : [];
  const now = { cls: at, tab: TABS[tab] ? tab : 'look', detail: more.join('-') || null }, page = h('div.teacher');

  async function draw(fresh = false) {
    history.replaceState(null, '', `#teacher-${now.cls.id}-${now.tab}${now.detail ? '-' + now.detail : ''}`);        // the address follows without a new page
    const body = h('div.teacher-body', h('p.wait', TT.wait)), pick = (list, on, go, name) => h('div.pills', { role: 'group', 'aria-label': name }, list.map(([v, text]) => h('button', { type: 'button', 'aria-pressed': String(on === v), onclick: () => { go(v); draw(); } }, text)));
    const old = page.querySelector('.teacher-body');
    page.replaceChildren(h('header.teacher-top', h('h1', TT.title), pick(classes.map(c => [c.id, c.id]), now.cls.id, id => { now.cls = classes.find(c => c.id === id); now.detail = null; }, T.login.code), now.tab !== 'set' && now.tab !== 'tasks' && pick([[7, TT.days[7]], [30, TT.days[30]], [0, TT.days[0]]], days, v => { days = v; }, TT.look.day), link(TT.voice, '#voice', 'plain')),
      h('nav.teacher-tabs', Object.keys(TABS).map(k => h('button', { type: 'button', 'aria-current': k === now.tab ? 'page' : null, onclick: () => { now.tab = k; now.detail = null; draw(); } }, TT.tabs[k]))), old || body);
    const what = JSON.stringify([now.cls.id, now.tab, now.detail, days]);
    let made;
    try {
      const data = await teacher.data(now.cls.id, days, fresh);
      const open = (t, detail = null) => { now.tab = t; now.detail = detail; draw(); scrollTo(0, 0); };
      made = !data.students.length && !['set', 'tasks'].includes(now.tab) ? h('p.none', TT.none) : await TABS[now.tab]({ data, cls: now.cls, days, now: Date.now(), detail: now.detail, open, redraw: () => draw(), reload: () => draw(true) });
    } catch (e) { fail(`js/teacher/${now.tab}.js`, e); made = h('div', h('p.problem', TT.failed), button(TT.again, () => draw(true), 'second')); }
    if (what === JSON.stringify([now.cls.id, now.tab, now.detail, days])) (old || body).replaceChildren(made);
  }
  await draw(); return page;
}

// a signed in person who is not a teacher yet: the one-time code
function enter(again) {
  const problem = h('p.problem', { 'aria-live': 'assertive' }), box = (id, label, more) => h('label', h('span', label), h('input', { name: id, autocomplete: 'off', ...more }));
  const el = h('form', { novalidate: true, onsubmit: async e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(el)); if (!v.code.trim()) return void (problem.textContent = TT.code.wrong);
    el.classList.add('busy'); try { if (await teacher.become(v.code, v.name)) return again(); problem.textContent = TT.code.wrong; } catch { problem.textContent = TT.failed; } el.classList.remove('busy');
  } }, box('name', TT.code.name, { maxlength: 60 }), box('code', TT.code.code, { autocapitalize: 'characters' }), problem, h('button.btn', { type: 'submit' }, TT.code.button));
  return h('div.login', drop('curious', { size: 110 }), h('h1', TT.title), h('p.note', TT.code.line), el);
}
