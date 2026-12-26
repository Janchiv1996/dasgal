// Step "long": the long film of a unit, at the start of its first lesson. The same film has a page of its own: js/screens/film.js
import { h, shown } from '../core/h.js';
import { calm } from '../core/prefs.js';
import { longFilm } from '../ui/long.js';
import { T } from '../../content/text.js';

export default function long(step, api) {
  const place = h('div.long-film'); api.say('idle', T.movie.longLine);
  longFilm(step.unit, { done: () => { api.say('idle', T.movie.longEnd); api.done(); } }).then(el => { place.append(el); if (!calm()) setTimeout(() => shown(el, el.start)); });
  return place;
}
