// "Report a problem": the student writes what is wrong, everything else goes with it by itself (js/data/errors.js).
import { h, add } from '../core/h.js';
import { tell } from '../data/errors.js';
import { button } from './bits.js';
import { T } from '../../content/text.js';

export function askReport() {
  const text = h('textarea', { id: 'report-text', rows: 4, maxlength: 600, 'aria-label': T.reportHint }), line = h('p', { 'aria-live': 'polite' }, T.reportHint);
  const send = button(T.reportSend, () => {
    const note = text.value.trim(); if (!note) { line.textContent = T.reportEmpty; return text.focus(); }
    tell(note); text.remove(); send.remove(); line.textContent = T.reportSent;
  });
  const box = h('dialog.report', h('h2', T.reportTitle), line, text, h('div.row', send, button(T.close, () => box.close(), 'second')));
  box.addEventListener('close', () => box.remove());
  document.body.append(box);
  box.showModal();
}

// shown in place of a screen that crashed; the rest of the app keeps working. The error is already on its way
export const broken = () => h('div.broken', h('p', T.broken), add(h('div.row'), [button(T.reload, () => location.reload()), h('a.plain', { href: '#home' }, T.back)]));
