// Step "predict": two pictures, the student guesses before any explanation.
import { h } from '../core/h.js';
import { scene } from '../ui/scenes.js';

export default function predict(step, api) {
  const cards = step.options.map((o, i) => h('button.pick', { type: 'button', 'aria-pressed': 'false', onclick: () => choose(i) }, scene(o.scene), h('b', o.label)));
  function choose(i) {
    const right = i === step.right;
    cards.forEach((c, n) => { c.className = 'pick' + (n === i ? (right ? ' ok' : ' no') : ''); c.setAttribute('aria-pressed', String(n === i)); });
    api.say(right ? 'ok' : 'no', right ? step.ok : step.no);
    api.done();
  }
  api.say('idle', step.hint);
  return h('div.pair', { 'data-own': true }, cards);
}
