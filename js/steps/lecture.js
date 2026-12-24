// Step "lecture": the first step of every lesson. It plays by itself; the student may go on at any time.
import { h, shown } from '../core/h.js';
import { lecture as player, minutes } from '../ui/lecture.js';
import { T } from '../../content/text.js';

export default function lecture(step, api, topic) {
  api.say('idle', T.lecture.line(minutes(topic))); api.done();
  const film = player(topic, { done: () => api.say('idle', T.lecture.end) });
  setTimeout(() => shown(film, film.start));
  return h('div.lecture-in', film);
}
