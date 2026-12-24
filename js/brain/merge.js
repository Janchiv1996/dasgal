// One student, two devices: joins two copies of the progress without losing work.
// Per topic and per mistake the newer copy wins; lessons, stickers and days are added together.
import { empty } from './progress.js';

const newer = (a = {}, b = {}) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) if (!out[k] || (v.at || 0) > (out[k].at || 0)) out[k] = v;
  return out;
};
const pickBy = (choose, a = {}, b = {}) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = k in out ? choose(out[k], v) : v;
  return out;
};

export function merge(a, b) {
  a = { ...empty(), ...a }; b = { ...empty(), ...b };
  return {
    v: 1,
    topics: newer(a.topics, b.topics),
    mistakes: newer(a.mistakes, b.mistakes),
    lessons: pickBy(Math.min, a.lessons, b.lessons),
    stickers: pickBy(Math.min, a.stickers, b.stickers),
    days: pickBy(Math.max, a.days, b.days),
    place: (b.place?.at || 0) > (a.place?.at || 0) ? b.place : a.place,
    at: Math.max(a.at, b.at),
  };
}
