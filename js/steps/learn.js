// Step "learn": the formulas and ideas of the topic, each with an example. The green button shows the next piece, then the next page.
import { learn as pages } from '../ui/learn.js';
import { T } from '../../content/text.js';

export default function learn(step, api, topic) {
  api.say('idle', T.learn.line(topic.learn.length));
  const el = pages(topic, { seen: api.seen, done: () => setTimeout(() => { api.say('idle', T.learn.end); api.done(); }) });
  api.inside(el.forward);
  return el;
}
