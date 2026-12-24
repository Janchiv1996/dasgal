// The home page: full-width sections one under another. Each section is its own file in js/home/
// To move or remove a section, change this list. A broken section is left out and named in the report; the others stay.
import { h } from '../core/h.js';
import { fail } from '../core/log.js';

const SECTIONS = [['hero'], ['status'], ['topics', 'chem'], ['today'], ['topics', 'bio'], ['why'], ['album'], ['footer']];

const section = async ([file, about]) => {
  try { return await (await import(`../home/${file}.js`)).default(about); }
  catch (e) { fail(`js/home/${file}.js`, e); return null; }
};

export const render = async () => h('div.home', await Promise.all(SECTIONS.map(section)));
