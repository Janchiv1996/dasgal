// The recorder beside the chat: every try goes to this page's private storage, where Claude reads it. A copy stays in the browser until it has arrived.
//   takes/<line>_<try>  what was said and where the speech is    sound/<line>_<try>.<part>  the sound itself, in parts
import * as here from '../../js/voice/keep.js';
import { h } from '../../js/core/h.js';

const PART = 180000, wait = ms => new Promise(go => setTimeout(go, ms)), key = t => `${t.id}_${t.n}`;
let db = null, sent = new Set(), queue = [], busy = false, clean = {};
export const beside = h('span.voice-sent', { role: 'status' }), mic = {
  NotAllowedError: 'If Claude asked for the microphone, press Allow. The page opens again, then press Record once more. If nothing was asked, open this chat on claude.ai in Chrome on a computer: the phone app does not give pages the microphone.' };
const tell = (text, how = '') => { beside.textContent = text; beside.className = 'voice-sent ' + how; };
const state = () => (!db ? tell('Kept in this browser only', 'bad') : queue.length ? tell(`Sending ${queue.length} to Claude`) : tell(sent.size ? 'Everything is with Claude' : 'Goes straight to Claude', sent.size ? 'ok' : ''));

export async function open() {
  tell('Connecting'); const use = globalThis.claude?.use;
  db = use ? await Promise.race([use('db').catch(() => null), wait(20000).then(() => null)]) : null;
  try { const list = await (await fetch('clean/list.json')).json(); clean = list.files || {}; } catch { /* nothing cleaned yet */ }
  state();
}
export async function all() {
  let mine = [], there = []; try { mine = await here.all(); } catch { /* the browser keeps nothing */ }
  if (db) try { const got = await Promise.race([db.collection('takes').limit(1000).get(), wait(12000).then(() => { throw new Error('slow'); })]); there = got.docs.map(d => ({ ...d.data() })); } catch { tell('Claude’s storage did not answer', 'bad'); }
  sent = new Set(there.map(key)); const local = new Map(mine.map(t => [key(t), t])); queue = mine.filter(t => !sent.has(key(t))); state(); send();
  return [...there.map(t => ({ ...t, blob: local.get(key(t))?.blob })), ...queue];
}
export async function put(t) { let kept = false; try { await here.put(t); kept = true; } catch { /* no room in the browser: it still goes to Claude */ } if (!db && !kept) throw new Error('no place to keep it'); queue.push(t); state(); send(); }

const text = blob => new Promise((yes, no) => { const r = new FileReader(); r.onload = () => yes(r.result.slice(r.result.indexOf(',') + 1)); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
async function send() {
  if (busy || !db) return; busy = true; let tries = 0;
  while (queue.length) {
    const t = queue[0];
    try {
      const { blob, ...about } = t, all = await text(blob), parts = Math.ceil(all.length / PART);
      for (let i = 0; i < parts; i++) await db.doc(`sound/${key(t)}.${i}`).set({ of: key(t), part: i, data: all.slice(i * PART, (i + 1) * PART) });
      await db.doc('takes/' + key(t)).set({ ...about, parts, size: blob.size }); sent.add(key(t)); queue.shift(); tries = 0; state();
    } catch (e) {
      if (e?.code === 'quota_exceeded') { tell('The storage is full. Tell Claude.', 'bad'); break; }
      if (++tries > 5) { tell('Not sent. It is kept in this browser and goes when the page is opened again.', 'bad'); break; }
      tell('Trying to send again', 'bad'); await wait(1500 * tries);
    }
  }
  busy = false;
}
export async function sound(t) {
  if (t.blob) return t.blob; if (!db) throw new Error('no storage');
  let all = ''; for (let i = 0; i < t.parts; i++) { const d = await db.doc(`sound/${key(t)}.${i}`).get(); if (!d.exists) throw new Error('a part is missing'); all += d.data().data; }
  const bytes = Uint8Array.from(atob(all), c => c.charCodeAt(0)); return (t.blob = new Blob([bytes], { type: t.type }));
}
export const cleaned = t => clean[key(t)] && 'clean/' + clean[key(t)];      // the sound after Claude's work on it, js/screens/voice.js plays it
export const picked = picks => db?.doc('state/picks').set({ picks }).catch(() => {});
