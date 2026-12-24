// Shows that wrong answers are explained: the student's most frequent mistake, or an example.
import { h } from '../core/h.js';
import { rich } from '../core/rich.js';
import { loadTopic } from '../../content/topics.js';
import { store } from '../data/store.js';
import { openMistakes } from '../brain/progress.js';
import { drop } from '../ui/drop.js';
import { scene } from '../ui/scenes.js';
import { link } from '../ui/bits.js';
import { clip } from '../ui/clip.js';
import { T } from '../../content/text.js';

const EXAMPLE = ['conc', 'cm3'];

export default async function why() {
  const worst = openMistakes(store.state)[0], [id, key] = worst ? worst.key.split('-') : EXAMPLE;
  const topic = await loadTopic(id), m = topic.mistakes[key];
  if (!m) return null;                       // an old mistake that content no longer has
  return h('section.why-band', h('div.in',
    h('div.words', h('h2', worst ? T.home.mistakes : T.home.why), !worst && h('p', T.home.whyLine),
      h('div.quote', drop('sad', { size: 84 }), h('div', h('strong', m.name), ' ', h('span.en', `(${m.en})`), h('p', rich(m.why)))),
      worst ? link(T.mistakes.fix, `#fix-${id}-${key}`) : link(T.clips.title, '#clips', 'btn.second')),
    h('div.show', m.clip ? clip(m.clip) : scene(topic.art))));
}
