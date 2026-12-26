// Biology: which 3D clip opens a page, the order of the lessons, films of its own, long films of the units. What the parts mean: content/movies/index.js
export const FILMS = {};      // osmosis: () => import(a new file beside this one, like mole.js) with: export const osmosis = [film of page 1, film of page 2, ...]
export const LONG = {};       // organs: { mn: '...', en: '...', film: () => import(a script like content/voice/warm.js) }
export const CLIP_OF = { enzyme: { 1: 'enzyme' }, osmosis: { 1: 'osmosis' }, respiration: { 1: 'respiration' }, nephron: { 2: 'nephron' } };
export const ORDER = {
  enzyme: 'p 1 2 e 3 k s', osmosis: 'p 1 2 k 3 4 e s', respiration: 'p 1 e 2 3 k s', nephron: 'p 1 2 3 e 4 k s',
};
