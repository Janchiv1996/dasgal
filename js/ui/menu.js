// The menu: on top on a computer, bottom bar on a phone (css/menu.css). A new item = one line in ITEMS.
import { h, svg } from '../core/h.js';
import { gear } from './settings.js';
import { store } from '../data/store.js';
import { openMistakes, dueTopics } from '../brain/progress.js';
import { T } from '../../content/text.js';
import { TT } from '../../content/text-teacher.js';

const icon = d => svg(`<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`);
const ITEMS = [
  { id: 'home', d: 'M4 13 L14 4 L24 13 V24 H17 V17 H11 V24 H4 Z' },
  { id: 'chem', d: 'M11 4 H17 M12.5 4 V11 L5 23 A1.5 1.5 0 0 0 6.300 25 H21.700 A1.5 1.5 0 0 0 23 23 L15.5 11 V4 M9 18 H19' },
  { id: 'bio', d: 'M6 23 C4 12 11 5 24 4 C24 17 17 24 6 23 Z M4 25 C9 18 13 14 18 10' },
  { id: 'review', d: 'M23 14 A9 9 0 1 1 20 7.5 M20 3 V8 H15', count: () => dueTopics(store.state, Date.now()).length },
  { id: 'mistakes', d: 'M6 3 H20 A2 2 0 0 1 22 5 V25 H8 A2 2 0 0 1 6 23 Z M11 10 L17 16 M17 10 L11 16', count: () => openMistakes(store.state).length },
  { id: 'stickers', d: 'M14 3 L17 10.500 L25 11 L19 16.200 L21 24 L14 19.700 L7 24 L9 16.200 L3 11 L11 10.500 Z' },
];
const logo = () => h('a.logo', { href: '#home' }, h('img', { src: 'assets/logo/logo.svg', alt: T.app }));      // made by tools/logo.py

export const menu = active => h('header.menu', h('div.in', logo(),
  h('nav.items', { 'aria-label': T.app }, ITEMS.map(it => {
    const n = it.count?.() || 0;
    return h('a.item', { href: '#' + it.id, 'aria-current': it.id === active ? 'page' : null }, icon(it.d), h('span', T.menu[it.id]), n > 0 && h('b.count', n));
  })),
  store.mine?.teacher && h('a.me.for-teacher', { href: '#teacher', 'aria-current': active === 'teacher' ? 'page' : null }, h('span', TT.menu)),
  h('a.me', { href: '#login' }, h('span', store.user ? store.user.email : T.login.title)), gear()));
