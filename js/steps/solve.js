// Step "solve": a real problem from the topic, tried until it is right.
import { h } from '../core/h.js';
import { rich } from '../core/rich.js';
import { build } from '../brain/problem.js';
import { choices, columnsFor, solution } from '../ui/bits.js';
import { T } from '../../content/text.js';

export default function solve(step, api, topic) {
  const p = build(topic, step.kind, step.seed), below = h('div');
  api.ask(rich(p.ask));
  const answers = choices(p.options.map(o => `${o.text} ${p.unit}`.trim()), i => {
    const o = p.options[i];
    answers.clear(); answers.show(i, o.right ? 'ok' : 'no');
    api.say(o.right ? 'ok' : 'no', o.right ? T.right : topic.mistakes[o.mistake].why);
    if (o.right) { answers.lock(); below.replaceChildren(solution(p.steps)); api.done(); }
  }, columnsFor(p.options));
  api.say('idle', T.choose);
  return h('div.solve', p.given && h('p.given', rich(p.given)), answers, below);
}
