// The scientist badges in a row; the ones not earned yet are shadows.
import { h } from '../core/h.js';
import { STICKERS } from '../../content/stickers.js';
import { has } from '../brain/badges.js';
import { store } from '../data/store.js';
import { sticker, link } from '../ui/bits.js';
import { T } from '../../content/text.js';

export default () => h('section.album-band', h('div.in',
  h('div.title', h('h2', T.stickers.people), h('span', T.stickers.rule)),
  h('div.people', Object.entries(STICKERS).map(([key, s]) => sticker(s, has(key, store.state.stickers)))),
  link(T.home.album, '#stickers', 'btn.second')));
