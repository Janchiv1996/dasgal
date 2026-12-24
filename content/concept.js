// Makes a problem kind out of a list of written questions (biology topics).
// item: { ask, right, wrong: { mistake: text or [texts] }, steps: [[mn, en, text], ...] }
export const concept = (level, items) => ({
  level,
  mistakes: [...new Set(items.flatMap(i => Object.keys(i.wrong)))],
  make(r) {
    const i = r.pick(items);
    return { ask: i.ask, given: i.given, answer: i.right, wrong: i.wrong, steps: i.steps.map(([mn, en, text]) => ({ mn, en, text })) };
  },
});
