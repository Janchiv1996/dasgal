// Pieces the parts of the teacher page share: number tiles, the day chart, tables.
import { h } from '../core/h.js';
import { dateText } from '../ui/when.js';
import { TT } from '../../content/text-teacher.js';

export const tile = (name, value, small) => h('div.tile', h('span', name), h('b', value), small && h('small', small));
export const quiet = (text, onclick) => h('button.quiet', { type: 'button', onclick }, text);
// a bar in a table row: how many of all
export const share = (n, all) => h('span.share', h('i', { style: { width: (all ? n / all * 100 : 0) + '%' } }));

const nice = max => { for (const n of [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000]) if (max <= n) return n; return Math.ceil(max / 10000) * 10000; };
// columns, one for each day. Pointing at a column, or Tab, shows its numbers
export function dayChart(days) {
  const top = nice(Math.max(...days.map(d => d.solved), 1)), every = days.length > 40 ? 10 : days.length > 14 ? 5 : 1, tip = h('div.tip', { hidden: true }), short = d => `${+d.slice(5, 7)}/${+d.slice(8, 10)}`;
  const show = (col, d, i) => { tip.replaceChildren(h('b', dateText(d.day)), ...TT.look.tip(d).map(t => h('span', t))); tip.hidden = false; tip.style.left = `clamp(70px, ${(i + 0.5) / days.length * 100}%, 100% - 70px)`; };
  const cols = h('div.cols', days.map((d, i) => h('div.col', { tabindex: 0, role: 'img', 'aria-label': `${dateText(d.day)}: ${TT.look.tip(d).join(', ')}`, onpointerenter: e => show(e.target, d, i), onfocus: e => show(e.target, d, i), onpointerleave: () => { tip.hidden = true; }, onblur: () => { tip.hidden = true; } },
    h('i', { style: { height: d.solved / top * 100 + '%' } }), (days.length - 1 - i) % every === 0 && h('span', days.length <= 7 && [TT.week[new Date(d.day + 'T00:00:00Z').getUTCDay()], ' '], h('em', short(d.day))))));
  return h('div.day-chart' + (days.length > 14 ? '.thin' : days.length <= 7 ? '.week' : ''), h('div.lines', { 'aria-hidden': 'true' }, [1, 0.5, 0].map(k => h('span', { style: { bottom: k * 100 + '%' } }, String(top * k)))), cols, tip);
}
// head: [[text, sort value of a row or null]], rows: [[cells]]
export const table = (head, rows, cls = '') => h('div.scroll', h('table' + cls, h('thead', h('tr', head.map(t => h('th', { scope: 'col' }, t)))), h('tbody', rows)));
