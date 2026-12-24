// Puts the two roadmaps together. The topics themselves are listed in content/road/chem.js and content/road/bio.js
// A topic lives in content/<id>/ : problems.js, mistakes.js, lesson.js
import chem from './road/chem.js';
import bio from './road/bio.js';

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
    const [problems, mistakes, lesson] = await Promise.all([import(`./${id}/problems.js`), import(`./${id}/mistakes.js`), import(`./${id}/lesson.js`)]);
    cache[id] = { id, ...info, problems: problems.default, mistakes: mistakes.default, lesson: lesson.default };
  }
  return cache[id];
}
