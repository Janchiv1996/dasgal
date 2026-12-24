// The scientist stickers in a row; the ones not earned yet are shadows.
import { h } from '../core/h.js';
import { SCORE } from '../core/config.js';
import { STICKERS } from '../../content/stickers.js';
import { store } from '../data/store.js';
import { sticker, link } from '../ui/bits.js';
import { T } from '../../content/text.js';

export default () => h('section.album-band', h('div.in',
  h('div.title', h('h2', T.stickers.title), h('span', T.stickers.rule(SCORE.done))),
  h('div.people', Object.entries(STICKERS).map(([id, s]) => sticker(s, store.state.stickers[id]))),
  link(T.home.album, '#stickers', 'btn.second')));
