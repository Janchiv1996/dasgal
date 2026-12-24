// "Report a problem": shows a short text to copy. The text names the files to open for the fix.
import { h, add } from '../core/h.js';
import { report } from '../core/log.js';
import { button } from './bits.js';
import { T } from '../../content/text.js';

export function askReport(note = '') {
  const text = h('textarea', { id: 'report-text', readonly: true, rows: 9, 'aria-label': T.reportTitle }, report(note));
  const copy = button(T.copy, async () => {
    try { await navigator.clipboard.writeText(text.value); copy.textContent = T.copied; } catch { text.focus(); text.select(); }
  });
  const box = h('dialog.report', h('h2', T.reportTitle), h('p', T.reportHint), text, h('div.row', copy, button(T.close, () => box.close(), 'second')));
  box.addEventListener('close', () => box.remove());
  document.body.append(box);
  box.showModal();
}

// shown in place of a screen that crashed; the rest of the app keeps working
export const broken = () => h('div.broken', h('p', T.broken), add(h('div.row'), [button(T.report, () => askReport()), h('a.plain', { href: '#home' }, T.back)]));
