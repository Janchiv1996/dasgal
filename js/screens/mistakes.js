// The mistakes notebook: every open mistake, its clip and a button to train it away.
import { h } from '../core/h.js';
import { MISTAKE } from '../core/config.js';
import { loadTopic } from '../../content/topics.js';
import { store } from '../data/store.js';
import { openMistakes } from '../brain/progress.js';
import { drop } from '../ui/drop.js';
import { scene } from '../ui/scenes.js';
import { link, beads } from '../ui/bits.js';
import { clip } from '../ui/clip.js';
import { T } from '../../content/text.js';

export async function render() {
  const list = openMistakes(store.state), cards = [];
  for (const m of list) {
    const [id, key] = m.key.split('-'), topic = await loadTopic(id), info = topic.mistakes[key];
    if (!info) continue;     // the mistake was renamed in content; old progress may still hold it
    cards.push(h('article.mistake' + (info.clip ? '.wide' : ''), h('div.show', info.clip ? clip(info.clip) : scene(topic.art)),
      h('div.words', h('h2', info.name), h('p.en', `(${info.en})`), h('p.sub', `${topic.mn}, ${T.home.times(m.n)}`), beads(m.fixed, MISTAKE.clearAfter), link(T.mistakes.fix, `#fix-${id}-${key}`))));
  }
  return h('div.list', h('header.head', drop(cards.length ? 'think' : 'cheer', { size: 84 }), h('div', h('h1', T.mistakes.title), h('p', cards.length ? T.mistakes.rule(MISTAKE.clearAfter) : T.mistakes.none))),
    h('div.mistakes', cards));
}
