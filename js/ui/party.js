// The celebration window: topic finished with a sticker, mistake cleared, review passed.
import { h } from '../core/h.js';
import { button, sticker } from './bits.js';
import { drop } from './drop.js';
import { STICKERS } from '../../content/stickers.js';
import { T } from '../../content/text.js';

const COLORS = ['#2ED158', '#1E7BFF', '#FF2D3F'];
const confetti = () => h('div.confetti', { 'aria-hidden': 'true' }, Array.from({ length: 36 }, (_, i) =>
  h('i', { style: { left: (i * 61.8) % 100 + '%', background: COLORS[i % 3], 'animation-delay': (i % 9) * 0.12 + 's' } })));

// news comes from brain/progress.js. Gives back a promise that ends when the student presses the button.
export function party(news, topic) {
  const has = n => news.includes(n), fixed = news.some(n => n.startsWith('fixed:'));
  const big = has('done') || has('sticker');
  const title = big ? T.party.done : has('remembered') ? T.party.remembered : has('reopened') ? T.party.reopened : fixed ? T.party.fixed : null;
  if (!title) return Promise.resolve();
  const s = has('sticker') && STICKERS[topic];
  return new Promise(end => {
    const box = h('dialog.party', big && confetti(),
      s ? sticker(s, true) : null, drop(has('reopened') ? 'think' : big ? 'proud' : 'cheer', { size: s ? 84 : 120 }),
      h('h2', title), s && h('p', h('strong', T.party.sticker(s.name))), s && h('p', s.fact),
      button(T.party.go, () => box.close()));
    box.addEventListener('close', () => { box.remove(); end(); });
    document.body.append(box);
    box.showModal();
  });
}
