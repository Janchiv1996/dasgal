// Talks to the server: accounts, progress, class goal. The only file that knows the server exists.
// Every failure is an Error whose .code is one of: login code email password name used net server
import { SERVER } from '../core/config.js';
import { loadSession, saveSession } from './local.js';

export const online = () => !!SERVER;
const oops = code => Object.assign(new Error(code), { code });

// The first call after a quiet night wakes the database, so the wait is long.
async function call(path, { body, method = body ? 'POST' : 'GET', token, headers } = {}) {
  let res;
  try {
    res = await fetch(SERVER.url + path, {
      method, signal: AbortSignal.timeout(35000), body: body && JSON.stringify(body),
      headers: { apikey: SERVER.key, 'Content-Type': 'application/json', ...(token && { Authorization: 'Bearer ' + token }), ...headers },
    });
  } catch { throw oops('net'); }
  const text = await res.text();
  let data = null; try { data = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
  if (!res.ok) throw Object.assign(oops(data?.error && /^[a-z]+$/.test(data.error) ? data.error : 'server'), { status: res.status });
  return data;
}

/* ---- accounts ---- */
const keep = d => { const s = { id: d.user.id, email: d.user.email, token: d.access_token, refresh: d.refresh_token, until: Date.now() + (d.expires_in - 60) * 1000 }; saveSession(s); return s; };

export async function login(email, password) {
  try { return keep(await call('/auth/v1/token?grant_type=password', { body: { email, password } })); }
  catch (e) { throw e.status === 400 ? oops('login') : e; }
}
// makes the account with the class code, then signs in
export async function join({ email, password, name, code }) {
  await call('/functions/v1/dasgal-account', { body: { action: 'join', email, password, name, code } });
  return login(email, password);
}
// new password with a one-time code from the teacher
export async function reset({ email, password, code }) {
  await call('/functions/v1/dasgal-account', { body: { action: 'reset', email, password, code } });
  return login(email, password);
}
export async function session() {
  const s = loadSession();
  if (!s || s.until > Date.now()) return s;
  try { return keep(await call('/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: s.refresh } })); }
  catch (e) { if (e.code === 'net') return s; saveSession(null); return null; }   // no internet: stay signed in
}
export const logout = () => saveSession(null);

/* ---- progress ---- */
export async function pullState(s) {
  const rows = await call(`/rest/v1/dg_progress?select=state&student=eq.${s.id}`, { token: s.token });
  return rows[0]?.state || null;
}
export const pushState = (s, state) => call('/rest/v1/dg_progress?on_conflict=student', {
  token: s.token, body: { student: s.id, state }, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' } });
export const pushAnswers = (s, list) => call('/rest/v1/dg_answers?on_conflict=id', {
  token: s.token, body: list.map(a => ({ ...a, student: s.id })), headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' } });

/* ---- the class: { teacher, student, class, solved, goal, closed: [units], tasks: [...] }, see server/teacher.sql ---- */
const ask = (s, name, body = {}) => call('/rest/v1/rpc/' + name, { token: s.token, body });
export const myClass = s => ask(s, 'dg_my_class');

/* ---- an error of the site, with or without an account, see server/errors.sql ---- */
export const sendError = (s, error) => call('/rest/v1/rpc/dg_report_error', { token: s && s.until > Date.now() ? s.token : undefined, body: { p: error } });

/* ---- for teachers. The server gives a class only to its own teacher ---- */
export const becomeTeacher = (s, code, name) => ask(s, 'dg_become_teacher', { p_code: code, p_name: name });
export const teacherClasses = s => ask(s, 'dg_teacher_classes');
export const teacherData = (s, cls, days) => ask(s, 'dg_teacher_data', { p_class: cls, p_days: days });
export const setClass = (s, c) => ask(s, 'dg_class_set', { p_class: c.id, p_goal: c.goal, p_closed: c.closed, p_open: c.open });
export const resetCode = (s, student) => ask(s, 'dg_teacher_reset', { p_student: student });
export const addTask = (s, task) => call('/rest/v1/dg_tasks', { token: s.token, body: task, headers: { Prefer: 'return=minimal' } });
export const dropTask = (s, id) => call(`/rest/v1/dg_tasks?id=eq.${id}`, { method: 'DELETE', token: s.token, headers: { Prefer: 'return=minimal' } });
