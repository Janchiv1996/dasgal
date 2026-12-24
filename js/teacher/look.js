// Teacher page, first tab: how the class is doing, who needs help, which mistakes come most.
import { h } from '../core/h.js';
import { totals, everyDay, attention } from '../brain/classroom.js';
import { TOPICS } from '../../content/topics.js';
import { tile, dayChart, quiet, share, table } from './parts.js';
import { dayOf, dateText } from '../ui/when.js';
import { nameOf } from './mistakes.js';
import { TT } from '../../content/text-teacher.js';

const L = TT.look;
export default async function look({ data, days, open, now }) {
  const n = totals(data), who = attention(data, now), all = everyDay(data.days, days, dayOf(now)), worst = data.mistakes.slice(0, 5), names = await Promise.all(worst.map(nameOf));
  return h('div.look',
    h('div.tiles', tile(L.active, L.of(n.active, n.students)), tile(L.solved, n.solved), tile(L.right, n.right === null ? '–' : n.right + ' %'), tile(L.topics, n.topics.toFixed(1))),
    h('section', h('h2', L.chart), dayChart(all), h('details', h('summary', L.asTable), table([L.day, L.solved, L.correct, L.kids], all.map(d => h('tr', h('th', { scope: 'row' }, dateText(d.day)), h('td', d.solved), h('td', d.correct), h('td', d.students)))))),
    h('div.two', h('section', h('h2', L.attention), who.length ? h('ul.who', who.slice(0, 8).map(w => h('li', h('button', { type: 'button', onclick: () => open('kids', w.student.id) }, h('b', w.student.name), h('span', TT.why[w.why](TOPICS[w.topic]?.mn, w.n)))))) : h('p', L.calm), who.length > 8 && quiet(L.all, () => open('kids'))),
      h('section', h('h2', L.mistakes), worst.length ? h('ul.worst', worst.map((m, i) => h('li', h('span', h('b', names[i]), h('small', TOPICS[m.topic]?.mn || m.topic)), share(m.students, n.students), h('em', TT.kids.count(m.students))))) : h('p', L.noMistakes), worst.length > 0 && quiet(L.all, () => open('mistakes')))));
}
