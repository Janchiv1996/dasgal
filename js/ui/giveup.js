// The "give up" window: the drop cries, the sad tune plays, and there is always a way on.
//   giveUp([[text, what to do], ...])      the first one is the green button. Closing the window changes nothing
import { h } from '../core/h.js';
import { button } from './bits.js';
import { drop } from './drop.js';
import { play, hush } from './sound.js';
import { T } from '../../content/text.js';

export function giveUp(ways, line = T.giveUp.line) {
  const box = h('dialog.give-up', drop('cry', { size: 210 }), h('h2', T.giveUp.title), h('p', line),
    h('div.ways', ways.map(([text, act], i) => button(text, () => { box.close(); act(); }, i ? 'second' : ''))));
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => { hush(); box.remove(); });
  document.body.append(box); box.showModal(); play('sad');
}
