// What an answer does to a student's progress. No page, no storage: state in, new state out.
import { SCORE, REVIEW, MISTAKE, WEEK } from '../core/config.js';

const DAY = 86400000;
export const empty = () => ({ v: 1, topics: {}, mistakes: {}, lessons: {}, stickers: {}, days: {}, place: null, at: 0 });   // stickers: topics finished at least once, 'unit:<id>' for passed unit checks, 'full:<topic>' for topics that reached 100
export const topicOf = (state, id) => state.topics[id] || { score: 0, tries: 0, right: 0, done: false, step: 0, due: 0, at: 0 };
export const dayKey = ms => { const d = new Date(ms); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };

export function newScore(score, right, level) {
  return right ? Math.min(100, score + SCORE.gain[level - 1]) : Math.max(0, score - SCORE.loss);
}

// a: { topic, level, right, mistake, gentle, canShow: [mistakes this problem can reveal], at }
// gives back { state, news } where news lists what to celebrate
export function answer(state, a) {
  const s = structuredClone(state), t = { ...topicOf(s, a.topic) }, news = [];
  const before = t.score, isReview = t.done && t.due > 0 && a.at >= t.due;
  if (a.right || !a.gentle) t.score = newScore(t.score, a.right, a.level);      // gentle: in a lesson a mistake takes no points
  t.tries++; if (a.right) t.right++;
  t.at = a.at;

  if (t.done && isReview) {
    t.seen = (t.seen || 0) + 1; if (!a.right) t.missed = (t.missed || 0) + 1;
    if (t.seen >= REVIEW.problems) {
      if (t.missed > 1) { t.done = false; t.score = SCORE.reopenAt; t.step = 0; t.due = 0; news.push('reopened'); }
      else { t.step++; t.due = t.step < REVIEW.days.length ? a.at + REVIEW.days[t.step] * DAY : 0; news.push('remembered'); }
      t.seen = t.missed = 0;
    }
  } else if (!t.done && before < SCORE.done && t.score >= SCORE.done) {
    t.done = true; t.step = 0; t.due = a.at + REVIEW.days[0] * DAY; news.push('done');
    if (!s.stickers[a.topic]) { s.stickers[a.topic] = a.at; news.push('sticker'); }
  }
  if (t.score === 100 && !s.stickers['full:' + a.topic]) { s.stickers['full:' + a.topic] = a.at; news.push('full'); }
  s.topics[a.topic] = t;

  if (!a.right && a.mistake) {
    const m = s.mistakes[a.topic + '-' + a.mistake] || { n: 0, fixed: 0 };
    s.mistakes[a.topic + '-' + a.mistake] = { n: m.n + 1, fixed: 0, at: a.at };
  }
  if (a.right) for (const id of a.canShow || []) {
    const key = a.topic + '-' + id, m = s.mistakes[key];
    if (!m || m.gone) continue;
    s.mistakes[key] = { ...m, fixed: m.fixed + 1, gone: m.fixed + 1 >= MISTAKE.clearAfter, at: a.at };
    if (s.mistakes[key].gone) news.push('fixed:' + id);
  }
  const day = dayKey(a.at); s.days[day] = (s.days[day] || 0) + 1;
  s.at = a.at;
  return { state: s, news };
}

export const unitPassed = (state, unit, at) => ({ ...state, stickers: { ...state.stickers, ['unit:' + unit]: state.stickers['unit:' + unit] || at }, at });
export const lessonDone = (state, topic, at) => ({ ...state, lessons: { ...state.lessons, [topic]: at }, at });
// where the student is now: lesson step (0, 1, 2...) or null for practice
export const mark = (state, topic, step, at) => ({ ...state, place: { topic, step, at }, at });
export const dueTopics = (state, now) => Object.entries(state.topics).filter(([, t]) => t.done && t.due && now >= t.due).map(([id]) => id);
export const openMistakes = state => Object.entries(state.mistakes).filter(([, m]) => !m.gone).map(([key, m]) => ({ key, ...m })).sort((a, b) => b.n - a.n);

// days practised since Monday, and problems solved this week
export function week(state, now) {
  const d = new Date(now), monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7);
  let days = 0, problems = 0;
  for (let i = 0; i < 7; i++) {
    const n = state.days[dayKey(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i).getTime())] || 0;
    if (n) { days++; problems += n; }
  }
  return { days: Math.min(days, WEEK.days), of: WEEK.days, problems };
}

// the topic to go on with: the unfinished one used last, then the first new one. ids: only topics that are ready
export const nextTopic = (ids, state) => ids.filter(id => !topicOf(state, id).done).sort((a, b) => topicOf(state, b).at - topicOf(state, a).at)[0] || ids[0];

// "continue where you left off". road: ready topics of one subject in order. Gives { topic, step, href, started }
export function resume(road, state) {
  const p = state.place, here = p && road.includes(p.topic) ? p.topic : null, open = id => id && !topicOf(state, id).done;
  const from = here ? road.indexOf(here) : 0;
  const topic = open(here) ? here : [...road.slice(from), ...road.slice(0, from)].find(open) || road[road.length - 1];
  const step = topic === here && !state.lessons[topic] ? p.step : null, seen = !!state.lessons[topic];
  return { topic, step, seen, started: seen || step !== null || topicOf(state, topic).tries > 0, href: (seen ? '#practice-' : '#lesson-') + topic };
}
