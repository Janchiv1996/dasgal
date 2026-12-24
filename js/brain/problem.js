// Turns a problem recipe from content/<topic>/problems.js into a finished problem.
import { rng, fmt } from '../core/num.js';
import { SCORE, TYPED } from '../core/config.js';
import { entryOf } from './judge.js';

const show = v => (typeof v === 'number' ? fmt(v) : String(v));

// code: 'conc-prepare-4821'. Same code, same problem.
// An answer is a number or a text. wrong: { mistake: value } or { mistake: [value, value] }
export function build(topic, kind, seed) {
  const recipe = topic.problems[kind];
  if (!recipe) throw new Error(`no problem "${kind}" in content/${topic.id}/problems.js`);
  const r = rng(seed);
  for (let i = 0; i < 40; i++) {
    const p = recipe.make(r);
    const options = [{ value: p.answer, mistake: null }];
    for (const [mistake, value] of Object.entries(p.wrong)) for (const x of [value].flat()) options.push({ value: x, mistake });
    const texts = options.map(o => show(o.value));
    if (new Set(texts).size < options.length) continue;   // two answers look the same: roll other numbers
    const list = r.shuffle(options.map((o, n) => ({ text: texts[n], mistake: o.mistake, right: o.mistake === null })));
    return {
      code: `${topic.id}-${kind}-${seed}`, topic: topic.id, kind, seed, level: recipe.level,
      ask: p.ask, given: p.given, steps: p.steps, unit: p.unit || '', answer: show(p.answer),
      options: list, entry: recipe.level > 3 || seed % TYPED.of < TYPED.typed ? entryOf(p.ask, p.unit || '', list) : null,       // entry: the student types the answer
    };
  }
  throw new Error(`problem "${kind}" in content/${topic.id}/problems.js never gives different answers`);
}

// a problem in which this mistake is one of the wrong answers
export function buildFor(topic, kind, mistake, seed) {
  for (let i = 0; i < 80; i++) { const p = build(topic, kind, seed + i); if (p.options.some(o => o.mistake === mistake)) return p; }
  return build(topic, kind, seed);
}

export const levelFor = score => SCORE.levelFrom.filter(from => score >= from).length;

// the next kind for this student: right level, not the same kind twice in a row when there is a choice
// skipped: kinds the student gave up on in this visit; they come back only when nothing else is left
export function nextKind(topic, score, lastKind, random = Math.random, mistake = null, skipped = []) {
  let kinds = Object.entries(topic.problems);
  if (mistake) kinds = kinds.filter(([, p]) => p.mistakes.includes(mistake));
  else {
    const want = levelFor(score);
    const near = Math.min(...kinds.map(([, p]) => Math.abs(p.level - want)));
    kinds = kinds.filter(([, p]) => Math.abs(p.level - want) <= near + (want > 1 ? 1 : 0) && p.level <= want);
    if (!kinds.length) kinds = Object.entries(topic.problems);
  }
  const names = kinds.map(([k]) => k);
  const other = names.filter(k => k !== lastKind);
  const fresh = other.filter(k => !skipped.includes(k)), list = fresh.length ? fresh : other.length ? other : names;
  return list[Math.floor(random() * list.length)];
}

// the kinds that are not `kind`, the easiest ones or those nearest to its level. For «skip» and «easy problem»
export function otherKind(topic, kind, skipped = [], easiest = false, random = Math.random) {
  const kinds = Object.entries(topic.problems).filter(([k]) => k !== kind), left = kinds.filter(([k]) => !skipped.includes(k)), pool = left.length ? left : kinds;
  if (!pool.length) return kind;
  const from = easiest ? 1 : topic.problems[kind].level, far = ([, p]) => Math.abs(p.level - from) + (p.level > from ? 0.5 : 0), best = Math.min(...pool.map(far)), list = pool.filter(x => far(x) === best);
  return list[Math.floor(random() * list.length)][0];
}
