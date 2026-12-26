// The explanation of one idea: a short film, then what it says to read: the formula, what every letter means, an example solved step by step.
// Words: content/<topic>/learn.js, letters: content/symbols.js, films: content/movies/, looks: css/learn.css
//   page(topic, i, { example, not })   page i of the topic. el.film is its film (js/ui/movie.js)
//   formulaButton(topic, p)            in practice: all pages of the topic in a window. Its example is never the question on the screen
//   letters(idea)                      only the meaning of the letters, also shown under a solution
import { h, svg } from '../core/h.js';
import { rich, plain } from '../core/rich.js';
import { build } from '../brain/problem.js';
import { SYMBOLS } from '../../content/symbols.js';
import { scene } from './scenes.js';
import { button, solution } from './bits.js';
import { movie, filmOf } from './movie.js';
import { T } from '../../content/text.js';

const L = T.learn;
export const ideaFor = (topic, kind) => topic.learn.find(x => x.kinds.includes(kind));
export const meaning = key => (Array.isArray(key) ? key : [key, ...(SYMBOLS[key] || [])]);

export function letters(idea) {
  if (!idea?.keys?.length) return null;
  return h('dl.letters', idea.keys.map(meaning).map(([sign, mn, en, unit]) => h('div', h('dt', rich(sign)), h('dd', mn, ' ', en && h('span.en', `(${en})`), unit && [', ', h('b', unit)]))));
}

// the example of a page: a real problem of the topic
export function sample(topic, idea, not) {
  if (idea.ex === false || !(idea.ex || idea.kinds[0])) return null;
  const [kind, seed] = idea.ex || [idea.kinds[0], 3];
  for (let i = 0; i < 40; i++) { const p = build(topic, kind, seed + i); if (p.ask !== not) return p; }
  return null;
}

// a question with an answer in words: the steps do not always say the answer itself
export const inWords = p => { const flat = s => plain(s).replace(/\s+/g, ' ').toLowerCase(), a = `${p.answer} ${p.unit}`.trim(); return p.steps.some(s => flat(s.text).includes(flat(p.answer))) ? null : a; };

export function page(topic, i, { example, not } = {}) {
  const idea = topic.learn[i], p = example === undefined ? sample(topic, idea, not) : example, picture = idea.show && idea.film && h('div.learn-pic', scene(idea.show)),      // a film made from the page already shows this drawing
     film = movie(filmOf(topic, i, p, p && inWords(p)), { name: idea.mn });
  return Object.assign(h('article.idea', h('h2', idea.mn, ' ', h('span.en', `(${idea.en})`)), film,
    h('div.idea-top' + (picture ? '' : '.wide'), h('div.idea-words', idea.big && [idea.big].flat().map(x => h('p.formula', rich(x))), letters(idea), h('div.idea-say', idea.say.map(x => h('p', rich(x))))), picture),
    p && h('section.example', h('h3', L.example), h('p.example-ask', rich(p.ask)), p.given && h('p.given', rich(p.given)), inWords(p) && h('p.example-answer', L.answer, h('strong', rich(inWords(p)))), solution(p.steps))), { film });
}

// all pages of a topic with a row of names on top
export function learn(topic, { start = 0, not = null } = {}) {
  const ideas = topic.learn, place = h('div'), dots = h('nav.idea-row', { 'aria-label': L.name }, ideas.map((x, i) => h('button', { type: 'button', title: x.mn, 'aria-label': `${i + 1}. ${x.mn}`, onclick: () => open(i) }, h('b', i + 1), h('span', x.mn))));
  const open = at => { place.firstChild?.film.stop(); place.replaceChildren(page(topic, at, { not })); [...dots.children].forEach((b, i) => { b.className = i === at ? 'now' : ''; if (i === at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); };
  open(start);
  return h('section.learn', { 'aria-label': L.name }, ideas.length > 1 && dots, place);
}

export function formulaButton(topic, p) {
  const i = topic.learn.findIndex(x => x.kinds.includes(p.kind)); if (i < 0) return null;
  return button([svg('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5 C8 3 11 4 12 6 C13 4 16 3 20 5 V19 C16 17.500 13 18 12 20 C11 18 8 17.500 4 19Z M12 6 V20" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/></svg>'), L.button], () => {
    const box = h('dialog.learn-window', { 'aria-label': L.name }, h('div.settings-top', h('h2', topic.mn, ' ', h('span.en', `(${topic.en})`)), h('button.close', { type: 'button', 'aria-label': T.close, onclick: () => box.close() }, svg('<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 3 L19 19 M19 3 L3 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'))), learn(topic, { start: i, not: p.ask }));
    box.addEventListener('click', e => { if (e.target === box) box.close(); }); box.addEventListener('close', () => box.remove());
    document.body.append(box); box.showModal();
  }, 'second.formula-button', 'open');
}
