// Puts the two roadmaps together. The topics themselves are listed in content/road/chem.js and content/road/bio.js
// A topic lives in content/<id>/ : problems.js, mistakes.js, lesson.js, lecture.js, learn.js. Its long problems are in content/hard/
import chem from './road/chem.js';
import bio from './road/bio.js';
import { HARD } from './hard/index.js';
import { CLIPS } from './clips.js';
import { FILMS, LONG, CLIP_OF, ORDER } from './movies/index.js';

// units in order: { id, subject, mn, en, grade, topics: [ids] }
export const UNITS = [['chem', chem], ['bio', bio]].flatMap(([subject, units]) => units.map(u => ({ ...u, subject, topics: Object.keys(u.topics) })));
// id -> { mn, en, art, question, unit, subject, ready }
export const TOPICS = Object.fromEntries([['chem', chem], ['bio', bio]].flatMap(([subject, units]) => units.flatMap(u =>
  Object.entries(u.topics).map(([id, t]) => [id, { ...t, unit: u.id, subject, ready: !t.soon }]))));
export const unitsOf = subject => UNITS.filter(u => u.subject === subject);
export const readyIn = subject => unitsOf(subject).flatMap(u => u.topics).filter(id => TOPICS[id].ready);

// the way through a lesson: the lecture, then ideas with their problems and the other steps in between (ORDER in content/movies/index.js)
const LETTER = { p: 'predict', e: 'explore', m: 'molecule', k: 'link', s: 'solve' };
function way(id, info, learn, steps) {
  const head = `**${info.mn}** _(${info.en})_`, unit = UNITS.find(u => u.id === info.unit);
  return [unit.topics[0] === id && LONG[unit.id] && { type: 'long', unit: unit.id, ask: `**${LONG[unit.id].mn}** _(${LONG[unit.id].en})_`, ok: 'end' }, { type: 'lecture', ask: head, ok: 'end' },
    ...ORDER[id].split(' ').map(c => (/\d/.test(c) ? { type: 'part', n: c - 1, ask: `**${learn[c - 1].mn}** _(${learn[c - 1].en})_`, ok: 'end' } : steps.find(s => s.type === LETTER[c])))].filter(Boolean);
}

const cache = {};
export async function loadTopic(id) {
  const info = TOPICS[id];
  if (!info?.ready) throw new Error(`topic "${id}" is not ready in content/road/`);
  if (!cache[id]) {
    const [problems, mistakes, lesson, lecture, learn] = await Promise.all(['problems', 'mistakes', 'lesson', 'lecture', 'learn'].map(f => import(`./${id}/${f}.js`))), long = (await HARD[id]?.())?.default[id];
    const films = (await FILMS[id]?.())?.[id], pages = learn.default.map((x, i) => ({ ...x, film: films?.[i], clip: CLIP_OF[id]?.[i + 1] }));
    cache[id] = { id, ...info, problems: { ...problems.default, ...long?.problems }, mistakes: { ...mistakes.default, ...long?.mistakes }, lecture: lecture.default.filter(p => !CLIPS[p.clip]?.soon), learn: pages, steps: lesson.default.length, lesson: way(id, info, pages, lesson.default) };
  }
  return cache[id];
}
