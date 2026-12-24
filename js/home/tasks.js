// Assignments of the student: right under the first section, only when there are any.
import { h } from '../core/h.js';
import { store } from '../data/store.js';
import { tasksOf, reached } from '../brain/tasks.js';
import { topicOf } from '../brain/progress.js';
import { wayTo } from '../ui/locked.js';
import { TOPICS } from '../../content/topics.js';
import { lock } from '../ui/bits.js';
import { dateText } from '../ui/when.js';
import { TT } from '../../content/text-teacher.js';

const S = TT.home;
export default function tasks() {
  const list = store.mine?.teacher ? [] : tasksOf(store.mine, store.state, Date.now()).filter(t => !t.done || !t.late);
  if (!list.length) return null;
  return h('section.homework', h('div.in', h('h2', S.title), h('div.homework-list', list.map(t => h('article' + (t.done ? '.done' : t.late ? '.late' : ''),
    h('p.until', t.done ? S.done : t.late ? S.over(dateText(t.due)) : S.until(dateText(t.due), t.days), !t.done && t.lock !== 'no' && h('span.lock-line', lock(), t.lock === 'now' || t.late ? S.locked : S.lockLater)),
    t.topics.filter(id => TOPICS[id]).map(id => { const score = Math.min(t.target, reached(id, t.target, store.state) ? t.target : topicOf(store.state, id).score), ok = score >= t.target; return h('a.homework-topic', { href: wayTo(id) }, h('b', TOPICS[id].mn), h('span.track', h('i' + (ok ? '.full' : ''), { style: { width: score / t.target * 100 + '%' } })), h('em', ok ? '✓' : S.points(score, t.target))); }))))));
}
