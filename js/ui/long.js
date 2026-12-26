// The long film of a unit: a script from content/voice/, played with subtitles. Which unit has one: LONG in content/movies/index.js
import { movie, scriptLines } from './movie.js';
import { LONG } from '../../content/movies/index.js';

export async function longFilm(unit, o = {}) {
  const x = LONG[unit]; if (!x) throw new Error(`no long film for "${unit}" in content/movies/index.js`);
  return movie(scriptLines((await x.film()).default.scenes), { ...o, name: x.mn });
}
