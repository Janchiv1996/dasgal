// Step "part": one idea of the topic. A short film, the same text to read with an example, then one or two problems about it.
// Which idea comes when: ORDER in content/movies/index.js. The page itself: js/ui/learn.js, the film: js/ui/movie.js
import { h, shown } from '../core/h.js';
import { rich } from '../core/rich.js';
import { calm } from '../core/prefs.js';
import { build } from '../brain/problem.js';
import { page, sample } from '../ui/learn.js';
import { button } from '../ui/bits.js';
import { task } from './solve.js';
import { T } from '../../content/text.js';

const P = T.part, EXTRA = 2;      // after a wrong first try one more problem of the same kind comes, at most this many

// problems for an idea: the easy kind first, never the example itself. A long problem (level 4) comes alone
function make(topic, idea, kind, used) {
  for (let i = 0; i < 80; i++) { const p = build(topic, kind, 100 + Math.floor(Math.random() * 9000)); if (!used.has(p.ask) && (!idea.only || idea.only.test(p.ask))) { used.add(p.ask); return p; } }
  return null;
}
export function problemsFor(topic, idea, used = new Set()) {
  const level = k => topic.problems[k].level, kinds = [...idea.kinds].sort((a, b) => level(a) - level(b)); if (!kinds.length) return [];
  return [0, 1].slice(0, level(kinds[0]) > 3 ? 1 : 2).map(i => make(topic, idea, kinds[Math.min(i, kinds.length - 1)], used)).filter(Boolean);
}

export default function part(step, api, topic) {
  const idea = topic.learn[step.n], example = sample(topic, idea), used = new Set([example?.ask]), list = problemsFor(topic, idea, used), place = h('div.part');
  let at = -1, solved = false, extra = 0, view = null;

  function read(play) {
    at = -1; view = page(topic, step.n, { example }); place.replaceChildren(view); place.dataset.now = 'film'; api.say('idle', P.line);
    if (!list.length) api.done();
    if (play && !calm()) setTimeout(() => shown(view, view.film.start));
  }
  function open(i) {
    view?.film.stop(); at = i; solved = false; api.wait(); place.dataset.now = 'task'; api.say('idle', T.choose);
    const p = list[i], body = task(p, topic, api, {
      answered: o => { api.answer(p, o); if (!o.right && extra < EXTRA && p.level < 4) { const more = make(topic, idea, p.kind, used); if (more) { list.push(more); extra++; head.replaceChildren(...title()); } } },
      end: () => { solved = true; api.go(); if (at === list.length - 1) api.done(); },
    });
    const title = () => [P.nth(at + 1, list.length)], head = h('p.part-count', title());
    place.replaceChildren(h('div.part-top', head, button(P.back, () => read(false), 'second.part-back')), h('h2.part-ask', rich(p.ask)), body); scrollTo(0, 0);
  }
  api.inside(() => {      // the green button: from the film to the problems, from one problem to the next
    if (at >= 0 && !solved) return false;
    if (at + 1 >= list.length) return false;
    open(at + 1); return true;
  });
  read(true);
  return place;
}
