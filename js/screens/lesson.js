// A lesson: runs the steps listed in content/<topic>/lesson.js one after another.
// The steps themselves are in js/steps/. This file only holds the frame: the row of steps, message bar, back, skip and next buttons.
import { h, add } from '../core/h.js';
import { rich } from '../core/rich.js';
import { log } from '../core/log.js';
import { loadTopic } from '../../content/topics.js';
import { store, finishLesson, remember, record } from '../data/store.js';
import { drop } from '../ui/drop.js';
import { button, closeX } from '../ui/bits.js';
import { gear } from '../ui/settings.js';
import { play } from '../ui/sound.js';
import { lectureButton } from '../ui/lecture-window.js';
import { dash } from '../ui/whoosh.js';
import { locked } from '../ui/locked.js';
import { T } from '../../content/text.js';
import predict from '../steps/predict.js';
import explore from '../steps/explore.js';
import link from '../steps/link.js';
import solve from '../steps/solve.js';
import lecture from '../steps/lecture.js';
import part from '../steps/part.js';
import long from '../steps/long.js';
import molecule from '../steps/molecule.js';

const STEPS = { long, lecture, part, molecule, predict, explore, link, solve };

export async function render({ args: [id], go }) {
  const shut = locked(id); if (shut) return shut;
  const topic = await loadTopic(id), steps = topic.lesson, page = h('div.focus.lesson');
  const p = store.state.place, seen = !!store.state.lessons[id];
  let at = p?.topic === id && p.step > 0 && p.step < steps.length && !seen ? p.step : 0;   // go on where the student stopped
  let far = seen ? steps.length : at;                    // every step before this one is finished and stays open

  const nameOf = (s, i) => T.stepNth(i + 1, s.type === 'part' ? topic.learn[s.n].mn : T.stepNames[s.type]);

  function show() {
    remember(id, Math.min(Math.max(far, at), steps.length - 1));
    const step = steps[at], last = at === steps.length - 1;
    const title = h('h1', step.ask ? rich(step.ask) : ''), face = drop('curious', { size: 62 }), text = h('p', { 'aria-live': 'polite' }), buttons = h('div.dock-buttons'), bar = h('div.say.idle.dock', face, text, buttons);
    let ready = false, forward = null;
    const api = {
      seen: at < far,
      inside: fn => { forward = fn; next.classList.remove('off'); },      // a step with pages of its own: the green button turns them first
      ask: kids => { title.replaceChildren(); add(title, kids); },
      say(kind, message) {
        bar.className = 'say dock ' + kind; if (kind !== 'idle') play(kind === 'ok' ? 'right' : 'wrong');
        if (kind === 'no') face.mood('sad', 'think'); else face.mood(kind === 'ok' ? 'cheer' : 'curious', kind === 'ok' ? 'happy' : null);
        text.replaceChildren(); add(text, [kind === 'no' && h('strong', T.wrong + ' '), rich(message || '')]);
      },
      done: () => { ready = true; next.classList.remove('off'); skip.remove(); why.remove(); },
      wait: () => { if (at < far) return; ready = false; next.classList.add('off'); why.remove(); },      // a new problem inside the step
      go: () => { next.classList.remove('off'); why.remove(); },
      answer: (p, o) => record({ topic: id, kind: p.kind, seed: p.seed, level: p.level, right: o.right, mistake: o.mistake, canShow: p.options.map(x => x.mistake).filter(Boolean), gentle: true }),      // in a lesson a mistake takes no points
      why: open => { why.onclick = () => { why.remove(); open(); }; if (!ready) buttons.prepend(why); },      // the step shows its solution
    };
    const move = to => { at = to; show(); scrollTo(0, 0); dash([page.querySelector('h1'), page.children[2]]); };
    const onward = () => {
      log('step done', id + ' ' + (at + 1)); far = Math.max(far, at + 1);
      if (last) { finishLesson(id); return go('practice-' + id); }
      move(at + 1);
    };
    const skip = button(T.skip, onward, 'second.skip'), why = button(T.why, null, 'second.why-button', 'open');
    const next = button(last ? T.finish : T.next, () => {
      if (forward?.()) return;
      if (!ready) { bar.classList.remove('nudge'); void bar.offsetWidth; bar.classList.add('nudge'); return face.mood('think'); }
      onward();
    });
    next.classList.add('off'); add(buttons, [at > 0 && button(T.previous, () => move(at - 1), 'second.back'), skip, next]);      // skip is there until the step is done
    const run = STEPS[step.type]; page.dataset.step = step.type;
    if (!run) throw new Error(`no step type "${step.type}" in js/steps/ (content/${id}/lesson.js step ${at + 1})`);
    const open = Math.max(far, at);
    page.replaceChildren(
      h('header.top', closeX(), h('nav.segments', { 'aria-label': `${at + 1} / ${steps.length}` }, steps.map((s, i) => h('button' + (i === at ? '.here' : ''), { type: 'button', disabled: i > open, title: nameOf(s, i), 'aria-label': nameOf(s, i), 'aria-current': i === at ? 'step' : null, onclick: () => { if (i !== at) move(i); } },
        h('i' + (i === at ? '.now' : i < far ? '.on' : '')), h('span', s.type === 'part' ? s.n + 1 : T.stepNames[s.type])))), step.type !== 'lecture' && step.type !== 'long' && lectureButton(topic), gear()),
      title, run(step, api, topic), bar);
    setTimeout(() => { const row = page.querySelector('.segments'), one = row?.querySelector('.here'); if (one && row.scrollWidth > row.clientWidth) row.scrollLeft = one.offsetLeft - row.offsetLeft - (row.clientWidth - one.offsetWidth) / 2; });      // phone: the row is longer than the screen
    if (at < far) api.done();                          // seen before: free to go on
  }
  show();
  return page;
}
