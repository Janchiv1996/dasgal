// Short ways to write problems.
//   bank(level, [[question, right answer, { mistake: wrong text or [texts] }, step, step ...], ...])   written questions
//   calc(level, [mistakes], r => ({ ask, unit, answer, wrong, steps }))                              numbers from r.pick([...])
//   s('Монгол', 'english', 'text')                                                                  one step of a solution
// ask may be [question, given]: given is the line of data under the question.
export const s = (mn, en, text) => ({ mn, en, text });
export const bank = (level, items) => ({
  level,
  mistakes: [...new Set(items.flatMap(i => Object.keys(i[2])))],
  make(r) {
    const [ask, answer, wrong, ...steps] = r.pick(items);
    return { ask: [ask].flat()[0], given: [ask].flat()[1], answer, wrong, steps };
  },
});
export const calc = (level, mistakes, make, more = {}) => ({ level, mistakes, make, ...more });
// a long problem of level 4: always typed, with hints (js/ui/question.js)
export const hard = (mistakes, make, more = {}) => calc(4, mistakes, make, more);
export const round = (x, n = 2) => +x.toFixed(n);
export const sig = (x, n = 3) => +x.toPrecision(n);

// the first form, used by the biology topics
export const concept = (level, items) => bank(level, items.map(i => [[i.ask, i.given], i.right, i.wrong, ...i.steps.map(a => s(...a))]));
