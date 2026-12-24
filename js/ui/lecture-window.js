// The lecture in a window over the page: back to the lecture from any step or problem, and nothing on the page is lost.
import { h, svg } from '../core/h.js';
import { lecture } from './lecture.js';
import { icon } from './film.js';
import { T } from '../../content/text.js';

// gives back a promise that ends when the window is closed
export function lectureWindow(topic) {
  return new Promise(end => {
    const film = lecture(topic), box = h('dialog.lecture-window', { 'aria-label': T.lecture.name },
      h('div.settings-top', h('h2', topic.mn, ' ', h('span.en', `(${topic.en})`)), h('button.close', { type: 'button', 'aria-label': T.close, onclick: () => box.close() }, svg('<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 3 L19 19 M19 3 L3 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'))), film);
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => { box.remove(); end(); });
    document.body.append(box); box.showModal(); film.start();
  });
}
export const lectureButton = topic => h('button.to-lecture', { type: 'button', title: T.lecture.again, 'aria-label': T.lecture.again, onclick: () => lectureWindow(topic) }, icon('play'), h('span', T.lecture.name));
