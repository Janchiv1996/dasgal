// The menu: on top on a computer, bottom bar on a phone (css/menu.css). A new item = one line in ITEMS.
import { h, svg } from '../core/h.js';
import { store } from '../data/store.js';
import { openMistakes, dueTopics } from '../brain/progress.js';
import { T } from '../../content/text.js';

const icon = d => svg(`<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`);
const ITEMS = [
  { id: 'home', d: 'M4 13 L14 4 L24 13 V24 H17 V17 H11 V24 H4 Z' },
  { id: 'review', d: 'M23 14 A9 9 0 1 1 20 7.5 M20 3 V8 H15', count: () => dueTopics(store.state, Date.now()).length },
  { id: 'mistakes', d: 'M6 3 H20 A2 2 0 0 1 22 5 V25 H8 A2 2 0 0 1 6 23 Z M11 10 L17 16 M17 10 L11 16', count: () => openMistakes(store.state).length },
  { id: 'clips', d: 'M4 5 H24 V23 H4 Z M12 10 L18 14 L12 18 Z' },
  { id: 'stickers', d: 'M14 3 L17 10.500 L25 11 L19 16.200 L21 24 L14 19.700 L7 24 L9 16.200 L3 11 L11 10.500 Z' },
];
const logo = () => h('a.logo', { href: '#home' }, svg('<svg viewBox="0 0 38 30" aria-hidden="true"><circle cx="10" cy="19" r="9" fill="#1E7BFF"/><circle cx="28" cy="20" r="9" fill="#2ED158"/><circle cx="19" cy="8" r="7" fill="#FF2D3F"/></svg>'), T.app);

export const menu = active => h('header.menu', h('div.in', logo(),
  h('nav.items', { 'aria-label': T.app }, ITEMS.map(it => {
    const n = it.count?.() || 0;
    return h('a.item', { href: '#' + it.id, 'aria-current': it.id === active ? 'page' : null }, icon(it.d), h('span', T.menu[it.id]), n > 0 && h('b.count', n));
  })),
  h('a.me', { href: '#login' }, store.user ? store.user.email : T.login.title)));
