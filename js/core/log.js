// Remembers the last things that happened. An error goes to whoever listens (js/data/errors.js sends it to the server) with the files to open,
// so a fix never needs the whole app.
import { VERSION, SERVER } from './config.js';

const events = [];
let last = null;       // the last error
let listener = null;
const now = {};        // where the student is: screen, topic, problem

export const at = info => Object.assign(now, info);
export const getEvents = () => [...events];

export function log(what, data) {
  events.push({ t: new Date().toISOString().slice(11, 19), what, data });
  if (events.length > 60) events.shift();
}

export const onFail = fn => { listener = fn; };
// where: the file that caught it, e.g. 'js/screens/practice.js'. kind: error, file (did not load), slow (a page did not open)
export function fail(where, error, kind = 'error') {
  last = { where, message: String(error?.message || error).replace(/https?:\/\/[^ ]*?\/(?=(?:js|content|css|assets)\/)/g, '') + (error?.status ? ' ' + error.status : ''), files: filesFrom(error?.stack, where) };
  log('ERROR ' + where, last.message);
  console.error('[dasgal]', where, error);
  try { listener?.(kind, last); } catch { /* an error about an error helps nobody */ }
  return last;
}

// the app's own files named in the error, deepest first
export function filesFrom(stack, where) {
  const found = [...String(stack || '').matchAll(/((?:js|content)\/[\w\/-]+\.js)(?:\?[^:)]*)?:(\d+)/g)].map(m => m[1] + ':' + m[2]);
  const list = [...new Set(found)].slice(0, 4);
  return list.length ? list : [where];
}

// content files behind the problem on screen
export function contentFiles(problem) {
  const [topic] = String(problem || '').split('-');
  return topic ? [`content/${topic}/problems.js`, `content/${topic}/mistakes.js`] : [];
}

const steps = n => events.slice(-n).map(e => e.what + (e.data === undefined ? '' : '=' + JSON.stringify(e.data).slice(0, 60))).join(' > ');
// what goes to the server with an error or with a student's words
export const facts = () => ({ version: VERSION, place: now.problem ? '#practice-' + now.problem : globalThis.location?.hash || '#home', steps: steps(12), device: `${globalThis.navigator?.userAgent || '?'}`.slice(0, 180) + ` ${globalThis.innerWidth}x${globalThis.innerHeight}`, files: contentFiles(now.problem).join('  ') || `js/screens/${now.screen || 'home'}.js` });

// the same as text, for the page #debug
export function report(note = '') {
  const lines = ['SCIENCEEXP REPORT', 'version ' + VERSION + (SERVER ? ' online' : ' this device only')];
  lines.push('screen ' + (now.screen || '?') + (now.problem ? '   problem #practice-' + now.problem : ''));
  if (note) lines.push('note ' + note);
  if (last) lines.push('error ' + last.message, 'open ' + last.files.join('  '));
  else lines.push('open js/screens/' + (now.screen || 'home') + '.js  ' + contentFiles(now.problem).join('  '));
  lines.push('last steps ' + steps(8));
  return lines.join('\n');
}
