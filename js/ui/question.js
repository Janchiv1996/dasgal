// One problem on the screen: the question, a box to type in or four answers, and the bar at the bottom with the button.
// Used by practice and by the unit check. The film after the answer is js/ui/film.js
import { h, shown } from '../core/h.js';
import { rich } from '../core/rich.js';
import { calm } from '../core/prefs.js';
import { judge } from '../brain/judge.js';
import { drop } from './drop.js';
import { button, choices, columnsFor, solution } from './bits.js';
import { typed } from './type.js';
import { film } from './film.js';
import { ideaFor, letters } from './learn.js';
import { play } from './sound.js';
import { askReport } from './report.js';
import { T } from '../../content/text.js';

// answered(o) is called once with { right, mistake, text } and gives back the buttons of the bar
// ways: buttons that are there from the start: skip, give up
// help: the formula button under the question (not in the unit check)
export function question(p, topic, answered, ways = [], help = null) {
  let picked = -1, over = false;
  const say = h('p', { 'aria-live': 'polite' }), panel = h('div.panel-place'), face = drop('curious', { size: 58 });
  const on = yes => check.classList.toggle('off', !yes);
  const box = p.entry && typed(p, () => { say.textContent = ''; on(box.read() !== null); }, () => submit());
  const list = !box && choices(p.options.map(o => rich(`${o.text} ${p.unit}`.trim())), i => { picked = i; list.clear(); list.show(i, 'on'); say.textContent = ''; on(true); }, columnsFor(p.options));
  // a long problem has hints: the names of the steps, one at a time, without numbers
  let told = 0;
  const hints = h('ol.hints'), hint = p.level > 3 && button(T.hint, () => { hints.append(h('li', h('b', p.steps[told].mn), ' ', h('span.en', `(${p.steps[told].en})`))); if (++told >= p.steps.length) hint.remove(); }, 'second');
  const check = button(T.check, submit, 'check', 'check'), dock = h('div.say.idle.dock', face, say, h('div.dock-buttons', hint, ways, check)); on(false);

  function submit() {
    if (over) return;
    const value = box ? box.read() : picked < 0 ? null : picked;
    if (value === null) { say.textContent = box ? T.type.hint : T.choose; dock.classList.remove('nudge'); void dock.offsetWidth; dock.classList.add('nudge'); face.mood('think'); return box?.first.focus(); }
    over = true;
    const o = box ? judge(p, value) : p.options[picked], m = topic.mistakes[o.mistake];
    if (box) { box.lock(o.right ? 'ok' : 'no'); document.activeElement?.blur?.(); } else { list.clear(); list.lock(); list.show(p.options.findIndex(x => x.right), 'ok'); if (!o.right) list.show(picked, 'no'); }
    play(o.right ? 'right' : 'wrong');
    dock.className = 'say dock up ' + (o.right ? 'ok' : 'no'); face.mood(o.right ? 'cheer' : 'sad', o.right ? 'happy' : 'curious');
    say.replaceChildren(h('strong', o.right ? T.right : T.wrong), ' ', ...(o.right ? [] : [m ? m.name : '']));
    const movie = film(p, o, m), show = h('section.result' + (o.right ? '.ok' : '.no'), movie, h('div.why', h('h3', T.solution), solution(p.steps), letters(ideaFor(topic, p.kind))));
    const open = () => { panel.append(show); movie.start(); setTimeout(() => movie.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: movie.offsetHeight + dock.offsetHeight + 30 > innerHeight ? 'start' : 'nearest' }), 60); };
    const more = button(o.right ? T.film.watch : T.why, () => { more.remove(); open(); }, o.right ? 'second' : 'second.why-button', 'open');      // the solution comes when it is asked for
    dock.lastChild.replaceChildren(...[more, answered(o)].flat().filter(Boolean));
  }

  // 1-4 choose an answer, Enter presses the button of the bar
  const keys = e => {
    if (!dock.isConnected) return removeEventListener('keydown', keys);
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (list && !over && /^[1-4]$/.test(e.key)) { list.children[e.key - 1]?.click(); list.children[e.key - 1]?.focus(); }
    else if (e.key === 'Enter' && !e.target.closest?.('a, input, textarea, button:not(.choice)')) { e.preventDefault(); dock.querySelector('.btn:not(.second)')?.click(); }
  };
  setTimeout(() => shown(dock, () => { addEventListener('keydown', keys); if (box && matchMedia('(hover: hover)').matches) box.first.focus({ preventScroll: true }); }));

  return [h('section.ask', p.level > 3 && h('p.long-tag', T.long(p.steps.length)), h('h1', rich(p.ask)), p.given && h('p.given', rich(p.given)), help, box || list, hints), panel,
    h('footer.foot', h('button.quiet', { type: 'button', onclick: () => askReport(p.code) }, T.report), h('code', p.code)), dock];
}
