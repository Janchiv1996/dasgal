// Clips and molecules: the films of one unit at a time (content/clips.js), and a stage for every molecule (content/molecules.js)
import { h } from '../core/h.js';
import { CLIPS } from '../../content/clips.js';
import { TOPIC_CLIP } from '../../content/film.js';
import { MOLECULES } from '../../content/molecules.js';
import { TOPICS, UNITS } from '../../content/topics.js';
import { store } from '../data/store.js';
import { clip } from '../ui/clip.js';
import { molecule } from '../ui/molecule.js';
import { link } from '../ui/bits.js';
import { T } from '../../content/text.js';

const topicOf = id => (TOPICS[id] ? id : CLIPS[id].topic || Object.keys(TOPIC_CLIP).find(t => TOPIC_CLIP[t] === id && TOPICS[t]));

export function render() {
  const films = h('div.clips'), ready = Object.keys(CLIPS).filter(id => !CLIPS[id].soon), inUnit = u => u.topics.flatMap(t => ready.filter(id => topicOf(id) === t)), units = UNITS.filter(u => inUnit(u).length);
  const tabs = units.map(u => h('button.pick-topic', { type: 'button', onclick: () => show(u) }, u.mn));
  function show(u) {
    tabs.forEach((b, i) => b.setAttribute('aria-pressed', String(units[i] === u)));
    films.replaceChildren(...inUnit(u).map(id => h('figure', clip(id), h('figcaption', h('strong', CLIPS[id].mn), ' ', h('span.en', `(${CLIPS[id].en})`), link(TOPICS[topicOf(id)].mn, '#lesson-' + topicOf(id), 'plain')))));
  }
  show(units.find(u => u.topics.includes(store.state.place?.topic)) || units[0]);

  const place = h('div.models'), names = Object.entries(MOLECULES).map(([id, m]) => h('button.pick-topic', { type: 'button', onclick: e => open(id, e.currentTarget) }, m.mn, ' ', h('span.en', m.f)));
  function open(id, b) { names.forEach(n => n.setAttribute('aria-pressed', String(n === b))); place.replaceChildren(molecule(id)); }
  open('caffeine', names[Object.keys(MOLECULES).indexOf('caffeine')]);
  return h('div.list', h('h1', T.clips.title), h('div.unit-tabs', tabs), films,
    h('section.stage3d', h('h2', T.mol.title), h('p', T.mol.line), h('div.stage3d-in', place, h('div.names', names))));
}
