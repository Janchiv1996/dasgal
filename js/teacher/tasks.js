// Teacher page: assignments. A form for a new one, and who has finished each.
import { h } from '../core/h.js';
import { SCORE } from '../core/config.js';
import { progressOf, stateOf } from '../brain/classroom.js';
import { reached } from '../brain/tasks.js';
import { TOPICS, UNITS } from '../../content/topics.js';
import { button, lock } from '../ui/bits.js';
import { dateText, dayOf } from '../ui/when.js';
import { teacher } from '../data/teacher.js';
import { share } from './parts.js';
import { TT } from '../../content/text-teacher.js';

const S = TT.tasks, DAY = 86400000;
export default function tasks({ data, cls, now, reload, detail, open }) {
  const place = h('div'), start = button(S.new, () => { place.replaceChildren(form()); start.hidden = true; });
  if (detail) { place.append(form([detail])); start.hidden = true; }

  function form(kids = null) {
    const t = { topics: [], target: SCORE.done, due: dayOf(now + 7 * DAY), lock: 'late', students: kids }, problem = h('p.problem', { 'aria-live': 'assertive' }), count = h('b.count-line'), who = h('div.kid-picks');
    const radio = (name, value, label, line, on, pick) => h('label.choice-line', h('input', { type: 'radio', name, value, checked: on, onchange: pick }), h('span', h('b', label), line && h('small', line)));
    const told = () => { count.textContent = t.topics.length ? S.picked(t.topics.length) : ''; };
    const names = () => {
      who.replaceChildren(); if (!t.students) return;
      who.append(h('div.row', h('button.pick-topic', { type: 'button', onclick: () => { t.students = data.students.filter(s => t.topics.some(x => !reached(x, t.target, stateOf(s)))).map(s => s.id); names(); } }, S.below)),
        ...data.students.map(s => h('label.tick-line', h('input', { type: 'checkbox', checked: t.students.includes(s.id), onchange: e => { t.students = e.target.checked ? [...t.students, s.id] : t.students.filter(x => x !== s.id); } }), s.name)));
    };
    const send = async e => {
      e.preventDefault(); problem.textContent = !t.topics.length ? S.needTopic : t.topics.length > 12 ? S.max : t.due < dayOf(now) || !t.due ? S.needDate : t.students && !t.students.length ? S.needKid : '';
      if (problem.textContent) return;
      el.classList.add('busy');
      try { await teacher.addTask({ class: cls.id, topics: t.topics, target: t.target, due: t.due + 'T23:59:00+08:00', lock: t.lock, students: t.students }); await reload(); if (detail) open('tasks'); } catch { problem.textContent = TT.failed; el.classList.remove('busy'); }
    };
    const el = h('form.task-form', { novalidate: true, onsubmit: send }, h('h2', S.new),
      h('fieldset', h('legend', S.topics, ' ', count), UNITS.map(u => h('details', h('summary', u.mn, ' ', h('small', u.grade)), h('div.ticks', u.topics.map(id => h('label.tick-line', h('input', { type: 'checkbox', value: id, onchange: e => { t.topics = e.target.checked ? [...t.topics, id] : t.topics.filter(x => x !== id); told(); } }), TOPICS[id].mn)))))),
      h('fieldset.inline', h('label', h('span', S.target), h('select', { onchange: e => { t.target = +e.target.value; } }, [60, SCORE.done, 100].map(n => h('option', { value: n, selected: n === t.target }, S.target2(n))))),
        h('label', h('span', S.due), h('input', { type: 'date', name: 'due', min: dayOf(now), value: t.due, onchange: e => { t.due = e.target.value; } }))),
      h('fieldset', h('legend', S.lock), Object.entries(S.locks).map(([k, [name, line]]) => radio('lock', k, name, line, k === t.lock, () => { t.lock = k; }))),
      h('fieldset', h('legend', S.who), radio('who', 'all', S.all, null, !kids, () => { t.students = null; names(); }), radio('who', 'some', S.some, null, !!kids, () => { t.students = []; names(); }), who),
      problem, h('div.row', h('button.btn', { type: 'submit' }, S.save), button(S.cancel, () => { place.replaceChildren(); start.hidden = false; }, 'second')));
    names(); return el;
  }

  const card = t => {
    const p = progressOf(t, data.students, now), late = Date.parse(t.due) < now, drop = h('button.quiet.remove', { type: 'button', onclick: async () => { if (drop.dataset.sure) { drop.disabled = true; try { await teacher.dropTask(t.id); await reload(); } catch { drop.disabled = false; drop.textContent = TT.failed; } } else { drop.dataset.sure = 1; drop.textContent = S.sure; } } }, S.drop);
    return h('article.task' + (late ? '.late' : ''), h('div.task-top', h('h3', t.topics.map(x => TOPICS[x]?.mn || x).join(', ')), drop),
      h('p', `${S.target2(t.target)}, ${S.until(dateText(t.due))}${late ? ', ' + S.over : ''}`, t.lock !== 'no' && h('span.lock-line', lock(), S.locks[t.lock][0])),
      h('div.task-share', share(p.done.length, p.who.length), h('span', S.done(p.done.length, p.who.length))),
      p.open.length > 0 && h('details', h('summary', `${S.open}: ${p.open.length}`), h('p', p.open.map(r => r.student.name).join(', '))));
  };
  return h('section.tasks', start, place, data.tasks.length ? data.tasks.map(card) : h('p', S.none));
}
