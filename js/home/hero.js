// First section: the question of the next topic, the big drop, water at the bottom.
import { h, svg } from '../core/h.js';
import { TOPICS } from '../../content/topics.js';
import { store } from '../data/store.js';
import { nextTopic } from '../brain/progress.js';
import { drop } from '../ui/drop.js';
import { scene } from '../ui/scenes.js';
import { link } from '../ui/bits.js';
import { T } from '../../content/text.js';

const wave = (cls, fill) => svg(`<svg viewBox="0 0 2880 200" preserveAspectRatio="none" aria-hidden="true"><path fill="${fill}" d="M0 60 C240 0 480 0 720 60 S1200 120 1440 60 S1920 0 2160 60 S2640 120 2880 60 V200 H0Z"/></svg>`, 'wave ' + cls);
const COLORS = ['#FF2D3F', '#2ED158', '#fff'];

export default function hero() {
  const id = nextTopic(Object.keys(TOPICS).filter(t => TOPICS[t].ready), store.state), t = TOPICS[id], seen = store.state.lessons[id];
  return h('section.hero', h('div.in',
    h('div.words', h('p.lead', T.home.lead), h('h1', t.question || t.mn), h('p.topic', h('strong', t.mn), ' ', h('span.en', `(${t.en})`)),
      link(seen ? T.home.practise : T.home.start, (seen ? '#practice-' : '#lesson-') + id, 'btn.big')),
    h('div.art', drop('curious', { size: 250, talk: T.drop }), scene(t.art))),
    h('div.sea', { 'aria-hidden': 'true' }, wave('back', '#8CC1FF'), Array.from({ length: 14 }, (_, i) =>
      h('i', { style: { left: (i * 23 + 4) % 97 + '%', bottom: 8 + (i * 17) % 34 + 'px', '--d': (i * 0.7) % 5 + 's', '--s': 12 + (i * 5) % 16 + 'px', background: COLORS[i % 3] } })), wave('front', '#1E7BFF')));
}
