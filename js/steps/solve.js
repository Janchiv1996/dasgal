// Step "solve": a real problem from the topic, tried until it is right or until the student asks why.
import { h } from '../core/h.js';
import { rich } from '../core/rich.js';
import { build } from '../brain/problem.js';
import { choices, columnsFor, solution } from '../ui/bits.js';
import { calm } from '../core/prefs.js';
import { T } from '../../content/text.js';

// the answers of one problem and its solution. answered(o): the first try, end(): solved or the solution was asked for
export function task(p, topic, api, { answered = () => {}, end = api.done } = {}) {
  const below = h('div'); let first = true;
  const answers = choices(p.options.map(o => `${o.text} ${p.unit}`.trim()), i => {
    const o = p.options[i]; if (first) { first = false; answered(o); }
    answers.clear(); answers.show(i, o.right ? 'ok' : 'no');
    api.say(o.right ? 'ok' : 'no', o.right ? T.right : topic.mistakes[o.mistake].why);
    if (o.right) return finish();
    api.why(() => { answers.clear(); answers.show(p.options.findIndex(x => x.right), 'ok'); finish(); below.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'nearest' }); });
  }, columnsFor(p.options));
  function finish() { answers.lock(); below.replaceChildren(solution(p.steps)); end(); }
  return h('div.solve', p.given && h('p.given', rich(p.given)), answers, below);
}

export default function solve(step, api, topic) {
  const p = build(topic, step.kind, step.seed);
  api.ask(rich(p.ask)); api.say('idle', T.choose);
  return task(p, topic, api, { answered: o => api.answer(p, o) });
}
