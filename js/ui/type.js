// The place where a student types a number (or several, like 2, 8, 1). Which one: p.entry from js/brain/judge.js
//   const box = typed(p, onChange, onEnter)   box.read() gives the number, or null while it is not complete
import { h } from '../core/h.js';
import { rich } from '../core/rich.js';
import { fmt } from '../core/num.js';
import { note } from './sound.js';
import { T } from '../../content/text.js';

const clean = t => t.replace(/[−–]/g, '-').replace(',', '.').replace(/\s/g, '');
export function typed(p, changed, enter) {
  const e = p.entry;
  let minus = false;
  const field = (label, cls = '') => h('input.num' + cls, { type: 'text', inputmode: 'decimal', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', maxlength: 14, 'aria-label': label,
    oninput: ev => { ev.target.value = ev.target.value.replace(/[^\d.,−–+-]/g, ''); note(ev.target.value.length % 8); changed(); }, onkeydown: ev => { if (ev.key === 'Enter') { ev.preventDefault(); ev.stopPropagation(); const next = fields[fields.indexOf(ev.target) + 1]; if (next && !next.value) next.focus(); else enter(); } } });
  let fields, el;

  if (e.type === 'list') {
    fields = Array.from({ length: e.n }, (_, i) => field(T.type.nth(i + 1), '.short'));
    const eq = p.ask.match(/:\s*([^:]*→.*)$/), parts = eq && eq[1].split(/\s\+\s|\s→\s/);
    if (parts?.length === e.n) {                              // an equation: a box in front of every formula
      const left = eq[1].split(' → ')[0].split(' + ').length;
      el = h('div.typed.equation', parts.map((t, i) => [i > 0 && h('span.op', i === left ? '→' : '+'), h('label.part', fields[i], h('b', rich(t)))]));
    } else el = h('div.typed', fields.map((f, i) => [i > 0 && h('span.op', ','), f]));
  } else {
    const main = field(T.type.answer), sign = e.signed && h('button.sign', { type: 'button', 'aria-label': T.type.sign, onclick: () => { minus = !minus; sign.textContent = minus ? '−' : '+'; changed(); main.focus(); } }, '+');
    const exp = e.exp && field(T.type.power, '.exp');
    fields = [main, exp].filter(Boolean);
    el = h('div.typed', sign, main, exp && h('span.ten', '· 10', h('sup', exp)), e.unit && h('span.unit', rich(e.unit)));
  }
  el.first = fields[0];
  el.lock = state => { fields.forEach(f => { f.disabled = true; }); el.querySelector('.sign')?.setAttribute('disabled', ''); el.classList.add(state); };
  el.read = () => {
    const raw = fields.map(f => clean(f.value));
    if (e.type === 'list') return raw.every(t => /^\d+$/.test(t)) ? raw.map(Number) : null;
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(raw[0]) || (raw[1] && !/^[+-]?\d+$/.test(raw[1]))) return null;
    const v = Number(raw[0]) * (minus ? -1 : 1) * 10 ** Number(raw[1] || 0);
    const text = raw[0].replace(/^[+-]/, '');
    return { value: v, text, show: e.exp ? fmt(v) : (v < 0 ? '−' : /^\+/.test(p.answer) ? '+' : '') + text };
  };
  return el;
}
