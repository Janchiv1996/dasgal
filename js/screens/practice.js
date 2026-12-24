// Practice. Routes:  #practice-conc            next problem of a topic
//                    #practice-conc-prepare-4821   exactly this problem (from a report)
//                    #fix-conc-cm3             problems that train away one mistake
//                    #review                   finished topics that are due (screens/review.js opens this)
import { h } from '../core/h.js';
import { newSeed } from '../core/num.js';
import { SCORE, MISTAKE } from '../core/config.js';
import { at } from '../core/log.js';
import { build, buildFor, nextKind } from '../brain/problem.js';
import { topicOf } from '../brain/progress.js';
import { loadTopic } from '../../content/topics.js';
import { store, record, remember } from '../data/store.js';
import { question } from '../ui/question.js';
import { button, link, beads, closeX } from '../ui/bits.js';
import { gear } from '../ui/settings.js';
import { party } from '../ui/party.js';
import { T } from '../../content/text.js';

export async function render({ route, args: [id, a, b], go }) {
  const topic = await loadTopic(id), fix = route === 'fix' ? a : null, page = h('div.focus.practice');
  if (fix && !topic.mistakes[fix]) throw new Error(`no mistake "${fix}" in content/${id}/mistakes.js`);
  let lastKind = null;
  remember(id, null);

  function show(p, change = 0) {
    at({ problem: p.code }); lastKind = p.kind;
    let top = header(change);
    page.replaceChildren(top, ...question(p, topic, o => {
      const before = topicOf(store.state, id).score;
      const news = record({ topic: id, kind: p.kind, seed: p.seed, level: p.level, right: o.right, mistake: o.mistake, canShow: p.options.map(x => x.mistake).filter(Boolean) });
      const now = header(topicOf(store.state, id).score - before); top.replaceWith(now); top = now;
      party(news, id).then(() => { if (fix && news.includes('fixed:' + fix)) go('mistakes'); });
      return [button(o.right ? T.nextProblem : T.again, () => { next(o.right ? null : p.kind); scrollTo(0, 0); })];
    }));
    page.querySelector('.foot').prepend(link(T.lessonAgain, '#lesson-' + id, 'quiet'));
  }

  function header(change) {
    const score = topicOf(store.state, id).score, m = fix && store.state.mistakes[id + '-' + fix];
    return h('header.top', closeX(), h('div.name', h('strong', topic.mn), ' ', h('span.en', `(${topic.en})`), fix && h('small', topic.mistakes[fix].name + ' ', beads(m?.fixed || 0, MISTAKE.clearAfter))),
      h('div.meter', h('div.track', h('i' + (score >= SCORE.done ? '.full' : ''), { style: { width: score + '%' } }), h('em', { style: { left: SCORE.done + '%' } }, SCORE.done)),
        h('div.score', h('b', score), h('small' + (change < 0 ? '.minus' : ''), change ? (change > 0 ? '+' : '−') + Math.abs(change) : ' '))), gear());
  }

  // after a mistake the same kind comes again with new numbers
  const next = kind => {
    kind = kind || nextKind(topic, topicOf(store.state, id).score, lastKind, Math.random, fix);
    show(fix ? buildFor(topic, kind, fix, newSeed()) : build(topic, kind, newSeed()));
  };
  if (route === 'practice' && a && b) show(build(topic, a, Number(b))); else next();
  return page;
}
