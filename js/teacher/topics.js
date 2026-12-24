// Teacher page: scores of the class, students down, topics of one unit across.
import { h } from '../core/h.js';
import { shade, percent } from '../brain/classroom.js';
import { TOPICS, UNITS } from '../../content/topics.js';
import { table } from './parts.js';
import { TT } from '../../content/text-teacher.js';

let picked = null;
export default function topics({ data, open, redraw }) {
  const used = u => data.students.reduce((n, s) => n + u.topics.filter(t => s.topics?.[t]?.tries).length, 0);
  const unit = UNITS.find(u => u.id === picked) || [...UNITS].sort((a, b) => used(b) - used(a))[0], by = Object.fromEntries(data.topics.map(t => [t.topic, t]));
  const mean = t => { const list = data.students.map(s => s.topics?.[t]).filter(x => x?.tries); return list.length ? Math.round(list.reduce((n, x) => n + x.score, 0) / list.length) : '–'; };
  return h('section', h('div.unit-tabs', UNITS.map(u => h('button.pick-topic', { type: 'button', 'aria-pressed': String(u === unit), onclick: () => { picked = u.id; redraw(); } }, u.mn))),
    h('div.legend', h('span', TT.topics.line), TT.topics.steps.map((t, i) => h('span', h('i.h' + i), t))),
    table([TT.topics.kid, ...unit.topics.map(t => TOPICS[t].mn)], [
      ...data.students.map(s => h('tr', h('th', { scope: 'row' }, h('button.name', { type: 'button', onclick: () => open('kids', s.id) }, s.name)), unit.topics.map(t => h('td.h' + shade(s, t), s.topics?.[t]?.tries ? s.topics[t].score : '')))),
      h('tr.sum', h('th', { scope: 'row' }, TT.topics.mean), unit.topics.map(t => h('td', mean(t)))), h('tr.sum', h('th', { scope: 'row' }, TT.topics.right), unit.topics.map(t => h('td', by[t] ? percent(by[t].correct, by[t].solved) : '–')))], '.heat'));
}
