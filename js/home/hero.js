// First section: "continue where you left off" with the topic, or the first question for a new student. The big drop, water at the bottom.
import { h, svg } from '../core/h.js';
import { TOPICS, UNITS, readyIn } from '../../content/topics.js';
import { SCORE } from '../core/config.js';
import { store } from '../data/store.js';
import { resume, topicOf } from '../brain/progress.js';
import { pending } from '../brain/badges.js';
import { drop } from '../ui/drop.js';
import { scene } from '../ui/scenes.js';
import { link } from '../ui/bits.js';
import { holding } from '../brain/tasks.js';
import { wayTo } from '../ui/locked.js';
import { T } from '../../content/text.js';

const wave = (cls, fill) => svg(`<svg viewBox="0 0 2880 200" preserveAspectRatio="none" aria-hidden="true"><path fill="${fill}" d="M0 60 C240 0 480 0 720 60 S1200 120 1440 60 S1920 0 2160 60 S2640 120 2880 60 V200 H0Z"/></svg>`, 'wave ' + cls);
const COLORS = ['#FF2D3F', '#2ED158', '#fff'];

export default function hero() {
  const s = store.state, first = holding(store.mine, s, Date.now())[0]?.left[0];      // an assignment that keeps the rest closed comes first
  const r = first ? { topic: first, step: null, seen: !!s.lessons[first], started: true, href: wayTo(first) } : resume(readyIn(TOPICS[s.place?.topic]?.subject || 'chem'), s), t = TOPICS[r.topic], score = topicOf(s, r.topic).score;
  const unit = UNITS.find(u => u.id === t.unit), wait = pending(s.stickers);
  return h('section.hero', h('div.in',
    h('div.words', h('p.lead', r.started ? T.home.left : T.home.lead), h('h1', r.started ? t.mn : t.question), h('p.topic', r.started ? h('span.en', `(${t.en})`) : [h('strong', t.mn), ' ', h('span.en', `(${t.en})`)]),
      r.started && h('div.where', h('span', r.seen ? T.home.scoreOf(score, SCORE.done) : T.home.stepOf((r.step || 0) + 1)), h('span.track', h('i', { style: { width: (r.seen ? score / SCORE.done * 100 : (r.step || 0) * 25) + '%' } }))),
      h('div.row', link(r.started ? T.home.go : T.home.start, r.href, 'btn.big'), wait ? link(`${T.unitCheck.title}: ${wait.mn}`, '#check-' + wait.id, 'plain') : link(T.road.see(unit.mn), '#' + t.subject, 'plain'))),
    h('div.art', drop(r.started ? 'happy' : 'curious', { size: 250, talk: T.drop }), scene(t.art))),
    h('div.sea', { 'aria-hidden': 'true' }, wave('back', '#8CC1FF'), Array.from({ length: 14 }, (_, i) =>
      h('i', { style: { left: (i * 23 + 4) % 97 + '%', bottom: 8 + (i * 17) % 34 + 'px', '--d': (i * 0.7) % 5 + 's', '--s': 12 + (i * 5) % 16 + 'px', background: COLORS[i % 3] } })), wave('front', '#1E7BFF')));
}
