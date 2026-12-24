// The album: scientist badges (content/stickers.js) and the periodic table of finished chemistry topics.
import { h } from '../core/h.js';
import { STICKERS } from '../../content/stickers.js';
import { has, badgeName, elements } from '../brain/badges.js';
import { store } from '../data/store.js';
import { sticker } from '../ui/bits.js';
import { table } from '../ui/table.js';
import { T } from '../../content/text.js';

export function render() {
  const done = store.state.stickers, all = elements();
  return h('div.list', h('h1', T.stickers.title),
    h('div.title', h('h2', T.stickers.elements), h('span', T.stickers.count(all.filter(e => done[e.id]).length, all.length))), h('p', T.stickers.elementRule), table(),
    h('h2', T.stickers.people), h('p', T.stickers.rule),
    h('div.album', Object.entries(STICKERS).map(([key, s]) => {
      const got = has(key, done);
      return h('div.slot' + (got ? '.got' : ''), sticker(s, got), h('strong', got ? s.name : T.stickers.locked), h('span', got ? s.fact : badgeName(key)));
    })));
}
