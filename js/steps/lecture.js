// Step "lecture": the first step of every lesson. It plays by itself; «skip» leads on at any time, «next» lights up at the end.
import { h, shown } from '../core/h.js';
import { lecture as player, minutes } from '../ui/lecture.js';
import { T } from '../../content/text.js';

export default function lecture(step, api, topic) {
  api.say('idle', T.lecture.line(minutes(topic)));
  const film = player(topic, { done: () => { api.say('idle', T.lecture.end); api.done(); } });
  setTimeout(() => shown(film, film.start));
  return h('div.lecture-in', film);
}
