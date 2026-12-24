// The student's progress while the app is open. Screens read store.state and call store.answer().
// Saved on the device at once; sent to the server a moment later, again and again until it arrives.
import * as local from './local.js';
import * as net from './online.js';
import { merge } from '../brain/merge.js';
import { empty, answer, lessonDone, mark, unitPassed } from '../brain/progress.js';
import { log, fail } from '../core/log.js';

// mine: the class with its goal, assignments and closed units (js/brain/tasks.js), null for a guest
export const store = { state: empty(), user: null, mine: null, sending: false };
let timer = 0;

export async function open() {
  store.user = net.online() ? await net.session() : null;
  store.state = { ...empty(), ...local.loadState(store.user?.id) };
  store.mine = store.user && local.loadClass(store.user.id);
  if (store.user) await sync();
  log('open', store.user ? 'account' : 'guest');
}

export async function login(session, bringGuest) {
  const guest = bringGuest && local.loadState(null);
  store.user = session;
  store.state = merge(local.loadState(session.id), guest || null);
  local.saveState(session.id, store.state);
  if (guest) local.clearState(null);
  await sync();
}
export function logout() {
  net.logout();
  store.user = null; store.mine = null;
  store.state = { ...empty(), ...local.loadState(null) };
}

// a: { topic, kind, seed, level, right, mistake, canShow }. Gives back the news to celebrate.
export function record(a, now = Date.now()) {
  const done = answer(store.state, { ...a, at: now });
  store.state = done.state;
  save();
  log('answer', `${a.topic}-${a.kind}-${a.seed} ${a.right ? 'right' : 'wrong:' + a.mistake}`);
  if (store.user) {
    const id = crypto.randomUUID();
    local.saveQueue(store.user.id, [...local.loadQueue(store.user.id),
      { id, topic: a.topic, kind: a.kind, seed: a.seed, correct: a.right, mistake: a.mistake, at: new Date(now).toISOString() }]);
    later();
  }
  return done.news;
}
// the check of a unit is passed: gives back the news to celebrate
export function passUnit(id) { const first = !store.state.stickers['unit:' + id]; store.state = unitPassed(store.state, id, Date.now()); save(); log('unit passed', id); if (store.user) later(); return first ? ['unit'] : []; }
export function finishLesson(topic) { store.state = lessonDone(store.state, topic, Date.now()); save(); if (store.user) later(); }

// remembers the lesson step or practice the student is in, for "continue"
export function remember(topic, step) { store.state = mark(store.state, topic, step, Date.now()); save(); if (store.user) later(4000); }

const save = () => { if (!local.saveState(store.user?.id, store.state)) log('storage blocked'); };
const later = (ms = 1500) => { clearTimeout(timer); timer = setTimeout(sync, ms); };

export async function sync() {
  if (!store.user || store.sending) return;
  store.sending = true;
  try {
    store.user = (await net.session()) || store.user;
    const me = store.user;
    store.mine = await net.myClass(me); local.saveClass(me.id, store.mine);
    if (!store.mine.student) return void log('synced', 'teacher');        // a teacher's own practice stays on the device
    const theirs = await net.pullState(me);
    if (theirs) { store.state = merge(store.state, theirs); save(); }
    await net.pushState(me, store.state);
    const queue = local.loadQueue(me.id);
    if (queue.length) {
      await net.pushAnswers(me, queue);
      const sent = new Set(queue.map(a => a.id));
      local.saveQueue(me.id, local.loadQueue(me.id).filter(a => !sent.has(a.id)));
    }
    if (queue.length) store.mine = await net.myClass(me);      // the class goal with these answers
    log('synced');
  } catch (e) {
    if (e.code === 'net') log('offline'); else fail('js/data/store.js', e);
    later(30000);
  } finally { store.sending = false; }
}
