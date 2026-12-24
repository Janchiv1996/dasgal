// Two big cards, chemistry and biology: how far the student is, a button to go on, a link to the roadmap.
import { h } from '../core/h.js';
import { TOPICS, unitsOf, readyIn } from '../../content/topics.js';
import { store } from '../data/store.js';
import { resume } from '../brain/progress.js';
import { scene } from '../ui/scenes.js';
import { link } from '../ui/bits.js';
import { T } from '../../content/text.js';

function card(subject) {
  const ids = unitsOf(subject).flatMap(u => u.topics), done = ids.filter(id => store.state.stickers[id]).length, r = resume(readyIn(subject), store.state), t = TOPICS[r.topic];
  return h('article.subject.' + subject, h('div.about', h('h2', T.subject[subject]), h('p', T.road.count(unitsOf(subject).length, ids.length)),
    h('span.track', { role: 'img', 'aria-label': `${done} / ${ids.length}` }, h('i', { style: { width: done / ids.length * 100 + '%' } })), h('p', T.road.done(done, ids.length)),
    h('p.next', T.home.next + ': ', h('strong', t.mn)), h('div.row', link(r.started ? T.home.go : T.home.start, r.href), link(T.road.open, '#' + subject, 'plain'))),
    scene(t.art));
}
export default () => h('section.subjects', h('div.in', card('chem'), card('bio')));
