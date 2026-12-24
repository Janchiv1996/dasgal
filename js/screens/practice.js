// Practice. Routes:  #practice-conc            next problem of a topic
//                    #practice-conc-prepare-4821   exactly this problem (from a report)
//                    #fix-conc-cm3             problems that train away one mistake
//                    #review                   finished topics that are due (screens/review.js opens this)
import { h } from '../core/h.js';
import { newSeed } from '../core/num.js';
import { SCORE, MISTAKE, STUCK } from '../core/config.js';
import { at } from '../core/log.js';
import { build, buildFor, nextKind, otherKind } from '../brain/problem.js';
import { topicOf } from '../brain/progress.js';
import { loadTopic } from '../../content/topics.js';
import { after, isFull } from '../brain/badges.js';
import { store, record, remember } from '../data/store.js';
import { question } from '../ui/question.js';
import { button, link, beads, closeX } from '../ui/bits.js';
import { gear } from '../ui/settings.js';
import { party } from '../ui/party.js';
import { giveUp } from '../ui/giveup.js';
import { lectureButton, lectureWindow } from '../ui/lecture-window.js';
import { dash } from '../ui/whoosh.js';
import { locked } from '../ui/locked.js';
import { T } from '../../content/text.js';

export async function render({ route, args: [id, a, b], go }) {
  const shut = route === 'practice' && locked(id); if (shut) return shut;
  const topic = await loadTopic(id), fix = route === 'fix' ? a : null, page = h('div.focus.practice');
  if (fix && !topic.mistakes[fix]) throw new Error(`no mistake "${fix}" in content/${id}/mistakes.js`);
  let lastKind = null, stuck = { kind: null, wrong: 0 }, row = 0;      // wrong answers in this kind of problem, wrong answers in a row
  const skipped = [];
  remember(id, null);

  function show(p, change = 0) {
    at({ problem: p.code }); lastKind = p.kind;
    let top = header(change);
    page.replaceChildren(top, ...question(p, topic, o => {
      const before = topicOf(store.state, id).score;
      const news = record({ topic: id, kind: p.kind, seed: p.seed, level: p.level, right: o.right, mistake: o.mistake, canShow: p.options.map(x => x.mistake).filter(Boolean) });
      const now = header(topicOf(store.state, id).score - before); top.replaceWith(now); top = now;
      stuck = o.right ? { kind: null, wrong: 0 } : { kind: p.kind, wrong: (stuck.kind === p.kind ? stuck.wrong : 0) + 1 }; row = o.right ? 0 : row + 1;
      party(news, id).then(way => { if (way) return go(way); if (fix && news.includes('fixed:' + fix)) go('mistakes'); });
      const full = o.right && !fix && isFull(id, store.state), way = full && after(id, store.state);      // 100 points: the green button leads out of the topic
      return [...waysOut(p), button(o.right ? T.nextProblem : T.again, () => turnTo(o.right ? null : p.kind), full ? 'second' : ''), full && button(way.check ? T.party.toCheck : way.topic ? T.party.nextShort : T.road.open, () => go(way.where))].filter(Boolean);
    }, waysOut(p)));
    page.querySelector('.foot').prepend(link(T.lessonAgain, '#lesson-' + id, 'quiet'));
  }

  // after a few wrong answers: skip this kind of problem, or give up and get help
  function waysOut(p) {
    const easy = () => turnTo(fix ? null : otherKind(topic, p.kind, skipped, true)), rest = () => { stuck = { kind: null, wrong: 0 }; row = 0; };
    return [
      stuck.kind === p.kind && stuck.wrong >= STUCK.skip && button(T.skip, () => { skipped.push(p.kind); stuck = { kind: null, wrong: 0 }; turnTo(otherKind(topic, p.kind, skipped)); }, 'second', 'tap'),
      row >= STUCK.giveUp && button(T.giveUp.button, () => giveUp([[T.giveUp.lecture, () => lectureWindow(topic).then(() => { rest(); easy(); })], [T.giveUp.easy, () => { rest(); easy(); }], [T.giveUp.home, () => go('home')]]), 'second'),
    ].filter(Boolean);
  }
  const turnTo = kind => { next(kind); scrollTo(0, 0); dash([page.querySelector('.ask')]); };

  function header(change) {
    const score = topicOf(store.state, id).score, m = fix && store.state.mistakes[id + '-' + fix];
    return h('header.top', closeX(), h('div.name', h('strong', topic.mn), ' ', h('span.en', `(${topic.en})`), fix && h('small', topic.mistakes[fix].name + ' ', beads(m?.fixed || 0, MISTAKE.clearAfter))),
      h('div.meter', h('div.track', h('i' + (score >= SCORE.done ? '.full' : ''), { style: { width: score + '%' } }), h('em', { style: { left: SCORE.done + '%' } }, SCORE.done)),
        h('div.score', h('b', isFull(id, store.state) && h('i.star', { title: T.party.full }), score), h('small' + (change < 0 ? '.minus' : ''), change ? (change > 0 ? '+' : '−') + Math.abs(change) : ' '))), lectureButton(topic), gear());
  }

  // after a mistake the same kind comes again with new numbers
  const next = kind => {
    kind = kind || nextKind(topic, topicOf(store.state, id).score, lastKind, Math.random, fix, skipped);
    show(fix && topic.problems[kind].mistakes.includes(fix) ? buildFor(topic, kind, fix, newSeed()) : build(topic, kind, newSeed()));
  };
  if (route === 'practice' && a && b) show(build(topic, a, Number(b))); else next();
  return page;
}
