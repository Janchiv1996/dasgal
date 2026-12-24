// Numbers of the teacher page, made from what the server gives for one class (server/teacher.sql, dg_teacher_data).
import { SCORE } from '../core/config.js';
import { taskState } from './tasks.js';

const DAY = 86400000;
export const percent = (a, b) => (b ? Math.round(a / b * 100) : null);
export const stateOf = s => ({ topics: s.topics || {}, stickers: s.stickers || {}, lessons: s.lessons || {}, mistakes: s.mistakes || {}, place: s.place || null });
export const finished = s => Object.keys(s.stickers || {}).filter(k => !k.includes(':')).length;
export const daysAgo = (iso, now) => (iso ? Math.floor((now - Date.parse(iso)) / DAY) : null);

export function totals(data) {
  const list = data.students, solved = list.reduce((n, s) => n + s.solved, 0), correct = list.reduce((n, s) => n + s.correct, 0);
  return { students: list.length, active: list.filter(s => s.solved > 0).length, solved, correct, right: percent(correct, solved), topics: list.length ? list.reduce((n, s) => n + finished(s), 0) / list.length : 0 };
}
// one entry for every day, also the empty ones. today: 'YYYY-MM-DD'
export function everyDay(days, count, today) {
  const by = Object.fromEntries(days.map(d => [d.day, d])), end = Date.parse(today + 'T00:00:00Z'), first = count || Math.min(60, days.length ? Math.round((end - Date.parse(days[0].day + 'T00:00:00Z')) / DAY) + 1 : 7);
  return Array.from({ length: Math.max(7, first) }, (_, i) => { const day = new Date(end - (Math.max(7, first) - 1 - i) * DAY).toISOString().slice(0, 10); return by[day] || { day, solved: 0, correct: 0, students: 0 }; });
}
// who needs the teacher: [{ student, why: 'late' | 'stuck' | 'wrong' | 'quiet', topic, n }], the most urgent first
export function attention(data, now) {
  const out = [];
  for (const s of data.students) {
    const st = stateOf(s), late = data.tasks.filter(t => (!t.students || t.students.includes(s.id)) && Date.parse(t.due) < now).map(t => taskState(t, st, now)).find(t => !t.done);
    const stuck = Object.entries(st.topics).find(([, t]) => !t.done && t.tries >= 12 && t.right / t.tries < 0.5);
    if (late) out.push({ student: s, why: 'late', topic: late.left[0], n: late.left.length });
    else if (stuck) out.push({ student: s, why: 'stuck', topic: stuck[0], n: stuck[1].tries });
    else if (s.solved >= 10 && s.correct / s.solved < 0.5) out.push({ student: s, why: 'wrong', n: percent(s.correct, s.solved) });
    else if (!s.solved) out.push({ student: s, why: 'quiet', n: daysAgo(s.last, now) });
  }
  const order = { late: 0, stuck: 1, wrong: 2, quiet: 3 }; return out.sort((a, b) => order[a.why] - order[b.why]);
}
// the step of a colour for a score: 0 not started, 1 to 4
export const shade = (s, topic) => { const t = s.topics?.[topic]; if (!t?.tries) return 0; return t.score >= 100 || s.stickers?.['full:' + topic] ? 4 : t.score >= SCORE.done || s.stickers?.[topic] ? 3 : t.score >= 40 ? 2 : 1; };
export const progressOf = (task, students, now) => { const who = students.filter(s => !task.students || task.students.includes(s.id)), rows = who.map(s => ({ student: s, ...taskState(task, stateOf(s), now) })); return { who, done: rows.filter(r => r.done), open: rows.filter(r => !r.done) }; };
