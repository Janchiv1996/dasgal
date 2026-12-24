// All sounds of the app. Which file is played when: content/sounds.js
//   play('right')        one of the names there
//   note(3)              a tick that gets higher: answers, sliders, typed numbers. 0 to 7
import { prefs } from '../core/prefs.js';
import { log } from '../core/log.js';
import { SETS, BEST } from '../../content/sounds.js';

let ctx = null, out = null, music = null;
const files = {}, ready = {};                          // file name -> its bytes on the way, then the sound itself
const setOf = name => SETS[name] || SETS[BEST];
export const current = () => (SETS[prefs.set] ? prefs.set : BEST);

const load = file => (files[file] ??= fetch('assets/sounds/' + file).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); }).catch(e => { log('no sound', file + ' ' + e.message); return null; }));
const decode = async file => { const bytes = await load(file); if (bytes && ctx && !ready[file]) try { ready[file] = await ctx.decodeAudioData(bytes.slice(0)); } catch (e) { log('no sound', file + ' ' + e.message); } return ready[file]; };
export const prepare = set => Object.values(setOf(set)).filter(Array.isArray).forEach(([file]) => (ctx ? decode(file) : load(file)));

function start() {
  if (!prefs.sound || navigator.userActivation?.hasBeenActive === false) return false;      // before the first click browsers allow no sound
  try {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); out = ctx.createGain(); out.connect(ctx.destination); prepare(prefs.set); }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  } catch { return false; }        // no sound on this device: the app goes on silently
}
async function run([file, loud], speed = 1) {
  const at = performance.now(), sound = ready[file] || await decode(file);
  if (!sound || performance.now() - at > 400) return null;       // too late to belong to the click
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = sound; s.playbackRate.value = speed; g.gain.value = loud; s.connect(g).connect(out); s.start();
  return { stop: () => { g.gain.setTargetAtTime(0, ctx.currentTime, 0.12); s.stop(ctx.currentTime + 0.6); } };
}

const BUZZ = { right: [18], wrong: [40, 50, 40], win: [20, 60, 20, 60, 60], tap: [6], check: [10] };
export function play(name, set = prefs.set) {
  if (prefs.buzz && BUZZ[name]) try { navigator.vibrate?.(BUZZ[name]); } catch { /* not on this device */ }
  if (!start()) return;
  const sound = setOf(set)[name], made = run(sound);
  if (name === 'sad') { hush(); music = made; }
}
export const hush = () => { music?.then(m => m?.stop()); music = null; };        // the sad tune ends when its window is closed
export const note = i => { if (start()) run(setOf(prefs.set).pick, 0.9 + Math.max(0, Math.min(7, i)) * 0.06); };

// every button and link answers a click. Things with a sound of their own carry data-own, others name theirs in data-sound
export const listen = () => {
  prepare(prefs.set);
  document.addEventListener('click', e => { const b = e.target.closest('button, a'); if (b && !b.closest('[data-own]') && !b.classList.contains('off')) play(b.dataset.sound || 'tap'); }, true);
};
