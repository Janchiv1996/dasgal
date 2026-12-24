// One problem on the screen: the question, four answers, "check", then the solution and why the answer is wrong.
// Used by practice and by the unit check.
import { h } from '../core/h.js';
import { rich } from '../core/rich.js';
import { drop } from './drop.js';
import { button, choices, columnsFor, solution, clip } from './bits.js';
import { askReport } from './report.js';
import { T } from '../../content/text.js';

// answered(option) is called once and gives back the buttons under the solution
export function question(p, topic, answered) {
  let picked = -1;
  const hint = h('p.hint', { 'aria-live': 'polite' }), panel = h('div.panel-place');
  const answers = choices(p.options.map(o => rich(`${o.text} ${p.unit}`.trim())), i => { picked = i; answers.clear(); answers.show(i, 'on'); hint.textContent = ''; }, columnsFor(p.options));
  const check = button(T.check, () => {
    if (picked < 0) { hint.textContent = T.choose; return; }
    const o = p.options[picked];
    answers.clear(); answers.lock();
    answers.show(p.options.findIndex(x => x.right), 'ok'); if (!o.right) answers.show(picked, 'no');
    check.remove(); hint.remove();
    panel.append(result(p, o, topic, answered(o)));
  });
  return [h('section.ask', h('h1', rich(p.ask)), p.given && h('p.given', rich(p.given)), answers, check, hint), panel,
    h('footer.foot', h('button.quiet', { type: 'button', onclick: () => askReport(p.code) }, T.report), h('code', p.code))];
}

function result(p, o, topic, buttons) {
  const m = o.right ? null : topic.mistakes[o.mistake];
  return h('section.result' + (o.right ? '.ok' : '.no'),
    h('div.head', drop(o.right ? 'cheer' : 'sad', { size: 72, then: o.right ? 'happy' : 'curious' }),
      h('div', h('h2', o.right ? T.right : T.whyWrong), m && h('p', rich(m.why)))),
    h('div.body', m?.clip && clip(m.clip, { auto: true }), h('div.why', solution(p.steps), h('div.row', buttons))));
}
