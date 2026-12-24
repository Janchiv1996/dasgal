// Teacher page: the list of students, and one student close up.
import { h } from '../core/h.js';
import { finished, percent, daysAgo, stateOf, shade } from '../brain/classroom.js';
import { openMistakes } from '../brain/progress.js';
import { TOPICS, UNITS } from '../../content/topics.js';
import { button } from '../ui/bits.js';
import { teacher } from '../data/teacher.js';
import { tile, quiet, table } from './parts.js';
import { lastText } from '../ui/when.js';
import { nameOf } from './mistakes.js';
import { TT } from '../../content/text-teacher.js';

const K = TT.kids; let sort = 'name', down = false;
const place = s => { const p = s.place, t = p && TOPICS[p.topic]; if (!t) return [K.start, '']; return [t.mn, p.step !== null && !s.lessons?.[p.topic] ? K.lesson(p.step + 1) : K.practice(s.topics?.[p.topic]?.score || 0)]; };
const VALUE = { name: s => s.name.toLowerCase(), now: s => place(s)[0], done: finished, solved: s => s.solved, right: s => percent(s.correct, s.solved) ?? -1, last: s => Date.parse(s.last) || 0 };

export default function kids({ data, open, now, redraw, detail }) {
  const one = detail && data.students.find(s => s.id === detail); if (one) return kid(one, { open, now });
  const list = [...data.students].sort((a, b) => { const x = VALUE[sort](a), y = VALUE[sort](b); return (x < y ? -1 : x > y ? 1 : 0) * (down ? -1 : 1); });
  const head = Object.keys(VALUE).map(k => h('button.sort', { type: 'button', 'aria-pressed': String(sort === k), onclick: () => { down = sort === k ? !down : k !== 'name' && k !== 'now'; sort = k; redraw(); } }, K[k], sort === k && (down ? ' ↓' : ' ↑')));
  return h('section', h('p.fine', K.count(list.length)), table(head, list.map(s => { const [topic, where] = place(s); return h('tr', h('th', { scope: 'row' }, h('button.name', { type: 'button', onclick: () => open('kids', s.id) }, s.name)), h('td', topic, where && h('small', where)), h('td.n', finished(s)), h('td.n', s.solved), h('td.n', percent(s.correct, s.solved) ?? '–'), h('td', lastText(daysAgo(s.last, now)))); }), '.kids'));
}

async function kid(s, { open, now }) {
  const st = stateOf(s), wrong = openMistakes(st).slice(0, 12), names = await Promise.all(wrong.map(m => { const [topic, mistake] = m.key.split('-'); return nameOf({ topic, mistake }); })), note = h('p.reset', { role: 'status' });
  const units = UNITS.filter(u => u.topics.some(t => st.topics[t]?.tries));
  return h('section.kid', h('div.kid-top', quiet(TT.back, () => open('kids')), h('h2', s.name)),
    h('div.tiles', tile(K.done, finished(s)), tile(K.solved, s.solved, TT.kid.days(s.days)), tile(K.right, percent(s.correct, s.solved) ?? '–'), tile(K.last, lastText(daysAgo(s.last, now)))),
    units.map(u => h('div.kid-unit', h('h3', u.mn), h('div.row', u.topics.map(t => h('span.cell-chip.h' + shade(s, t), TOPICS[t].mn, h('b', st.topics[t]?.tries ? st.topics[t].score : '–')))))),
    h('h3', TT.kid.mistakes), wrong.length ? h('ul.worst', wrong.map((m, i) => h('li', h('span', h('b', names[i]), h('small', TOPICS[m.key.split('-')[0]]?.mn)), h('em', TT.kid.times(m.n))))) : h('p', TT.kid.noMistakes),
    h('div.row', button(TT.kid.give, () => open('tasks', s.id)), button(TT.kid.reset, async e => { e.target.disabled = true; try { note.textContent = TT.kid.resetLine(await teacher.reset(s.id)); } catch { note.textContent = TT.failed; } e.target.disabled = false; }, 'second')), note);
}
