// Review: opens practice for the finished topic that has waited longest, or says there is nothing to do.
import { h } from '../core/h.js';
import { store } from '../data/store.js';
import { dueTopics, topicOf, nextTopic } from '../brain/progress.js';
import { drop } from '../ui/drop.js';
import { link } from '../ui/bits.js';
import { TOPICS } from '../../content/topics.js';
import { T } from '../../content/text.js';

export function render({ go }) {
  const due = dueTopics(store.state, Date.now()).sort((a, b) => topicOf(store.state, a).due - topicOf(store.state, b).due);
  if (due.length) { go('practice-' + due[0]); return h('div'); }
  const free = nextTopic(Object.keys(TOPICS).filter(id => TOPICS[id].ready), store.state);
  return h('div.empty', drop('sleepy', { size: 150 }), h('h1', T.review.none), h('p', T.home.reviewNone), link(T.review.free, '#practice-' + free));
}
