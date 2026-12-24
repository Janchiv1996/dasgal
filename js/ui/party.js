// The celebration window: topic finished with an element (80 points), 100 points, unit finished with a scientist, mistake cleared, review passed.
import { h } from '../core/h.js';
import { button, sticker, element } from './bits.js';
import { drop } from './drop.js';
import { elementOf, won, pending, after } from '../brain/badges.js';
import { play } from './sound.js';
import { store } from '../data/store.js';
import { TOPICS } from '../../content/topics.js';
import { T } from '../../content/text.js';

const COLORS = ['#2ED158', '#1E7BFF', '#FF2D3F'];
const confetti = () => h('div.confetti', { 'aria-hidden': 'true' }, Array.from({ length: 36 }, (_, i) =>
  h('i', { style: { left: (i * 61.8) % 100 + '%', background: COLORS[i % 3], 'animation-delay': (i % 9) * 0.12 + 's' } })));

// news comes from brain/progress.js. Gives back a promise that ends when the window is closed:
// with the page to go to, or with nothing when the student wants to stay
export function party(news, topic) {
  const has = n => news.includes(n), fixed = news.some(n => n.startsWith('fixed:')), unit = has('unit'), full = has('full'), big = has('done') || has('sticker') || unit || full;
  const title = unit ? T.party.unit : full ? T.party.full : big ? T.party.done : has('remembered') ? T.party.remembered : has('reopened') ? T.party.reopened : fixed ? T.party.fixed : null;
  if (!title) return Promise.resolve();
  const e = has('sticker') && elementOf(topic), people = has('sticker') || unit ? won(topic, store.state.stickers) : [], check = has('sticker') && pending(store.state.stickers), opened = check && check.topics.includes(topic);
  const way = big && !unit && after(topic, store.state), onward = way && (way.check ? T.party.toCheck : way.topic ? T.party.next(TOPICS[way.topic].mn) : T.road.open);
  return new Promise(end => {
    let to;
    const box = h('dialog.party', big && confetti(), people.map(s => sticker(s, true)),
      h('div.row', drop(has('reopened') ? 'think' : big ? 'proud' : 'cheer', { size: people.length ? 84 : 120 }), e && element(e, true)),
      h('h2', title), full && h('p', T.party.fullLine(TOPICS[topic].mn)), people.map(s => [h('p', h('strong', T.party.sticker(s.name))), h('p', s.fact)]), e && !people.length && h('p', T.party.element(e[0])), opened && h('p', h('strong', T.party.check(check.mn))),
      way ? [button(onward, () => { to = way.where; box.close(); }), button(full ? T.party.more : T.party.toFull, () => box.close(), 'second')] : button(T.party.go, () => box.close()));
    box.addEventListener('close', () => { box.remove(); end(to); });
    document.body.append(box);
    box.showModal(); play(big ? 'win' : 'right');
  });
}
