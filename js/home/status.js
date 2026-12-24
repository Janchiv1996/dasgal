// Three cards under the first section: class goal, days this week, review.
// The class goal needs an account. With no server at all it shows sample numbers and says so.
import { h } from '../core/h.js';
import { store } from '../data/store.js';
import { week, dueTopics } from '../brain/progress.js';
import { drop } from '../ui/drop.js';
import { online } from '../data/online.js';
import { beads } from '../ui/bits.js';
import { T } from '../../content/text.js';

const SAMPLE = { class: '10-1', solved: 312, goal: 500, sample: true };

function goal() {
  if (!store.user && online()) return h('a.card.blue', { href: '#login' }, h('span', h('strong', T.goal.name), h('span', T.goal.login)));
  const g = store.goal || (store.user ? null : SAMPLE);
  if (!g?.goal) return null;
  const share = Math.min(1, g.solved / g.goal), full = share >= 1;
  return h('div.card.blue.goal', h('span', h('strong', T.goal.title(g.class)), h('span', full ? T.goal.done : T.goal.line(g.solved, g.goal), g.sample && h('small', ` (${T.goal.sample})`)),
    h('span.track', { role: 'img', 'aria-label': Math.round(share * 100) + '%' }, h('i' + (full ? '.full' : ''), { style: { width: share * 100 + '%' } }))));
}

export default function status() {
  const w = week(store.state, Date.now()), due = dueTopics(store.state, Date.now()).length;
  return h('section.status', h('div.in', goal(),
    h('div.card.red', h('span', h('strong', T.home.week), h('span', T.home.weekLine(w.days, w.of)), beads(w.days, w.of))),
    h('a.card.green', { href: '#review' }, drop(due ? 'happy' : 'sleepy', { size: 84 }), h('span', h('strong', T.home.review), h('span', due ? T.home.reviewDue(due) : T.home.reviewNone)))));
}
