// Teacher page: which mistakes the class makes, most students first. The lecture opens at once, to show in class.
import { h } from '../core/h.js';
import { TOPICS, loadTopic } from '../../content/topics.js';
import { lectureWindow } from '../ui/lecture-window.js';
import { link } from '../ui/bits.js';
import { share, table } from './parts.js';
import { TT } from '../../content/text-teacher.js';

// the name of a mistake from the topic's mistakes.js; an old name that is no longer there stays as it is
export const nameOf = async m => { try { return (await loadTopic(m.topic)).mistakes[m.mistake]?.name || m.mistake; } catch { return m.mistake; } };

export default async function mistakes({ data }) {
  const M = TT.mistakes, list = data.mistakes; if (!list.length) return h('p', TT.look.noMistakes);
  const names = await Promise.all(list.map(nameOf));
  return h('section', h('p', M.line), table([M.what, M.kids, M.n, ''], list.map((m, i) => h('tr', h('th', { scope: 'row' }, names[i], h('small', TOPICS[m.topic]?.mn || m.topic)), h('td.with-share', share(m.students, data.students.length), h('span', m.students)), h('td.n', m.n),
    h('td.go', TOPICS[m.topic] && [h('button.pick-topic', { type: 'button', onclick: async () => lectureWindow(await loadTopic(m.topic)) }, M.lecture), link(M.train, `#fix-${m.topic}-${m.mistake}`, 'pick-topic')]))), '.mistake-table'));
}
