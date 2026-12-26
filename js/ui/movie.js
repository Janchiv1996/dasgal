// A film with subtitles: pictures, 3D clips and drawings change while the words under them say what is seen. No sound is needed.
//   movie(lines, { done })          el.start()   lines: scripts from content/movies/ and content/voice/
//   filmOf(topic, i, example)       the lines for page i of the explanation part: its own script, or one made from the text of the page, then the example
// A line: { pic | photo | clip | board | ex, text }. [words|part] in the text lights a part of the picture. How it looks: css/movie.css
import { h, add } from '../core/h.js';
import { rich, plain, cut } from '../core/rich.js';
import { calm } from '../core/prefs.js';
import { CLIPS } from '../../content/clips.js';
import { SYMBOLS } from '../../content/symbols.js';
import { PHOTOS } from '../../content/photos.js';
import { picture, loadPictures } from './show.js';
import { scene, tween } from './scenes.js';
import { icon, picturesOf } from './film.js';
import { myTurn } from './turn.js';
import { camera } from './camera.js';
import { T } from '../../content/text.js';

const M = T.movie, bare = text => plain(cut(text).map(c => c[0]).join('')), read = text => 1300 + Math.min(8200, bare(text).length * 62);      // how long a line stays, ms
const clipLines = id => CLIPS[id].say.map(([at, text]) => ({ clip: id, at, text }));
export const scriptLines = list => list.flatMap(x => (Array.isArray(x) ? [{ [x[0].startsWith('photo:') ? 'photo' : 'pic']: x[0].replace('photo:', ''), text: x[1] }] : x.clip ? clipLines(x.clip) : x.lines ? x.lines.map(l => ({ pic: x.pic, text: l })) : [x]));

export function filmOf(topic, i, example, last) {      // last: the answer in words, when the steps do not say it
  const idea = topic.learn[i], big = [idea.big || []].flat(), keys = (idea.keys || []).map(k => (Array.isArray(k) ? k : [k, ...(SYMBOLS[k] || [])])), out = [];
  if (idea.film) out.push(...scriptLines(idea.film));
  else {
    const board = { show: idea.show || topic.art, big, keys: keys.map(k => [k[0], k[1]]) };
    if (idea.clip) out.push(...clipLines(idea.clip));
    out.push(...idea.say.map((text, n) => ({ board, text, show: idea.shows?.[n] })), ...keys.map((k, n) => ({ board, key: n, text: `${k[0]}: ${k[1]}${k[3] ? ', ' + k[3] : ''}.` })));
  }
  if (example) out.push({ ex: example, step: 0, text: T.learn.example + '.', time: read(example.ask + (example.given || '')) }, ...example.steps.map((s, n) => ({ ex: example, step: n + 1, text: `${n + 1}. ${s.mn}.`, time: read(s.mn + s.text) })), ...(last ? [{ ex: example, step: example.steps.length + 1, text: `${T.learn.answer}${last}.` }] : []));
  return out;
}
const same = (a, b) => a && b && ['pic', 'photo', 'clip', 'board', 'ex'].every(k => a[k] === b[k]);
const timeOf = l => l.time || read(l.text);
const lengthOf = s => (s[0].clip ? Math.max((CLIPS[s[0].clip].long || 9) * 1000, 0) + 500 : s.reduce((n, l) => n + timeOf(l), 0));
const clock = ms => `${Math.floor(ms / 60000)}:${String(Math.round(ms / 1000) % 60).padStart(2, '0')}`;

// what stands on the screen for one scene: { el, line(l, seen), video }
const STAGE = {
  pic(l) { const pic = picture(l.pic); return { el: pic.el, pic, svg: pic.el.firstChild }; },
  clip(l) { const c = CLIPS[l.clip], v = h('video', { src: `assets/clips/${c.file || l.clip}.mp4`, poster: `assets/clips/${c.file || l.clip}.jpg`, playsinline: true, preload: 'auto' }); v.muted = true; return { el: v, video: v }; },
  photo(l) { const p = PHOTOS[l.photo]; return { el: h('figure.movie-photo.' + p.fit, h('img', { src: `assets/photos/${l.photo}.webp`, alt: p.mn, style: { 'object-position': `50% ${p.at ?? 50}%` } }), h('figcaption', `${p.by}, ${p.license}`)) }; },
  board({ board: b }) {
    const rows = b.keys.map(([sign, name]) => h('div', h('b', rich(sign)), h('span', name))), pic = h('div.board-pic', scene(b.show));
    return { el: h('div.board' + (b.big.length || rows.length ? '' : '.alone'), pic, h('div.board-words', b.big.map(x => h('p.board-big', rich(x))), rows.length > 0 && h('div.board-keys', rows))), line(l) { if (l.show) { tween(pic, this.was || b.show, l.show, calm() ? 0 : 900); this.was = l.show; } rows.forEach((r, i) => { if (i === l.key) r.classList.add('on'); r.classList.toggle('now', i === l.key); }); } };
  },
  ex({ ex: p }) {
    const rows = p.steps.map((s, i) => h('li', h('i', i + 1), h('span', rich(s.text)))), pics = picturesOf(p), pic = pics && h('div.board-pic', h('div'));
    if (pics) tween(pic.firstChild, pics[0], pics[0], 0);
    return { el: h('div.board.ex', h('div.board-words', h('p.ex-ask', rich(p.ask)), p.given && h('p.ex-given', rich(p.given)), h('ol', rows), h('p.ex-answer')), pic), line(l) {
      if (l.step > rows.length) this.el.querySelector('.ex-answer').replaceChildren(...rich(l.text)); rows.forEach((r, i) => { r.classList.toggle('on', i < l.step); r.classList.toggle('now', i === l.step - 1); });
      if (pics) { const at = k => pics[Math.min(k, pics.length - 1)]; tween(pic.firstChild, at(Math.max(0, l.step - 1)), at(l.step), calm() ? 0 : 900); }
    } };
  },
};

export function movie(lines, { done = () => {}, name = M.name } = {}) {
  const scenes = []; lines.forEach(l => { if (same(scenes.at(-1)?.[0], l)) scenes.at(-1).push(l); else scenes.push([l]); });
  const long = scenes.map(lengthOf), all = long.reduce((a, b) => a + b, 0), before = i => long.slice(0, i).reduce((a, b) => a + b, 0);
  const stage = h('div.movie-stage'), sub = h('div.movie-sub'), time = h('span.movie-time'), fills = scenes.map(() => h('i'));
  const bar = h('div.movie-bar', scenes.map((s, i) => h('button', { type: 'button', style: { flex: String(long[i]) }, 'aria-label': `${T.film.part} ${i + 1}`, onclick: () => { open(i); run(); } }, h('span', fills[i]))));
  const main = h('button.movie-main', { type: 'button', onclick: () => (playing ? pause() : at.end ? (open(0), run()) : run()) }), wide = h('button.movie-wide', { type: 'button', 'aria-label': M.full, title: M.full, onclick: () => cam.full() }, cameraIcon());
  const el = h('section.movie', { 'data-own': true, 'aria-label': name }, h('div.movie-frame', stage, sub), h('div.movie-keys', main, bar, time, wide)), cam = camera(el);
  const at = { scene: 0, line: -1, ms: 0, seen: [], end: false, stuck: 0, was: -1 }; let playing = false, timer = 0, now = null, marks = [], ready = null;
  stage.addEventListener('click', () => main.click());

  function open(i) {
    now?.video?.pause(); Object.assign(at, { scene: i, line: -1, ms: 0, seen: [], end: false, stuck: 0, was: -1 });
    const l = scenes[i][0], kind = l.clip ? 'clip' : l.board ? 'board' : l.ex ? 'ex' : l.photo ? 'photo' : 'pic';
    now = STAGE[kind](l); el.dataset.kind = kind; stage.replaceChildren(now.el); if (!calm()) now.el.classList.add('enter'); cam.look(now.svg);
    const next = scenes[i + 1]?.[0].clip; if (next) new Image().src = `assets/clips/${CLIPS[next].file || next}.jpg`;
    line(0);
  }
  function line(n) {
    const l = scenes[at.scene][n]; at.line = n; at.ms = 0; const size = bare(l.text).length || 1; let sum = 0;
    marks = []; sub.replaceChildren(h('p', cut(l.text).map(([s, id]) => { const from = sum / size, kids = rich(s); sum += plain(s).length; if (!id) return kids; const b = h('b', kids); marks.push({ id, from, b }); return b; })));
    now.line?.(l); light(0); paint();
  }
  function light(k) {      // the part that is named now shines, the ones before it stay
    const m = marks.findLast(x => k >= x.from) || null; if (m && !at.seen.includes(m.id)) at.seen.push(m.id);
    marks.forEach(x => x.b.classList.toggle('now', x === m)); now.pic?.light(m ? [m.id] : [], at.seen); if (now.svg && at.lit !== m?.id) cam.look(now.svg, m?.id); at.lit = m?.id;
  }
  const passed = () => (now.video ? Math.min(now.video.currentTime * 1000, long[at.scene]) : scenes[at.scene].slice(0, at.line).reduce((n, l) => n + timeOf(l), 0) + at.ms);
  function paint() { const p = passed(); fills.forEach((f, i) => { f.style.width = (i < at.scene || at.end ? 100 : i > at.scene ? 0 : Math.min(100, p / long[i] * 100)) + '%'; }); time.textContent = `${clock(at.end ? all : before(at.scene) + p)} / ${clock(all)}`; }
  function tick() {
    if (!el.isConnected) { now?.video?.pause(); clearInterval(timer); playing = false; return; }
    const list = scenes[at.scene], v = now.video; at.ms += 100;
    if (v) {      // the words follow the clip; without internet they go on alone
      at.stuck = v.currentTime === at.was ? at.stuck + 1 : 0; at.was = v.currentTime; const lost = v.error || (at.stuck > 50 && !v.ended), next = list[at.line + 1];
      if (next && (lost ? at.ms > timeOf(list[at.line]) : v.currentTime >= next.at)) line(at.line + 1);
      else if (!next && ((v.ended && at.ms > 700 + timeOf(list[at.line]) * 0.6) || (lost && at.ms > timeOf(list[at.line])))) return onward();
      return paint();
    }
    const whole = timeOf(list[at.line]); light(Math.min(1, at.ms / whole * 1.25)); paint();
    if (at.ms >= whole) { if (at.line < list.length - 1) line(at.line + 1); else onward(); }
  }
  function onward() { if (at.scene < scenes.length - 1) { open(at.scene + 1); if (playing) now.video?.play().catch(() => {}); return; } at.end = true; pause(); paint(); done(); }
  function run() { ready ||= loadPictures(); ready.then(() => { if (at.line < 0) open(at.scene); myTurn(stop); playing = true; now.video?.play().catch(() => {}); clearInterval(timer); timer = setInterval(tick, 100); show(); }); }
  function pause() { playing = false; clearInterval(timer); now?.video?.pause(); show(); }
  const stop = () => { if (playing) pause(); };
  function show() { const k = playing ? 'pause' : at.end ? 'again' : 'play'; main.replaceChildren(icon(k)); main.setAttribute('aria-label', T.film[k]); el.classList.toggle('playing', playing); }

  show(); (ready = loadPictures()).then(() => { if (at.line < 0) open(0); });
  // open(i): the end of scene i, for tests
  Object.assign(el, { start: run, stop, scenes: scenes.length, open: i => ready.then(() => { pause(); open(i); scenes[i].forEach((_, n) => { line(n); marks.forEach(m => at.seen.push(m.id)); light(1); }); }) });
  return el;
}
const cameraIcon = () => { const s = document.createElement('span'); s.className = 'svg'; s.innerHTML = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M4 9 V4 H9 M17 4 H22 V9 M22 17 V22 H17 M9 22 H4 V17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'; return s; };
