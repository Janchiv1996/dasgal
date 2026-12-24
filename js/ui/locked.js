// A topic that is closed: by an assignment that has to be finished first, or by the teacher. js/brain/tasks.js decides.
//   locked('conc')      gives the page to show in place of the topic, or null when it is open
//   locked(null, 'mole')   the same for the check of a unit
import { h } from '../core/h.js';
import { store } from '../data/store.js';
import { closedBy, holding } from '../brain/tasks.js';
import { topicFree } from '../brain/gate.js';
import { TOPICS } from '../../content/topics.js';
import { drop } from './drop.js';
import { link, lock } from './bits.js';
import { TT } from '../../content/text-teacher.js';

// 'guest': needs an account (js/main.js shows the sign-in page), 'task' or 'unit': see js/brain/tasks.js
export const whyClosed = (topic, unit = TOPICS[topic]?.unit) => (!store.user && !topicFree(topic) ? 'guest' : closedBy(store.mine, store.state, Date.now(), topic, unit));
export const wayTo = topic => (store.state.lessons[topic] ? '#practice-' : '#lesson-') + topic;
export function locked(topic, unit) {
  const why = whyClosed(topic, unit); if (!why) return null;
  const left = why === 'task' ? [...new Set(holding(store.mine, store.state, Date.now()).flatMap(t => t.left))] : [];
  return h('div.empty.locked', h('div.lock-face', drop('sleepy', { size: 150 }), lock()), h('h1', TT.closed[why]), h('p', TT.closed[why + 'Line']),
    left.length > 0 && h('div.row', left.map((t, i) => link(TOPICS[t].mn, wayTo(t), i ? 'btn.second' : 'btn'))), link(TT.closed.road, '#' + (TOPICS[topic]?.subject || 'chem'), 'plain'));
}
