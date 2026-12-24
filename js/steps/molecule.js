// names: shown in place of the real names when those would give the answer away
// Step "molecule": one or two real molecules to turn by hand, and a question that is answered by looking from the right side.
import { h } from '../core/h.js';
import { rich } from '../core/rich.js';
import { molecule as model } from '../ui/molecule.js';
import { choices } from '../ui/bits.js';
import { T } from '../../content/text.js';

export default function molecule(step, api) {
  const answers = choices(step.options.map(o => rich(o)), i => {
    const right = i === step.right;
    answers.clear(); answers.show(i, right ? 'ok' : 'no');
    api.say(right ? 'ok' : 'no', right ? step.ok : step.no);
    if (right) { answers.lock(); api.done(); }
  });
  if (step.options.every(o => o.length < 11)) { answers.classList.add('short'); answers.style.gridTemplateColumns = `repeat(${step.options.length}, minmax(0, 1fr))`; }
  api.say('idle', T.mol.turn);
  return h('div.turn', h('div.models' + (step.mol.length > 1 ? '.two' : ''), step.mol.map((id, i) => model(id, { name: step.names?.[i] }))), answers);
}
