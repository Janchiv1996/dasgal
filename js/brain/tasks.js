// Assignments from the teacher and what is closed because of them. No page, no server: data in, answer out.
//   mine: what the server says about this student: { teacher, class, closed: [unit ids], tasks: [{ id, topics, target, due, lock }] }
//   lock: 'no'   'late' = other topics close when the day has passed   'now' = other topics are closed until it is done
import { SCORE } from '../core/config.js';
import { topicOf } from './progress.js';

const DAY = 86400000;
// 80 points count for good even when the score falls later, so do 100
export const reached = (topic, target, state) => topicOf(state, topic).score >= target || !!state.stickers?.['full:' + topic] || (target <= SCORE.done && !!state.stickers?.[topic]);
export function taskState(task, state, now) {
  const left = task.topics.filter(t => !reached(t, task.target, state)), due = Date.parse(task.due);
  return { ...task, left, done: !left.length, late: now > due, days: Math.max(0, Math.ceil((due - now) / DAY)) };
}
export const tasksOf = (mine, state, now) => (mine?.tasks || []).map(t => taskState(t, state, now));
// the assignments that keep other topics closed right now
export const holding = (mine, state, now) => (mine?.teacher ? [] : tasksOf(mine, state, now).filter(t => !t.done && (t.lock === 'now' || (t.lock === 'late' && t.late))));
// why a topic of a unit is closed: 'task', 'unit' or null. topic null: the check of the unit
export function closedBy(mine, state, now, topic, unit) {
  if (!mine || mine.teacher) return null;
  if (topic && (mine.tasks || []).some(t => t.topics.includes(topic))) return null;       // an assigned topic is always open
  if (holding(mine, state, now).length) return 'task';
  return (mine.closed || []).includes(unit) ? 'unit' : null;
}
