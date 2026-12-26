// The explanation part of a lesson: one page for every formula or idea a student needs in the problems.
// A page: what it says, the formula, what every letter means, and an example solved step by step (a real problem of the topic with its own solution).
// Words: content/<topic>/learn.js, letters: content/symbols.js, looks: css/learn.css
//   learn(topic, { seen, done })    all pages. el.forward() shows the next piece and gives false after the last one
//   formulaButton(topic, p)         in practice: the page of this kind of problem in a window, before or after the answer. Its example is never the same question
//   letters(idea)                   only the meaning of the letters, also shown under a solution
import { h, svg } from '../core/h.js';
import { rich } from '../core/rich.js';
import { calm } from '../core/prefs.js';
import { build } from '../brain/problem.js';
import { SYMBOLS } from '../../content/symbols.js';
import { scene } from './scenes.js';
import { button, solution } from './bits.js';
import { play as sound } from './sound.js';
import { T } from '../../content/text.js';

const L = T.learn;
export const ideaFor = (topic, kind) => topic.learn.find(x => x.kinds.includes(kind));
export const meaning = key => (Array.isArray(key) ? key : [key, ...(SYMBOLS[key] || [])]);

export function letters(idea) {
  if (!idea?.keys?.length) return null;
  return h('dl.letters', idea.keys.map(meaning).map(([sign, mn, en, unit]) => h('div', h('dt', rich(sign)), h('dd', mn, ' ', en && h('span.en', `(${en})`), unit && [', ', h('b', unit)]))));
}

function sample(topic, idea, not) {
  if (idea.ex === false || !(idea.ex || idea.kinds[0])) return null;
  const [kind, seed] = idea.ex || [idea.kinds[0], 3];
  for (let i = 0; i < 40; i++) { const p = build(topic, kind, seed + i); if (p.ask !== not) return p; }
  return null;
}

// one page. left(): how many pieces are still hidden
function page(topic, idea, all, not) {
  const p = sample(topic, idea, not), picture = idea.show && h('div.learn-pic', scene(idea.show));
  const steps = p && solution(p.steps), example = p && h('section.example', h('h3', L.example), h('p.example-ask', rich(p.ask)), p.given && h('p.given', rich(p.given)), steps);
  const hidden = p && !all ? [example, ...steps.children] : []; hidden.forEach(x => { x.hidden = true; });
  const el = h('article.idea', h('h2', idea.mn, ' ', h('span.en', `(${idea.en})`)),
    h('div.idea-top' + (picture ? '' : '.wide'), h('div.idea-words', idea.big && [idea.big].flat().map(x => h('p.formula', rich(x))), letters(idea), h('div.idea-say', idea.say.map(x => h('p', rich(x))))), picture), example);
  el.more = () => {
    const next = hidden.shift(); if (!next) return false;
    next.hidden = false; next.classList.add('in-view'); if (next === example && hidden.length) hidden.shift().hidden = false;      // the question comes with its first step
    sound('step'); setTimeout(() => next.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'nearest' }), 40); return true;
  };
  el.left = () => hidden.length;
  return el;
}

export function learn(topic, { seen = false, done = () => {}, start = 0, not = null } = {}) {
  const ideas = topic.learn, place = h('div'), dots = h('nav.idea-row', { 'aria-label': L.name }, ideas.map((x, i) => h('button', { type: 'button', title: x.mn, 'aria-label': `${i + 1}. ${x.mn}`, onclick: () => open(i) }, h('b', i + 1), h('span', x.mn))));
  const met = new Set(); let at = start, now = null;
  const el = h('section.learn', { 'aria-label': L.name }, ideas.length > 1 && dots, place);
  const check = () => { if (!now.left()) met.add(at); [...dots.children].forEach((b, i) => { b.className = i === at ? 'now' : met.has(i) ? 'on' : ''; if (i === at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); if (met.size === ideas.length || (at === ideas.length - 1 && !now.left())) done(); };
  function open(i) { at = i; now = page(topic, ideas[i], seen || met.has(i), not); place.replaceChildren(now); check(); }
  el.forward = () => {
    if (now.more()) { check(); return true; }
    if (at === ideas.length - 1) return false;
    open(at + 1); el.scrollIntoView({ behavior: 'auto', block: 'nearest' }); scrollTo(0, 0); return true;
  };
  open(start);
  return el;
}

export function formulaButton(topic, p) {
  const i = topic.learn.findIndex(x => x.kinds.includes(p.kind)); if (i < 0) return null;
  return button([svg('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5 C8 3 11 4 12 6 C13 4 16 3 20 5 V19 C16 17.500 13 18 12 20 C11 18 8 17.500 4 19Z M12 6 V20" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/></svg>'), L.button], () => {
    const box = h('dialog.learn-window', { 'aria-label': L.name }, h('div.settings-top', h('h2', topic.mn, ' ', h('span.en', `(${topic.en})`)), h('button.close', { type: 'button', 'aria-label': T.close, onclick: () => box.close() }, svg('<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 3 L19 19 M19 3 L3 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'))), learn(topic, { seen: true, start: i, not: p.ask }));
    box.addEventListener('click', e => { if (e.target === box) box.close(); }); box.addEventListener('close', () => box.remove());
    document.body.append(box); box.showModal();
  }, 'second.formula-button', 'open');
}
