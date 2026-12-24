// Teacher page: the class code, joining, the weekly goal, closed units.
import { h } from '../core/h.js';
import { UNITS } from '../../content/topics.js';
import { button } from '../ui/bits.js';
import { teacher } from '../data/teacher.js';
import { TT } from '../../content/text-teacher.js';

const S = TT.set;
export default function set({ cls }) {
  const c = { ...cls, closed: [...cls.closed] }, said = h('p.saved', { role: 'status' });
  const toggle = (name, line, on, change) => { const b = h('button.toggle', { type: 'button', role: 'switch', 'aria-label': name, 'aria-checked': String(on), onclick: () => { on = !on; b.setAttribute('aria-checked', String(on)); change(on); said.textContent = ''; } }, h('i')); return h('div.set', h('div', h('b', name), line && h('small', line)), b); };
  const copy = button(S.copy, async () => { try { await navigator.clipboard.writeText(c.code); copy.textContent = S.copied; } catch { getSelection().selectAllChildren(code); } }, 'second'), code = h('b.class-code', c.code);
  return h('section.class-set', h('div.code-box', h('div', h('span', S.code), code, h('small', S.codeLine)), copy),
    toggle(S.open, S.openLine, c.open, on => { c.open = on; }),
    h('label.set', h('div', h('b', S.goal)), h('input', { type: 'number', min: 1, max: 100000, value: c.goal, oninput: e => { c.goal = Math.max(1, Math.min(100000, Math.round(+e.target.value) || 1)); said.textContent = ''; } })),
    h('h2', S.units), h('p', S.unitsLine), h('div.unit-switches', UNITS.map(u => toggle(u.mn, u.grade, !c.closed.includes(u.id), on => { c.closed = on ? c.closed.filter(x => x !== u.id) : [...c.closed, u.id]; }))),
    h('div.row', button(S.save, async () => { said.textContent = ''; try { if (!await teacher.setClass(c)) throw new Error('no'); Object.assign(cls, c); said.textContent = S.saved; } catch { said.textContent = TT.failed; } }), said));
}
