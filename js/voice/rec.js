// The microphone: records one line, hears when the speech starts and when it has ended.
//   await openMic()                         asks for the microphone once, stays open while the page is open
//   const r = record({ tick, ended })       tick({ loud, said, talking }) many times a second.  said: seconds of speech so far
//   const take = await r.stop()             { blob, type, long, from, to, curve }  or null when nothing was said
let mic = null, ctx = null, ear = null;
const HOP = 0.02;

export async function openMic() {
  if (mic?.active) { if (ctx.state === 'suspended') await ctx.resume(); return; }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw Object.assign(new Error('no microphone here'), { name: 'NoMic' });
  mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } });
  ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') await ctx.resume();
  ear = ctx.createAnalyser(); ear.fftSize = 1024; ctx.createMediaStreamSource(mic).connect(ear);
}
export function closeMic() { mic?.getTracks().forEach(t => t.stop()); ctx?.close().catch(() => {}); mic = ctx = ear = null; }

const loudness = data => { let s = 0; for (const x of data) s += x * x; return Math.sqrt(s / data.length); };
const quietest = list => { const l = [...list].sort((a, b) => a - b); return l[Math.floor(l.length * 0.15)] || 0; };
export const BAR = quiet => Math.max(0.008, quiet * 3);      // louder than this is speech

export function record({ tick, ended, expect, rest = 1.1 }) {
  const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported(t)) || '', m = new MediaRecorder(mic, { ...(type && { mimeType: type }), audioBitsPerSecond: 128000 });
  const bits = [], buf = new Float32Array(1024), heard = []; let said = 0, silent = 0, last = performance.now(), live = true, over = false;
  m.ondataavailable = e => e.data.size && bits.push(e.data);
  const timer = setInterval(() => {
    ear.getFloatTimeDomainData(buf); const loud = loudness(buf), now = performance.now(), dt = (now - last) / 1000; last = now; heard.push(loud); if (heard.length > 400) heard.shift();
    const talking = loud > BAR(Math.min(quietest(heard), 0.02));
    if (talking) { said += dt; silent = 0; } else silent += dt;
    tick({ loud, said, talking });
    // the line has been said and it is quiet: done. A long pause in the middle waits longer
    if (!over && said > 0.35 && silent > (said > expect * 0.7 ? rest : 2.6)) { over = true; ended(); }
  }, 30);
  m.start();
  return { cancel() { live = false; clearInterval(timer); if (m.state !== 'inactive') m.stop(); }, stop: () => new Promise(yes => {
    clearInterval(timer);
    m.onstop = async () => { if (!live) return yes(null); const blob = new Blob(bits, { type: m.mimeType || type }); try { const t = await measure(blob); yes(t && { blob, type: blob.type, ...t }); } catch { yes(null); } };
    if (m.state === 'inactive') m.onstop(); else m.stop();
  }) };
}

// where the speech is in a recording, and how much of it has been said at every moment (curve, one value for each 20 ms)
export async function measure(blob) {
  const sound = await decode(blob), data = sound.getChannelData(0), n = Math.round(sound.sampleRate * HOP), loud = [];
  for (let i = 0; i + n <= data.length; i += n) loud.push(loudness(data.subarray(i, i + n)));
  const bar = BAR(Math.min(quietest(loud), 0.02)), on = loud.map(x => x > bar), first = on.findIndex((x, i) => x && on[i + 1] && on[i + 2]), end = on.length - 1 - [...on].reverse().findIndex((x, i, a) => x && a[i + 1] && a[i + 2]);
  if (first < 0 || end <= first) return null;
  let sum = 0; const curve = on.map((x, i) => (sum += i >= first && i <= end ? (x ? 1 : 0.15) : 0));
  return { from: Math.max(0, first * HOP - 0.12), to: Math.min(sound.duration, (end + 1) * HOP + 0.2), long: (end - first + 1) * HOP, peak: Math.max(...loud), curve: curve.map(x => x / sum) };
}
let player = null; const audio = () => (ctx || (player ??= new (window.AudioContext || window.webkitAudioContext)()));
export const decode = async blob => audio().decodeAudioData(await blob.arrayBuffer());

// plays the speech of a take.  at(k): how much of the line has been said.  Gives { stop, done }
export function hear(take, at) {
  let stopped = false, s = null, end; const done = new Promise(y => { end = y; });
  (async () => {
    const c = audio(); if (c.state === 'suspended') await c.resume(); const [sound, m] = await Promise.all([decode(take.blob), take.curve ? take : measure(take.blob)]);
    if (stopped) return end(false);
    s = c.createBufferSource(); s.buffer = sound; const g = c.createGain(); g.gain.value = Math.min(6, 0.22 / Math.max(0.02, m.peak)); s.connect(g).connect(c.destination); const t0 = c.currentTime; s.start(0, m.from, m.to - m.from);
    const step = () => { if (stopped) return; const t = m.from + c.currentTime - t0; at(m.curve[Math.min(m.curve.length - 1, Math.floor(t / HOP))] || 0); if (t < m.to) requestAnimationFrame(step); else { at(1); end(true); } }; step();
  })().catch(() => end(false));
  return { done, stop() { if (stopped) return; stopped = true; try { s?.stop(); } catch { /* not started yet */ } end(false); } };
}
