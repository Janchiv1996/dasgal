// #voice: the teacher records his voice for the videos, one short line at a time, with the picture beside the words. In English on purpose like #sounds
//   #voice-warm-12     film, line.  The script: content/voice/.  Microphone: js/voice/rec.js.  Recordings: js/voice/keep.js, every try is kept
//   The same page runs beside the chat with Claude (tools/recorder/), there `keep` sends the recordings to Claude
import { h } from '../core/h.js';
import { fail } from '../core/log.js';
import { button, link } from '../ui/bits.js';
import { loadPictures, picture } from '../ui/show.js';
import { FILMS, lines } from '../../content/voice/index.js';
import { say, parts, plain, heavy, relight } from '../voice/say.js';
import { openMic, closeMic, record, hear } from '../voice/rec.js';
import * as here from '../voice/keep.js';

const box = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('voice:' + k)); localStorage.setItem('voice:' + k, JSON.stringify(v)); } catch { return null; } };
const MIC = { NotAllowedError: 'The browser has no permission to use the microphone. Press the lock beside the address, allow the microphone, and press Record again.', NotFoundError: 'No microphone was found. Connect one, and press Record again.', NotReadableError: 'Another program is using the microphone. Close it, and press Record again.', NoMic: 'This browser cannot record. Open the page in Chrome.' };

export async function render({ args, keep = here }) {
  await loadPictures(); const tries = {}, picks = box('picks') || {}; try { for (const t of (await keep.all()).sort((a, b) => a.n - b.n)) (tries[t.id] ??= []).push(t); } catch (e) { fail('js/voice/keep.js', e); }
  const takes = new Proxy({}, { get: (_, id) => tries[id]?.find(t => t.n === picks[id]) || tries[id]?.at(-1) }), chosen = () => Object.keys(tries).map(id => takes[id]);      // the try in use: the last one, or the one he picked
  const own = box('words') || {}, film = FILMS.find(f => f.id === args[0]) || FILMS[0], all = lines(film).map(x => ({ ...x, text: own[x.id] || x.text })), page = h('div.voice', { 'data-own': true });
  let i = Math.max(0, Math.min(all.length - 1, (Number(args[1]) || 1 + Math.max(0, all.findIndex(x => !takes[x.id]))) - 1)), mode = 'idle', rec = null, playing = null, auto = box('auto') === true, wash = true, shot, words, timer = 0;

  const stage = h('div.voice-stage'), text = h('div.voice-line'), level = h('i'), status = h('p.voice-status', { role: 'status' }), map = h('div.voice-map'), tried = h('div.voice-tries'), keys = h('div.voice-keys'), count = h('b'), main = button('', press, 'voice-main');
  const pace = () => { const t = chosen().filter(x => x.long > 0.5); return t.length ? t.reduce((s, x) => s + heavy(x.text), 0) / t.reduce((s, x) => s + x.long, 0) : 13; };      // letters in a second, his own speed
  const before = () => (film.id === 'short' ? [] : all.slice(0, i).filter(x => x.scene === all[i].scene).flatMap(x => parts(x.text)));
  const show = k => { const { on, seen } = words.at(k); shot.light(on, [...before(), ...seen]); };
  const tell = (s, how = '') => { status.textContent = s; status.className = 'voice-status ' + how; };

  function draw(note) {
    const x = all[i], take = takes[x.id], scene = film.scenes[x.scene]; if (!shot || shot.name !== x.pic || shot.scene !== x.scene) { shot = Object.assign(picture(x.pic), { name: x.pic, scene: x.scene }); stage.replaceChildren(shot.el, h('span.voice-scene', `${x.scene + 1}. ${scene.name}`)); }
    words = say(x.text); text.replaceChildren(words.el); show(mode === 'done' ? 1 : 0);
    try { history.replaceState(null, '', `#voice-${film.id}-${i + 1}`); } catch { /* not in a frame */ } count.textContent = `${all.filter(a => takes[a.id]).length} of ${all.length} recorded`;
    map.replaceChildren(...film.scenes.map((s, n) => h('section' + (n === x.scene ? '.now' : ''), h('header', h('span', `${n + 1}. ${s.name}`), h('button.plain', { type: 'button', onclick: () => playScene(n) }, 'Play')), h('div', all.map((a, j) => a.scene === n && h('button' + (takes[a.id] ? '.has' : ''), { type: 'button', 'aria-current': j === i ? 'true' : null, 'aria-label': `Line ${j + 1}: ${plain(a.text)}`, title: plain(a.text), onclick: () => go(j) }, String(a.id.split('-')[2])))))));
    const list = tries[x.id] || []; tried.replaceChildren(...(list.length > 1 ? [h('span', 'Tries'), ...list.map(t => h('button', { type: 'button', 'aria-pressed': String(t === take), onclick: () => { picks[x.id] = t.n; box('picks', picks); keep.picked?.(picks); go(i); listen(); } }, String(t.n)))] : []), take && keep.cleaned?.(take) ? h('button', { type: 'button', 'aria-pressed': String(wash), onclick: () => { wash = !wash; go(i); listen(); } }, wash ? 'Cleaned' : 'As recorded') : '');
    look(); if (note !== undefined) return note && tell(...[note].flat()); tell(take ? `Recorded, ${take.long.toFixed(1)} s. Space goes on, R records it again.` : 'Press Record and read the line aloud.', take ? 'good' : '');
  }
  function look() {
    const take = takes[all[i].id], on = mode === 'rec', name = on ? 'Stop' : mode === 'busy' ? 'Saving' : take ? (i + 1 < all.length ? 'Next line' : 'Finished') : 'Record';
    page.dataset.mode = mode; main.replaceChildren(name, h('kbd', 'Space')); main.className = 'btn voice-main' + (on ? ' on' : take ? '' : ' red-btn');
    keys.replaceChildren(h('button.plain', { type: 'button', disabled: i === 0, onclick: () => go(i - 1) }, '← Back'), button(['Again', h('kbd', 'R')], again, 'second'), main, button([take ? 'Listen' : 'Preview', h('kbd', 'P')], listen, 'second'), h('button.plain', { type: 'button', disabled: i + 1 >= all.length, onclick: () => go(i + 1) }, 'Forward →'));
  }
  const quiet = () => { clearTimeout(timer); playing?.stop(); playing = null; rec?.cancel(); rec = null; level.style.width = '0'; };
  function go(j) { quiet(); mode = 'idle'; i = Math.max(0, Math.min(all.length - 1, j)); draw(); }

  async function start() {
    quiet(); mode = 'busy'; look(); tell('Opening the microphone');
    try { await openMic(); } catch (e) { mode = 'idle'; draw([keep.mic?.[e.name] || MIC[e.name] || 'The microphone did not open. Press Record again.', 'bad']); return; }
    const x = all[i], expect = heavy(x.text) / pace(); mode = 'rec'; look(); show(0); tell('Talk now. It stops by itself when you go quiet.', 'live');
    rec = record({ expect, ended: stop, tick: ({ loud, said, talking }) => { level.style.width = Math.min(100, Math.sqrt(loud) * 160) + '%'; if (talking) show(Math.min(1, said / expect)); } });
  }
  async function stop() {
    if (mode !== 'rec') return; const r = rec; rec = null; mode = 'busy'; look(); level.style.width = '0'; const got = await r.stop();
    if (!got) { mode = 'idle'; return draw(['Nothing was heard. Check that the right microphone is chosen, and press Record again.', 'bad']); }
    const { curve, ...take } = got, x = all[i], list = tries[x.id] ??= [], made = { id: x.id, n: (list.at(-1)?.n || 0) + 1, text: plain(x.text), ...take, at: new Date().toISOString() }; list.push(made); delete picks[x.id]; box('picks', picks);
    try { await keep.put(made); } catch (e) { fail('js/voice/keep.js', e); mode = 'done'; return draw(['The browser could not keep this recording. Free some space on the device, and record it again.', 'bad']); }
    mode = 'done'; const weak = got.peak < 0.03; draw(weak ? [`Recorded, but very quiet. Come closer to the microphone, and press R.`, 'bad'] : undefined);
    if (auto && !weak) { const next = all.findIndex((a, j) => j > i && !takes[a.id]); if (next > 0) timer = setTimeout(() => { go(next); start(); }, 700); }
  }
  function press() { if (mode === 'busy') return; if (mode === 'rec') return stop(); if (!takes[all[i].id]) return start(); if (i + 1 < all.length) { go(i + 1); if (!takes[all[i].id]) start(); } else tell('That was the last line. Press «Save all as one file».', 'good'); }
  function again() { if (mode !== 'busy') start(); }

  // the line with his voice, or without a voice at his usual speed
  function playLine() {
    const x = all[i], take = takes[x.id]; const washed = wash && take && keep.cleaned?.(take); if (take) return (washed ? fetch(washed).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); }) : keep.sound(take)).then(blob => (mode === 'play' ? (playing = hear({ ...take, blob }, show)).done : false)).catch(e => { fail('js/voice/keep.js', e); mode = 'idle'; draw(['This recording could not be opened. Check the internet, and press Listen again.', 'bad']); return false; });
    const long = heavy(x.text) / pace() * 1000, t0 = performance.now(); let off = false; return new Promise(yes => { playing = { stop() { off = true; yes(false); } }; const step = () => { if (off) return; const k = (performance.now() - t0) / long; show(Math.min(1, k)); if (k < 1.1) requestAnimationFrame(step); else yes(true); }; step(); });
  }
  async function listen() { if (mode === 'busy') return; if (mode === 'play') return go(i); quiet(); mode = 'play'; look(); tell('Playing'); if (await playLine()) { mode = 'idle'; draw(); show(1); } }
  async function playScene(n) {
    quiet(); i = all.findIndex(a => a.scene === n); mode = 'play';
    for (;;) { draw(['Playing the scene. Space stops it.']); if (!await playLine()) return; if (i + 1 >= all.length || all[i + 1].scene !== n) break; await new Promise(y => setTimeout(y, 260)); if (mode !== 'play') return; i++; }
    mode = 'idle'; draw(); show(1);
  }
  function change() {
    quiet(); mode = 'idle'; const x = all[i], field = h('textarea', { rows: 3, lang: 'mn', 'aria-label': 'The words of this line', value: plain(x.text) }), first = lines(film)[i].text;
    const keep = t => { x.text = t; if (t === first) delete own[x.id]; else own[x.id] = t; box('words', own); shot = null; draw(); };
    text.replaceChildren(field, h('div.row', button('Keep', () => field.value.trim() && keep(relight(x.text, field.value.trim()))), button('Original words', () => keep(first), 'second'))); field.focus();
  }
  async function save() {
    const list = chosen(); if (!list.length) return tell('Nothing is recorded yet.');
    const a = h('a', { href: URL.createObjectURL(await keep.pack(list)), download: 'scienceexp-voice.zip' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); tell(`Saved ${list.length} recordings in scienceexp-voice.zip. Attach that file in the chat with Claude.`, 'good');
  }

  const onKey = e => { if (e.target.closest?.('textarea, input') || e.ctrlKey || e.metaKey || e.altKey) return; const f = { Space: () => (mode === 'play' ? go(i) : press()), KeyR: again, KeyP: listen, ArrowLeft: () => go(i - 1), ArrowRight: () => go(i + 1) }[e.code]; if (f) { e.preventDefault(); if (!e.repeat) f(); } };
  addEventListener('keydown', onKey); addEventListener('hashchange', () => { removeEventListener('keydown', onKey); quiet(); closeMic(); }, { once: true });

  page.append(h('header.voice-top', !keep.beside && link('×', '#teacher', 'voice-x'), h('div.pills', FILMS.map(f => h('button', { type: 'button', 'aria-pressed': String(f === film), onclick: () => { location.hash = 'voice-' + f.id; } }, f.name))), count, keep.beside || button('Save all as one file', save, 'second')),
    stage, text, h('div.voice-level', level), status, tried, keys,
    h('div.voice-more', h('label', h('input', { type: 'checkbox', checked: auto, onchange: e => { auto = e.target.checked; box('auto', auto); } }), 'Keep going by itself'), h('button.plain', { type: 'button', onclick: change }, 'Change the words')), map);
  draw(); return page;
}
