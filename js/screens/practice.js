// Practice. Routes:  #practice-conc            next problem of a topic
//                    #practice-conc-prepare-4821   exactly this problem (from a report)
//                    #fix-conc-cm3             problems that train away one mistake
//                    #review                   finished topics that are due (screens/review.js opens this)
import { h } from '../core/h.js';
import { rich } from '../core/rich.js';
import { newSeed } from '../core/num.js';
import { SCORE, MISTAKE } from '../core/config.js';
import { at } from '../core/log.js';
import { build, buildFor, nextKind } from '../brain/problem.js';
import { topicOf } from '../brain/progress.js';
import { loadTopic } from '../../content/topics.js';
import { store, record, remember } from '../data/store.js';
import { drop } from '../ui/drop.js';
import { button, link, choices, columnsFor, solution, clip, beads, closeX } from '../ui/bits.js';
import { party } from '../ui/party.js';
import { askReport } from '../ui/report.js';
import { T } from '../../content/text.js';

export async function render({ route, args: [id, a, b], go }) {
  const topic = await loadTopic(id), fix = route === 'fix' ? a : null, page = h('div.focus.practice');
  if (fix && !topic.mistakes[fix]) throw new Error(`no mistake "${fix}" in content/${id}/mistakes.js`);
  let lastKind = null;
  remember(id, null);

  function show(p, change = 0) {
    at({ problem: p.code }); lastKind = p.kind;
    let picked = -1;
    const hint = h('p.hint', { 'aria-live': 'polite' }), panel = h('div.panel-place');
    const answers = choices(p.options.map(o => `${o.text} ${p.unit}`.trim()), i => { picked = i; answers.clear(); answers.show(i, 'on'); hint.textContent = ''; }, columnsFor(p.options));
    const check = button(T.check, () => {
      if (picked < 0) { hint.textContent = T.choose; return; }
      const o = p.options[picked], before = topicOf(store.state, id).score;
      const news = record({ topic: id, kind: p.kind, seed: p.seed, level: p.level, right: o.right, mistake: o.mistake, canShow: p.options.map(x => x.mistake).filter(Boolean) });
      answers.clear(); answers.lock();
      answers.show(p.options.findIndex(x => x.right), 'ok'); if (!o.right) answers.show(picked, 'no');
      check.remove(); hint.remove();
      top.replaceWith(top = header(topicOf(store.state, id).score - before));
      panel.append(result(p, o));
      party(news, id).then(() => { if (fix && news.includes('fixed:' + fix)) go('mistakes'); });
    });
    let top = header(change);
    page.replaceChildren(top,
      h('section.ask', h('h1', rich(p.ask)), p.given && h('p.given', rich(p.given)), answers, check, hint), panel,
      h('footer.foot', h('button.quiet', { type: 'button', onclick: () => askReport(p.code) }, T.report), h('code', p.code)));
  }

  function header(change) {
    const score = topicOf(store.state, id).score, m = fix && store.state.mistakes[id + '-' + fix];
    return h('header.top', closeX(), h('div.name', h('strong', topic.mn), ' ', h('span.en', `(${topic.en})`), fix && h('small', topic.mistakes[fix].name + ' ', beads(m?.fixed || 0, MISTAKE.clearAfter))),
      h('div.meter', h('div.track', h('i' + (score >= SCORE.done ? '.full' : ''), { style: { width: score + '%' } }), h('em', { style: { left: SCORE.done + '%' } }, SCORE.done)),
        h('div.score', h('b', score), h('small' + (change < 0 ? '.minus' : ''), change ? (change > 0 ? '+' : '−') + Math.abs(change) : ' '))));
  }

  function result(p, o) {
    const m = o.right ? null : topic.mistakes[o.mistake];
    const buttons = h('div.row', button(o.right ? T.nextProblem : T.again, () => { next(o.right ? null : p.kind); scrollTo(0, 0); }), link(T.lessonAgain, '#lesson-' + id, 'plain'));
    return h('section.result' + (o.right ? '.ok' : '.no'),
      h('div.head', drop(o.right ? 'cheer' : 'sad', { size: 72, then: o.right ? 'happy' : 'curious' }),
        h('div', h('h2', o.right ? T.right : T.whyWrong), m && h('p', rich(m.why)))),
      h('div.body', m?.clip && clip(m.clip, { auto: true }), h('div.why', solution(p.steps), buttons)));
  }

  // after a mistake the same kind comes again with new numbers
  const next = kind => {
    kind = kind || nextKind(topic, topicOf(store.state, id).score, lastKind, Math.random, fix);
    show(fix ? buildFor(topic, kind, fix, newSeed()) : build(topic, kind, newSeed()));
  };
  if (route === 'practice' && a && b) show(build(topic, a, Number(b))); else next();
  return page;
}
