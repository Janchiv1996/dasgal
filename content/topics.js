// Puts the two roadmaps together. The topics themselves are listed in content/road/chem.js and content/road/bio.js
// A topic lives in content/<id>/ : problems.js, mistakes.js, lesson.js, lecture.js, learn.js. Its long problems are in content/hard/
import chem from './road/chem.js';
import bio from './road/bio.js';
import { HARD } from './hard/index.js';
import { CLIPS } from './clips.js';

// units in order: { id, subject, mn, en, grade, topics: [ids] }
export const UNITS = [['chem', chem], ['bio', bio]].flatMap(([subject, units]) => units.map(u => ({ ...u, subject, topics: Object.keys(u.topics) })));
// id -> { mn, en, art, question, unit, subject, ready }
export const TOPICS = Object.fromEntries([['chem', chem], ['bio', bio]].flatMap(([subject, units]) => units.flatMap(u =>
  Object.entries(u.topics).map(([id, t]) => [id, { ...t, unit: u.id, subject, ready: !t.soon }]))));
export const unitsOf = subject => UNITS.filter(u => u.subject === subject);
export const readyIn = subject => unitsOf(subject).flatMap(u => u.topics).filter(id => TOPICS[id].ready);

const cache = {};
export async function loadTopic(id) {
  const info = TOPICS[id];
  if (!info?.ready) throw new Error(`topic "${id}" is not ready in content/road/`);
  if (!cache[id]) {
    const [problems, mistakes, lesson, lecture, learn] = await Promise.all(['problems', 'mistakes', 'lesson', 'lecture', 'learn'].map(f => import(`./${id}/${f}.js`))), long = (await HARD[id]?.())?.default[id];
    cache[id] = { id, ...info, problems: { ...problems.default, ...long?.problems }, mistakes: { ...mistakes.default, ...long?.mistakes }, lecture: lecture.default.filter(p => !CLIPS[p.clip]?.soon), learn: learn.default, lesson: [{ type: 'lecture', ask: `**${info.mn}** _(${info.en})_`, ok: 'end' }, ...(learn.default.length ? [{ type: 'learn', ask: `**${info.mn}** _(${info.en})_`, ok: 'end' }] : []), ...lesson.default] };
  }
  return cache[id];
}
