// Page #film-<unit>: the long film of a unit, opened from the roadmap.
import { h, shown } from '../core/h.js';
import { calm } from '../core/prefs.js';
import { UNITS } from '../../content/topics.js';
import { LONG } from '../../content/movies/index.js';
import { longFilm } from '../ui/long.js';
import { closeX, link } from '../ui/bits.js';
import { gear } from '../ui/settings.js';
import { T } from '../../content/text.js';

export async function render({ args: [id] }) {
  const u = UNITS.find(x => x.id === id), film = await longFilm(id), next = link(T.movie.toLesson, '#lesson-' + u.topics[0]);
  if (!calm()) setTimeout(() => shown(film, film.start));
  return h('div.focus.film-page', h('header.top', closeX(), h('h1', LONG[id].mn, ' ', h('span.en', `(${LONG[id].en})`)), gear()), film, h('p.film-next', next));
}
