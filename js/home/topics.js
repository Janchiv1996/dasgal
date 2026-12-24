// The topics of one subject as big tiles with the score. topics('chem') or topics('bio')
import { h } from '../core/h.js';
import { SCORE } from '../core/config.js';
import { UNITS, TOPICS } from '../../content/topics.js';
import { store } from '../data/store.js';
import { topicOf } from '../brain/progress.js';
import { scene } from '../ui/scenes.js';
import { T } from '../../content/text.js';

function tile(id, i) {
  const t = TOPICS[id], s = topicOf(store.state, id), full = s.score >= SCORE.done;
  const inside = [h('div.pic.c' + (i % 3), scene(t.art)), h('div.about', h('strong', t.mn), h('span.en', `(${t.en})`),
    t.ready ? h('div.line', h('span.track', h('i' + (full ? '.full' : ''), { style: { width: s.score + '%' } })), h('b', s.score)) : h('span', T.home.soon), s.done && h('em', T.home.finished))];
  return t.ready ? h('a.tile', { href: (store.state.lessons[id] ? '#practice-' : '#lesson-') + id }, inside) : h('div.tile.soon', inside);
}

export default subject => h('section.topics.' + subject, h('div.in', UNITS.filter(u => u.subject === subject).map(u => [
  h('div.title', h('h2', T.subject[subject] + ': ' + u.mn, ' ', h('span.en', `(${u.en})`)), h('span', T.home.done(SCORE.done))),
  h('div.tiles', u.topics.map(tile))])));
