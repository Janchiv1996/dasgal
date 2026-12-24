// Step "link": one thing changes, the chain shows what follows and what stays the same.
import { h, add } from '../core/h.js';
import { scene } from '../ui/scenes.js';
import { choices } from '../ui/bits.js';
import { T } from '../../content/text.js';

export default function link(step, api) {
  const picture = h('div.picture', scene(step.before)), chain = h('div.chain');
  const draw = after => {
    chain.replaceChildren();
    add(chain, step.chain.map(c => h('div.box' + (after && c.hot ? '.hot' : ''), h('span', c.mn), h('span.en', `(${c.en})`), h('b', after ? c.after : c.before), h('small', after ? c.note : ' '))));
  };
  const answers = choices(step.options, i => {
    const right = i === step.right;
    answers.clear(); answers.show(i, right ? 'ok' : 'no');
    picture.replaceChildren(scene(step.after)); draw(true);
    api.say(right ? 'ok' : 'no', right ? step.ok : step.no);
    api.done();
  });
  draw(false); api.say('idle', T.choose);
  return h('div.link', h('div.stage', picture, chain), answers);
}
