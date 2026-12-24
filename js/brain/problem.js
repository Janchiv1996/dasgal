// Turns a problem recipe from content/<topic>/problems.js into a finished problem.
import { rng, fmt } from '../core/num.js';
import { SCORE } from '../core/config.js';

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
    return {
      code: `${topic.id}-${kind}-${seed}`, topic: topic.id, kind, seed, level: recipe.level,
      ask: p.ask, given: p.given, steps: p.steps, unit: p.unit || '', answer: show(p.answer),
      options: r.shuffle(options.map((o, n) => ({ text: texts[n], mistake: o.mistake, right: o.mistake === null }))),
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
export function nextKind(topic, score, lastKind, random = Math.random, mistake = null) {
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
  const list = other.length ? other : names;
  return list[Math.floor(random() * list.length)];
}
