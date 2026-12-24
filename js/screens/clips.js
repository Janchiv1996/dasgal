// Clips and molecules: every film from content/clips.js, and a stage for every molecule from content/molecules.js
import { h } from '../core/h.js';
import { CLIPS } from '../../content/clips.js';
import { MOLECULES } from '../../content/molecules.js';
import { clip } from '../ui/clip.js';
import { molecule } from '../ui/molecule.js';
import { T } from '../../content/text.js';

export function render() {
  const place = h('div.models'), names = Object.entries(MOLECULES).map(([id, m]) => h('button.pick-topic', { type: 'button', onclick: e => open(id, e.currentTarget) }, m.mn, ' ', h('span.en', m.f)));
  function open(id, b) { names.forEach(n => n.setAttribute('aria-pressed', String(n === b))); place.replaceChildren(molecule(id)); }
  open('caffeine', names[Object.keys(MOLECULES).indexOf('caffeine')]);
  return h('div.list', h('h1', T.clips.title), h('div.clips', Object.entries(CLIPS).filter(([, c]) => !c.soon).map(([id, c]) =>
    h('figure', clip(id), h('figcaption', h('strong', c.mn), ' ', h('span.en', `(${c.en})`))))),
    h('section.stage3d', h('h2', T.mol.title), h('p', T.mol.line), h('div.stage3d-in', place, h('div.names', names))));
}
