// A lesson: runs the steps listed in content/<topic>/lesson.js one after another.
// The steps themselves are in js/steps/. This file only holds the frame: progress, message bar, next button.
import { h, add } from '../core/h.js';
import { rich } from '../core/rich.js';
import { log } from '../core/log.js';
import { loadTopic } from '../../content/topics.js';
import { store, finishLesson, remember } from '../data/store.js';
import { drop } from '../ui/drop.js';
import { button, closeX } from '../ui/bits.js';
import { gear } from '../ui/settings.js';
import { play } from '../ui/sound.js';
import { T } from '../../content/text.js';
import predict from '../steps/predict.js';
import explore from '../steps/explore.js';
import link from '../steps/link.js';
import solve from '../steps/solve.js';
import lecture from '../steps/lecture.js';
import molecule from '../steps/molecule.js';

const STEPS = { lecture, molecule, predict, explore, link, solve };

export async function render({ args: [id], go }) {
  const topic = await loadTopic(id), steps = topic.lesson, page = h('div.focus.lesson');
  const p = store.state.place;
  let at = p?.topic === id && p.step > 0 && p.step < steps.length && !store.state.lessons[id] ? p.step : 0;   // go on where the student stopped

  function show() {
    remember(id, at);
    const step = steps[at], last = at === steps.length - 1;
    const title = h('h1', step.ask ? rich(step.ask) : ''), face = drop('curious', { size: 62 }), text = h('p', { 'aria-live': 'polite' }), bar = h('div.say.idle.dock', face, text);
    let ready = false;
    const api = {
      ask: kids => { title.replaceChildren(); add(title, kids); },
      say(kind, message) {
        bar.className = 'say dock ' + kind; if (kind !== 'idle') play(kind === 'ok' ? 'right' : 'wrong');
        if (kind === 'no') face.mood('sad', 'think'); else face.mood(kind === 'ok' ? 'cheer' : 'curious', kind === 'ok' ? 'happy' : null);
        text.replaceChildren(); add(text, [kind === 'no' && h('strong', T.wrong + ' '), rich(message || '')]);
      },
      done: () => { ready = true; next.classList.remove('off'); },
    };
    const next = button(last ? T.finish : T.next, () => {
      if (!ready) { bar.classList.remove('nudge'); void bar.offsetWidth; bar.classList.add('nudge'); return face.mood('think'); }
      log('step done', id + ' ' + (at + 1));
      if (last) { finishLesson(id); return go('practice-' + id); }
      at++; show(); scrollTo(0, 0);
    });
    next.classList.add('off'); bar.append(next);
    const run = STEPS[step.type]; page.dataset.step = step.type;
    if (!run) throw new Error(`no step type "${step.type}" in js/steps/ (content/${id}/lesson.js step ${at + 1})`);
    page.replaceChildren(
      h('header.top', closeX(), h('div.segments', steps.map((_, i) => h('i' + (i < at ? '.on' : i === at ? '.now' : '')))), h('b', `${at + 1} / ${steps.length}`), gear()),
      title, run(step, api, topic), bar);
  }
  show();
  return page;
}
