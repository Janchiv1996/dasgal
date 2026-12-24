// The check at the end of a unit: #check-matter. Ten problems from all its topics, eight right gives the scientist.
import { h } from '../core/h.js';
import { newSeed } from '../core/num.js';
import { CHECK, STUCK } from '../core/config.js';
import { at } from '../core/log.js';
import { build } from '../brain/problem.js';
import { checkPlan } from '../brain/unitcheck.js';
import { UNITS, TOPICS, loadTopic } from '../../content/topics.js';
import { store, record, passUnit } from '../data/store.js';
import { unitOpen, unitBadge } from '../brain/badges.js';
import { question } from '../ui/question.js';
import { button, link, closeX, sticker } from '../ui/bits.js';
import { gear } from '../ui/settings.js';
import { party } from '../ui/party.js';
import { drop } from '../ui/drop.js';
import { giveUp } from '../ui/giveup.js';
import { lectureWindow } from '../ui/lecture-window.js';
import { dash } from '../ui/whoosh.js';
import { locked } from '../ui/locked.js';
import { T } from '../../content/text.js';

export async function render({ args: [id], go, redraw }) {
  const unit = UNITS.find(u => u.id === id);
  if (!unit) throw new Error(`no unit "${id}" in content/road/`);
  const shut = locked(null, id); if (shut) return shut;
  const page = h('div.focus.practice.unit-check');
  if (!unitOpen(id, store.state.stickers)) { page.append(top([]), h('div.empty', sticker(unitBadge(id), false), h('p', T.unitCheck.locked), link(T.road.open, '#' + unit.subject))); return page; }
  const topics = await Promise.all(unit.topics.map(loadTopic)), plan = checkPlan(topics), marks = [];

  function top(list) {
    return h('header.top', closeX(), h('div.name', h('strong', T.unitCheck.title), ' ', h('span.en', `(unit check)`), h('small', unit.mn)),
      h('div.marks', { role: 'img', 'aria-label': T.unitCheck.score(list.filter(m => m.right).length, CHECK.problems) }, Array.from({ length: CHECK.problems }, (_, i) => h('i' + (list[i] ? (list[i].right ? '.ok' : '.no') : i === list.length ? '.now' : '')))), gear());
  }
  function next() {
    if (marks.length === plan.length) return end();
    const { topic, kind } = plan[marks.length], p = build(topic, kind, newSeed());
    at({ problem: p.code });
    let bar = top(marks);
    page.replaceChildren(bar, ...question(p, topic, o => {
      record({ topic: topic.id, kind, seed: p.seed, level: p.level, right: o.right, mistake: o.mistake, canShow: p.options.map(x => x.mistake).filter(Boolean) });
      marks.push({ topic: topic.id, right: o.right });
      const now = top(marks); bar.replaceWith(now); bar = now;
      const row = marks.slice(-STUCK.giveUp), on = () => { next(); scrollTo(0, 0); dash([page.querySelector('.ask, .result')]); };
      const out = row.length === STUCK.giveUp && row.every(m => !m.right) && marks.length < plan.length && button(T.giveUp.button, () => giveUp([[T.giveUp.lecture, () => lectureWindow(topic)], [T.giveUp.stay, on], [T.giveUp.home, () => go('home')]], T.giveUp.check), 'second');
      return [out, button(marks.length < plan.length ? T.nextProblem : T.unitCheck.result, on)];
    }, marks.length < plan.length - 1 && button(T.skip, () => { plan.push(plan.splice(marks.length, 1)[0]); next(); scrollTo(0, 0); dash([page.querySelector('.ask')]); }, 'second.skip', 'tap')));      // skipped: it comes again at the end
  }
  function end() {
    const n = marks.filter(m => m.right).length, ok = n >= CHECK.pass, weak = [...new Set(marks.filter(m => !m.right).map(m => m.topic))];
    page.replaceChildren(top(marks), h('section.result.end' + (ok ? '.ok' : '.no'), h('div.head', drop(ok ? 'proud' : 'think', { size: 110 }), h('div', h('h2', T.unitCheck.score(n, CHECK.problems)), h('p', ok ? T.unitCheck.passed : T.unitCheck.need(CHECK.pass)))),
      weak.length > 0 && h('div.why', h('h3', T.unitCheck.weak), h('div.row', weak.map(t => link(TOPICS[t].mn, '#practice-' + t, 'pick-topic')))),
      h('div.row', !ok && button(T.unitCheck.again, redraw), link(T.road.open, '#' + unit.subject, ok ? 'btn' : 'plain'))));
    if (ok) party(passUnit(id), 'unit:' + id);
  }
  next();
  return page;
}
