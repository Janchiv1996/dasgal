// Which ten problems the unit check asks: every topic gets its turn. It starts easier and ends with the long problems.
import { CHECK } from '../core/config.js';

// topics: loaded topics of the unit. Gives [{ topic, kind }] in mixed order, no kind twice while there are others
export function checkPlan(topics, random = Math.random) {
  const mix = list => list.map(x => [random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const kinds = new Map(topics.map(t => [t, mix(Object.entries(t.problems).filter(k => k[1].level < 4)).sort((a, b) => (b[1].level > 1) - (a[1].level > 1)).map(k => k[0])]));
  const order = mix(topics), plan = [];
  for (let i = 0; plan.length < CHECK.problems; i++) { const topic = order[i % order.length], list = kinds.get(topic); plan.push({ topic, kind: list[Math.floor(i / order.length) % list.length] }); }
  const level = p => p.topic.problems[p.kind].level, long = mix(topics.flatMap(topic => Object.keys(topic.problems).filter(kind => topic.problems[kind].level > 3).map(kind => ({ topic, kind })))).slice(0, CHECK.long);
  for (const l of long) {                // a long problem takes the place of a short one, from the same topic when that topic is asked twice or only here
    const i = plan.findLastIndex(p => level(p) < 4 && p.topic === l.topic); plan[i < 0 ? plan.findLastIndex(p => level(p) < 4) : i] = l;
  }
  return mix(plan).sort((a, b) => level(a) - level(b));
}
