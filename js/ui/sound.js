// All sounds of the app, made here by the browser itself: no sound files.
//   play('right')        one of SOUNDS
//   note(3)              the 4th note of the scale: answers and sliders play like keys, higher = further
import { prefs } from '../core/prefs.js';

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];      // C D E G A C D E: any two sound good together
let ctx = null, out = null;

function ready() {
  if (!prefs.sound) return false;
  try {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  } catch { return false; }        // no sound on this device: the app goes on silently
}

// one struck note, like a marimba: a pure tone and a short bright one on top. at: seconds from now
function hit(freq, at = 0, { loud = 0.3, long = 0.35, bright = 0.25, to } = {}) {
  const t = ctx.currentTime + at;
  for (const [f, v, l] of [[freq, loud, long], [freq * 4, loud * bright, long * 0.3]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to * (f / freq), t + long * 0.7);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + l);
    o.connect(g).connect(out); o.start(t); o.stop(t + l + 0.05);
  }
}

const SOUNDS = {
  tap: () => hit(330, 0, { loud: 0.16, long: 0.09, bright: 0.5, to: 220 }),
  open: () => { hit(392, 0, { loud: 0.14, long: 0.16 }); hit(587.33, 0.06, { loud: 0.14, long: 0.2 }); },
  close: () => { hit(587.33, 0, { loud: 0.12, long: 0.14 }); hit(392, 0.06, { loud: 0.12, long: 0.18 }); },
  right: () => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => hit(f, i * 0.075, { loud: 0.26, long: i === 3 ? 0.75 : 0.35 })),
  wrong: () => { hit(233.08, 0, { loud: 0.3, long: 0.3, bright: 0.08 }); hit(196, 0.14, { loud: 0.3, long: 0.45, bright: 0.08 }); },
  step: () => hit(783.99, 0, { loud: 0.07, long: 0.22 }),
  win: () => { [392, 523.25, 659.25, 783.99, 659.25, 783.99, 1046.5].forEach((f, i) => hit(f, i * 0.1, { loud: 0.24, long: i === 6 ? 1.2 : 0.4 })); [523.25, 659.25].forEach(f => hit(f, 0.6, { loud: 0.14, long: 1.2 })); },
};
const BUZZ = { right: [18], wrong: [40, 50, 40], win: [20, 60, 20, 60, 60], tap: [6] };

export function play(name) {
  if (prefs.buzz && BUZZ[name]) try { navigator.vibrate?.(BUZZ[name]); } catch { /* not on this device */ }
  if (ready()) SOUNDS[name]();
}
export const note = i => { if (ready()) hit(SCALE[Math.max(0, Math.min(SCALE.length - 1, Math.round(i)))], 0, { loud: 0.2, long: 0.28 }); };

// every button and link answers a click. Things with a sound of their own carry data-own
export const listen = () => document.addEventListener('click', e => { const b = e.target.closest('button, a'); if (b && !b.closest('[data-own]') && !b.classList.contains('off')) play('tap'); }, true);
