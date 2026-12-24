// The periodic table that fills up: one finished chemistry topic, one element.
import { h } from '../core/h.js';
import { cell } from '../../content/elements.js';
import { elements } from '../brain/badges.js';
import { element } from './bits.js';
import { TOPICS } from '../../content/topics.js';
import { store } from '../data/store.js';

export const table = () => h('div.table', elements().map(({ id, element: e }) => {
  const { row, column } = cell(e[1]), el = element(e, store.state.stickers[id]);
  el.style.gridArea = `${row} / ${column}`; el.title = TOPICS[id].mn;
  return el;
}));
