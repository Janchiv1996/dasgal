// The sliders of a lesson: a number line under each one, the value in large figures, a minus and a plus button for single steps.
//   sliders(list, x, changed, released)      list: { key, mn, en, min, max, step, names?, show? }, x: the values, changed in place
//   names: words in place of numbers (metals, substances). show: how a value is written, when the lesson counts in other units
// Sliders that count the same way get one common scale, so that 3 stands under 3 and equal lengths mean equal amounts.
import { h } from '../core/h.js';
import { note } from './sound.js';
import { T } from '../../content/text.js';

const THUMB = 38;                                        // px, the same as in css/slider.css
const tidy = v => +v.toFixed(6), text = (s, v) => (s.names ? s.names[Math.round((v - s.min) / s.step)] : s.show ? s.show(v) : String(tidy(v)).replace('-', '−'));
const place = f => `calc(${THUMB / 2}px + ${f} * (100% - ${THUMB}px))`;

// one scale for all when they step alike and are small counts, else each its own
export function scales(list) {
  const lo = Math.min(...list.map(s => s.min)), hi = Math.max(...list.map(s => s.max)), same = list.every(s => s.step === list[0].step && !s.names && !s.show) && (hi - lo) / list[0].step <= 14;
  return list.map(s => (same ? [lo, hi] : [s.min, s.max]));
}
// which numbers are written: all when there is room, else every 2nd, 5th, 10th ... on round values
export function written(s, [lo, hi]) {
  const all = Array.from({ length: Math.round((hi - lo) / s.step) + 1 }, (_, i) => tidy(lo + i * s.step)); if (s.names) return all;
  const room = list => list.reduce((w, v) => w + text(s, v).length * 8.5 + 9, 0) <= 262;
  for (const k of [1, 2, 5, 10, 20, 25, 50, 100, 200, 500]) { const gap = tidy(k * s.step), list = all.filter(v => Math.abs(v / gap - Math.round(v / gap)) < 1e-6); if (list.length > 1 && room(list)) return list; }
  return [lo, hi];
}

export function sliders(list, x, changed, released) {
  const spans = scales(list);
  return list.map((s, n) => {
    const [lo, hi] = spans[n], at = v => (v - lo) / (hi - lo), value = h('output.value', text(s, x[s.key])), own = v => v >= s.min - 1e-9 && v <= s.max + 1e-9;
    const input = h('input', { type: 'range', min: s.min, max: s.max, step: s.step, 'aria-label': `${s.mn} (${s.en})`, style: { left: `calc(${at(s.min)} * (100% - ${THUMB}px))`, width: `calc(${THUMB}px + ${at(s.max) - at(s.min)} * (100% - ${THUMB}px))` },
      oninput: e => { x[s.key] = +e.target.value; note((x[s.key] - s.min) / (s.max - s.min) * 7); fresh(); changed(); }, onchange: released });
    const marks = written(s, spans[n]), few = (hi - lo) / s.step <= 24, dots = few ? Array.from({ length: Math.round((hi - lo) / s.step) + 1 }, (_, i) => tidy(lo + i * s.step)) : marks;
    const step = by => () => { const v = tidy(Math.min(s.max, Math.max(s.min, x[s.key] + by * s.step))); if (v === x[s.key]) return; input.value = v; input.dispatchEvent(new Event('input')); input.dispatchEvent(new Event('change')); };
    const less = h('button.nudge-by', { type: 'button', 'aria-label': T.slider.less(s.mn), onclick: step(-1) }, '−'), more = h('button.nudge-by', { type: 'button', 'aria-label': T.slider.more(s.mn), onclick: step(1) }, '+');
    const numbers = marks.map(v => h('span' + (own(v) ? '' : '.out'), { 'data-v': v, style: { left: place(at(v)) } }, text(s, v)));
    function fresh() {
      const v = x[s.key]; value.textContent = text(s, v); input.setAttribute('aria-valuetext', text(s, v)); less.disabled = v <= s.min; more.disabled = v >= s.max;
      input.style.setProperty('--full', `calc(${THUMB / 2}px + ${(v - s.min) / (s.max - s.min)} * (100% - ${THUMB}px))`);
      numbers.forEach(el => el.classList.toggle('on', +el.dataset.v === tidy(v)));
    }
    input.value = x[s.key]; fresh();                      // after min and max, or the browser clips it
    return h('div.slider.s' + n % 3 + (s.names ? '.named' : ''), { 'data-own': true }, h('div.slider-top', h('span', s.mn, ' ', h('span.en', `(${s.en})`)), value),
      h('div.slider-row', less, h('div.rail', h('div.dots', { 'aria-hidden': 'true' }, dots.map(v => h('i' + (own(v) ? '' : '.out'), { style: { left: place(at(v)) } }))), input, h('div.numbers', { 'aria-hidden': 'true' }, numbers)), more));
  });
}
