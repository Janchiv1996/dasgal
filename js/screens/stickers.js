// The sticker album: one scientist for every finished topic (content/stickers.js)
import { h } from '../core/h.js';
import { SCORE } from '../core/config.js';
import { STICKERS } from '../../content/stickers.js';
import { TOPICS } from '../../content/topics.js';
import { store } from '../data/store.js';
import { sticker } from '../ui/bits.js';
import { T } from '../../content/text.js';

export function render() {
  return h('div.list', h('h1', T.stickers.title), h('p', T.stickers.rule(SCORE.done)), h('div.album', Object.entries(STICKERS).map(([topic, s]) => {
    const got = store.state.stickers[topic];
    return h('div.slot' + (got ? '.got' : ''), sticker(s, got), h('strong', got ? s.name : T.stickers.locked), h('span', got ? s.fact : TOPICS[topic].mn));
  })));
}
