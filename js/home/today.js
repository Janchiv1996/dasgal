// "Experiment of the day": the slider step of one topic, playable right on the home page. Another topic every day.
import { h, add } from '../core/h.js';
import { rich } from '../core/rich.js';
import { TOPICS, loadTopic } from '../../content/topics.js';
import explore from '../steps/explore.js';
import { drop } from '../ui/drop.js';
import { link } from '../ui/bits.js';
import { T } from '../../content/text.js';

export default async function today() {
  const ready = Object.keys(TOPICS).filter(id => TOPICS[id].ready), id = ready[Math.floor(Date.now() / 86400000) % ready.length];
  const topic = await loadTopic(id), step = topic.lesson.find(s => s.type === 'explore');
  if (!step) return null;
  const face = drop('curious', { size: 72 }), text = h('p', { 'aria-live': 'polite' }), bar = h('div.say.idle', face, text, link(T.home.open, '#lesson-' + id, 'plain'));
  const say = (kind, message) => { bar.className = 'say ' + kind; face.mood(kind === 'ok' ? 'cheer' : 'curious', kind === 'ok' ? 'happy' : null); text.replaceChildren(); add(text, rich(message)); };
  return h('section.today', h('div.in', h('p.lead', T.home.today + ': ' + topic.mn), h('h2', rich(step.ask)), explore(step, { say, done() {} }), bar));
}
