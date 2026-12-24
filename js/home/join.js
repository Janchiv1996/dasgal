// For a visitor who has not signed in: what signing in opens, and the two buttons.
import { h } from '../core/h.js';
import { store } from '../data/store.js';
import { freeTopics } from '../brain/gate.js';
import { readyIn } from '../../content/topics.js';
import { link } from '../ui/bits.js';
import { T } from '../../content/text.js';

export default function join() {
  if (store.user || !freeTopics) return null;
  return h('section.join-band', h('div.in', h('div', h('h2', T.login.all(readyIn('chem').length + readyIn('bio').length)), h('p', T.login.allLine)),
    h('div.row', link(T.login.join, '#login-join'), link(T.login.enter, '#login', 'btn.second'))));
}
