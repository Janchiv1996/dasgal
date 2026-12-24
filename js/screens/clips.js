// All clips from content/clips.js
import { h } from '../core/h.js';
import { CLIPS } from '../../content/clips.js';
import { clip } from '../ui/clip.js';
import { T } from '../../content/text.js';

export function render() {
  return h('div.list', h('h1', T.clips.title), h('div.clips', Object.entries(CLIPS).filter(([, c]) => !c.soon).map(([id, c]) =>
    h('figure', clip(id), h('figcaption', h('strong', c.mn), ' ', h('span.en', `(${c.en})`))))));
}
