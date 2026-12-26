// Every error goes to the server by itself, nobody has to copy anything. The table: server/errors.sql
//   watch()        starts listening: broken code, files that did not load
//   tell(note)     the student's own words, from the window "Алдаа мэдээлэх"
// Without internet an error waits on the device. The same error is sent once and then only counted.
import { ERRORS } from '../core/config.js';
import { onFail, fail, facts, log } from '../core/log.js';
import { sendError } from './online.js';
import { loadErrors, saveErrors, loadSession } from './local.js';

const seen = new Map(); let sent = 0, busy = false, timer = 0;

function keep(item) {
  if (!ERRORS.send) return;
  const key = [item.kind, item.message, item.files, item.note].join('|'), times = (seen.get(key) || 0) + 1; seen.set(key, times);
  if (item.kind !== 'note' && (++sent > ERRORS.perVisit || ![1, 5, 25].includes(times))) return;      // an error in a loop is told at the 1st, 5th and 25th time
  saveErrors([...loadErrors(), { ...item, times: times === 5 ? 4 : times === 25 ? 20 : 1 }]); send();
}
async function send() {
  if (busy) return; busy = true; clearTimeout(timer);
  try { for (let list = loadErrors(); list.length; list = loadErrors()) { try { await sendError(loadSession(), list[0]); } catch (e) { if (e.code === 'net' || e.status >= 500) throw e; } saveErrors(loadErrors().slice(1)); } }      // a refused one is dropped
  catch { log('errors wait'); timer = setTimeout(send, 60000); }
  finally { busy = false; }
}

export function watch() {
  onFail((kind, e) => { if (e.message !== 'net') keep({ ...facts(), kind, message: e.message, files: e.files.join('  ') }); });
  addEventListener('error', e => {                       // a picture, clip or style that did not load
    const el = e.target, url = el instanceof Element && (el.src || el.href); if (!url || !navigator.onLine || !url.startsWith(location.origin)) return;
    fail('index.html', 'did not load: ' + url, 'file');
  }, true);
  addEventListener('online', send); if (ERRORS.send && loadErrors().length) send();
}
export const tell = note => keep({ ...facts(), kind: 'note', message: '', note });
