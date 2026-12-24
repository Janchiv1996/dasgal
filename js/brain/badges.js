// Which scientist badges and elements a student has. Nothing is stored: it follows from the finished topics.
import { UNITS, TOPICS } from '../../content/topics.js';
import { STICKERS } from '../../content/stickers.js';
import { ELEMENTS } from '../../content/elements.js';

const chem = UNITS.filter(u => u.subject === 'chem').flatMap(u => u.topics);
export const elementOf = topic => { const i = chem.indexOf(topic); return i < 0 || i >= ELEMENTS.length ? null : [ELEMENTS[i], i + 1]; };
export const elements = () => chem.map(id => ({ id, element: elementOf(id) })).filter(e => e.element);

// finished: state.stickers, { topic: when }
export function has(key, finished) {
  const [what, id] = key.split(':');
  return what === 'topic' ? !!finished[id] : UNITS.find(u => u.id === id).topics.every(t => finished[t]);
}
// badges won by finishing this topic just now
export const won = (topic, finished) => Object.keys(STICKERS).filter(k => has(k, finished) && !has(k, { ...finished, [topic]: 0 })).map(k => STICKERS[k]);
export const badgeName = key => { const [what, id] = key.split(':'); return what === 'topic' ? TOPICS[id].mn : UNITS.find(u => u.id === id).mn; };
export const unitBadge = unit => STICKERS['unit:' + unit];
