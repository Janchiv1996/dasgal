// The lecture at the start of a lesson: short pages that play one after another, about a minute in all.
//   lecture(topic, { done })     pages: content/<topic>/lecture.js. The first page (the question) is made from content/road/
// A page: { clip } the topic's 3D film with its words   { mn, en, big, say: [], show, to } a drawing and sentences   { sum: [] } the last page
//   show, to: drawings from js/ui/scenes.js, the first one glides into the second
import { h, svg, add } from '../core/h.js';
import { rich as markup, plain } from '../core/rich.js';
import { calm } from '../core/prefs.js';
import { CLIPS } from '../../content/clips.js';
import { scene, tween } from './scenes.js';
import { drop } from './drop.js';
import { icon } from './film.js';
import { myTurn } from './turn.js';
import { play as sound } from './sound.js';
import { T } from '../../content/text.js';

const L = T.lecture, SLOW = 0.85;                      // clips play a little slower here: there are words to read
// a number stays with its unit, and "∆H < 0" stays on one line
const rich = t => markup(t.replace(/(\d) (?=(?:кЖ|Ж|г|моль|дм³|см³|м³|K|°C|В|л|А|с|ГФА|жил)(?![а-яөү]))/g, '$1\u00a0').replace(/ ([<>]) /g, '\u00a0$1\u00a0').replace(/([\d}]) · (?=\d)/g, '$1\u00a0·\u00a0'));
const read = text => 1100 + Math.min(6500, plain(text).length * 58);      // how long a sentence stays before the next one, ms
const clipTime = c => (c.long || 9) / SLOW * 1000 + 900;
export const pagesOf = topic => [{ ask: topic.question, show: topic.art }, ...topic.lecture];
const lengthOf = p => (p.clip ? clipTime(CLIPS[p.clip]) : [p.ask, p.big, ...(p.say || p.sum || [])].filter(Boolean).reduce((n, t) => n + read(t), 600));
export const minutes = topic => Math.max(1, Math.round(pagesOf(topic).reduce((n, p) => n + lengthOf(p), 0) / 60000));

export function lecture(topic, { done = () => {} } = {}) {
  const pages = pagesOf(topic), picture = h('div.lecture-pic'), title = h('h2'), words = h('div.lecture-words', { 'aria-live': 'polite' });
  const bar = h('div.film-bar', pages.map((p, i) => h('button', { type: 'button', 'aria-label': `${T.film.part} ${i + 1}`, onclick: () => { open(i); run(); } }, h('i'))));
  const main = h('button.film-main', { type: 'button', onclick: () => (playing ? pause() : at.done ? (open(0), run()) : calm() && at.beat >= beats.length ? (open(at.page + 1), run()) : run()) });
  const el = h('section.lecture', { 'data-own': true, 'aria-label': L.name }, h('div.lecture-stage', picture, h('div.lecture-side', title, words)), h('div.film-controls', main, bar));
  const at = { page: -1, beat: 0, done: false, film: null }; let playing = false, timer = 0, beats = [], stopGlide = null;

  function open(i) {
    const p = pages[i], c = p.clip && CLIPS[p.clip]; clearTimeout(timer); stopGlide?.(); stopGlide = null; at.film?.pause();
    Object.assign(at, { page: i, beat: 0, done: false, film: null, stuck: 0, seen: -1 });
    title.replaceChildren(); add(title, p.sum ? L.sum : p.ask ? L.ask : [c ? c.mn : p.mn, (c || p).en && h('span.en', ` (${(c || p).en})`)]);
    beats = [p.ask && h('p.big', rich(p.ask)), p.big && h('p.big.formula' + (plain(p.big).length > 26 ? '.long' : ''), rich(p.big)), ...(c ? c.say.map(s => h('p', rich(s[1]))) : (p.say || []).map(s => h('p', rich(s)))), ...(p.sum || []).map(s => h('p.point', h('span', rich(s))))].filter(Boolean);
    words.replaceChildren(...beats); el.dataset.kind = p.sum ? 'sum' : p.ask ? 'ask' : c ? 'clip' : 'idea';
    if (c) {
      const v = h('video', { src: `assets/clips/${c.file || p.clip}.mp4`, poster: `assets/clips/${c.file || p.clip}.jpg`, playsinline: true, preload: 'auto', style: { 'aspect-ratio': c.ratio || '720 / 450' }, onclick: () => main.click() });
      v.muted = true; v.playbackRate = v.defaultPlaybackRate = SLOW; at.film = v; picture.replaceChildren(v);
    } else if (p.sum) picture.replaceChildren(drop('proud', { size: 190 }));
    else if (p.show) picture.replaceChildren(scene(p.show));
    el.classList.toggle('alone', !c && !p.show && !p.sum);
    [...bar.children].forEach((b, k) => { b.className = k < i ? 'on' : k === i ? 'now' : ''; });
    const next = pages[i + 1]?.clip; if (next) new Image().src = `assets/clips/${CLIPS[next].file || next}.jpg`;
  }
  const glide = () => { const p = pages[at.page]; if (p.to && !stopGlide) stopGlide = tween(picture, p.show, p.to, calm() ? 0 : 1100); };
  function run() {
    myTurn(stopAll); playing = true; show();
    if (calm()) { beats.forEach(b => b.classList.add('on')); at.beat = beats.length; glide(); if (at.page === pages.length - 1) finish(); return pause(); }        // less motion: a whole page at once, the button goes on
    at.film?.play().catch(() => {}); timer = setTimeout(tick, 300);
  }
  function tick() {
    if (!el.isConnected) { at.film?.pause(); return void (playing = false); }
    if (!playing) return;
    const v = at.film, c = pages[at.page].clip && CLIPS[pages[at.page].clip];
    if (v) {                                             // the words follow the film
      const now = v.currentTime; at.stuck = now === at.seen ? at.stuck + 1 : 0; at.seen = now;
      const lost = v.error || at.stuck > 40;             // no film (slow internet): the words go on alone
      if (at.beat < beats.length && (lost || now >= c.say[at.beat][0])) { beats[at.beat++].classList.add('on'); if (lost) return void (timer = setTimeout(tick, read(beats[at.beat - 1].textContent))); }
      if (!(v.ended || (lost && at.beat >= beats.length))) return void (timer = setTimeout(tick, 120));
      at.film = null; return void (timer = setTimeout(tick, 900));
    }
    if (at.beat < beats.length) { const b = beats[at.beat++]; b.classList.add('on'); if (at.beat === Math.min(2, beats.length)) glide(); if (at.page) sound('step'); return void (timer = setTimeout(tick, read(b.textContent))); }
    if (at.page < pages.length - 1) { open(at.page + 1); return run(); }
    finish(); pause();
  }
  function finish() { at.done = true; done(); }
  function pause() { playing = false; clearTimeout(timer); at.film?.pause(); show(); }
  const stopAll = () => { if (playing) pause(); };
  function show() { const k = playing ? 'pause' : at.done ? 'again' : 'play'; main.replaceChildren(icon(k)); main.setAttribute('aria-label', T.film[k]); el.classList.toggle('playing', playing); }

  open(0); show();
  el.start = run;
  return el;
}
