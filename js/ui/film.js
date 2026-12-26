// The explanation film after an answer. It is made on the spot from the student's own problem:
//   1. the student's answer and why it is wrong   2. every step of the solution, piece by piece   3. the right answer
// Pictures: content/film.js. Words: the topic's mistakes.js and the steps in problems.js. Nothing is filmed beforehand.
//   film(p, o, mistake)     o: what the student answered (from js/brain/judge.js or a choice)
import { h, svg, add } from '../core/h.js';
import { rich, plain } from '../core/rich.js';
import { calm, prefs } from '../core/prefs.js';
import { FILM, TOPIC_CLIP } from '../../content/film.js';
import { CLIPS } from '../../content/clips.js';
import { scene, tween } from './scenes.js';
import { drop } from './drop.js';
import { clip } from './clip.js';
import { myTurn } from './turn.js';
import { play as sound } from './sound.js';
import { T } from '../../content/text.js';

const F = T.film, ICON = {
  play: '<path d="M8 5 L21 13 L8 21Z" fill="currentColor"/>', pause: '<path d="M7 5 H11 V21 H7Z M15 5 H19 V21 H15Z" fill="currentColor"/>',
  again: '<path d="M21 13 A8 8 0 1 1 18.500 7.200 M19 2.500 V8 H13.500" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
};
export const icon = k => svg(`<svg viewBox="0 0 26 26" aria-hidden="true">${ICON[k]}</svg>`);
const withUnit = (text, unit) => (unit && !text.endsWith(unit) ? `${text} ${unit}` : text);
const NUM = /[−-]?\d+(?:\.\d+)?/g, numbers = t => (plain(t || '').replace(/[₀-₉⁰¹²³⁴-⁹⁺⁻]/g, '').match(NUM) || []).map(x => Number(x.replace('−', '-')));

// "m = 0.5 · 17 = **8.5 г**" is shown in pieces: at every =, ⇒, ; that is not inside a fraction or bold text
function pieces(text) {
  const out = ['']; let deep = 0, bold = false;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '{' || text[i] === '[') deep++; if (text[i] === '}' || text[i] === ']') deep--;
    if (text.startsWith('**', i)) { bold = !bold; out[out.length - 1] += '**'; i++; continue; }
    if (!deep && !bold && out.at(-1).trim() && /^ (=|≈|→|⇒) /.test(text.slice(i, i + 3))) out.push('');
    out[out.length - 1] += text[i];
  }
  return out;
}
// what a step gives: the text after its last =, when it is short enough to stand on the path
export const resultOf = text => { const t = plain(text).split(/ [=≈] /); return t.length > 1 && t.at(-1).length <= 18 ? t.at(-1).trim() : ''; };

// the drawings that belong to a problem and its steps, or null. A drawing that fails never stops the film
export function picturesOf(p) {
  const ends = p.steps.map(s => numbers(resultOf(s.text)).at(-1) ?? numbers(s.text).at(-1) ?? 0);
  try { return FILM[`${p.topic}/${p.kind}`]?.(numbers(p.ask + ' ' + (p.given || '')), p, ends) || null; } catch { return null; }
}

export function film(p, o, mistake) {
  const steps = p.steps, right = o.right, pics = picturesOf(p);
  const idea = TOPIC_CLIP[p.topic] || (CLIPS[p.topic] && p.topic), clipId = mistake?.clip || (!pics && idea && !CLIPS[idea].soon && idea), answer = withUnit(p.answer, p.unit), mine = withUnit(o.text, p.unit);

  // the path at the bottom: one stop for every step, the drop walks along it
  const walker = drop(right ? 'happy' : 'sad', { size: 50 }), nodes = steps.map((s, i) => h('div.node', h('i', i + 1), h('span', s.mn), h('b', resultOf(s.text))));
  const wrongAt = right ? -1 : steps.findIndex((s, i) => i < steps.length - 1 && resultOf(s.text) && numbers(resultOf(s.text))[0] === numbers(o.text)[0]);
  const path = h('div.path' + (steps.length > 3 ? '.many' : ''), nodes, h('span.walker', walker));

  const line = (cls, kids) => h('p' + cls, kids), shots = [];
  if (!right) shots.push({ title: F.mine, mood: 'sad', at: -1, cls: '.no', make: () => [line('.big.mine', rich(mine)), mistake && line('.what', rich(mistake.name)), line('.say-why', rich(mistake ? mistake.why : F.notes[o.note || 'far'])), wrongAt >= 0 && line('.stopped', F.stopped(wrongAt + 1))] });
  steps.forEach((s, i) => shots.push({ title: `${i + 1}. ${s.mn}`, en: s.en, mood: i ? 'happy' : 'curious', at: i, make: () => [h('p.big.formula', pieces(s.text).map(t => h('span.piece', rich(t))))] }));
  shots.push({ title: F.end, mood: 'cheer', at: steps.length - 1, cls: '.ok', make: () => [line('.big.good', rich(answer)), !right && line('.before', [F.before, h('s', rich(mine))])] });

  const words = h('div.film-words', { 'aria-live': 'polite' }), picture = h('div.film-pic', h('div.now'), pics?.[0].note && h('small', pics[0].note)), title = h('h3'), bar = h('div.film-bar', shots.map((s, i) => h('button', { type: 'button', 'aria-label': `${F.part} ${i + 1}: ${s.title}`, onclick: () => { open(i); run(); } }, h('i'))));
  const main = h('button.film-main', { type: 'button', onclick: () => (playing ? pause() : at.done ? (open(0), run()) : run()) });
  const el = h('section.film', { 'data-own': true, 'aria-label': F.name }, h('div.stage-box' + (pics || clipId ? '' : '.wide'), h('div.film-side', title, words), (pics || clipId) && picture), steps.length > 1 && path, h('div.film-controls', main, bar));
  const at = { shot: -1, beat: 0, done: false, pic: null }; let playing = false, timer = 0, beats = [], stopGlide = null;

  function draw(i) {                               // the picture that belongs to shot i
    const stage = picture.firstChild;
    if (clipId && (!pics || (i === 0 && !right))) {      // the clip of the mistake first, then the drawings of this problem
      if (!at.box) { at.box = clip(clipId, { part: true }); at.clip = at.box.querySelector('video'); at.clip.loop = !pics; }
      if (!at.box.isConnected) { stopGlide?.(); stage.replaceChildren(at.box); } return;
    }
    if (at.box?.isConnected) { at.clip.pause(); stage.replaceChildren(); at.pic = null; }
    const k = Math.min(pics.length - 1, right ? i + 1 : i), next = pics[Math.max(0, k)];
    stopGlide?.(); stopGlide = tween(picture.firstChild, at.pic || pics[0], next, calm() ? 0 : 900); at.pic = next;
  }
  function open(i) {
    const s = shots[i]; at.shot = i; at.beat = 0; at.done = false; at.seen = -1;
    add(clear(title), [s.title, s.en && h('span.en', ` (${s.en})`)]); const kids = s.make().filter(Boolean); add(clear(words), kids);
    words.className = 'film-words' + (s.cls || '').replace('.', ' ');
    beats = kids.flatMap(k => [...k.querySelectorAll('.piece')].length ? [...k.querySelectorAll('.piece')] : [k]);
    [...bar.children].forEach((b, k) => { b.className = k < i ? 'on' : k === i ? 'now' : ''; });
    nodes.forEach((n, k) => { n.className = 'node' + (k < s.at || (k === s.at && i === shots.length - 1) ? ' on' : k === s.at ? ' now' : '') + (i === 0 && k === wrongAt ? ' flag' : ''); });
    path.style.setProperty('--at', s.at < 0 ? 0 : (s.at + 0.5) / nodes.length); walker.mood(s.mood); draw(i);
  }
  const time = b => 900 + Math.min(4200, b.textContent.length * 48);
  function run() {
    myTurn(stopAll); playing = true; show(); if (at.box?.isConnected && !calm()) at.clip.play().catch(() => {});
    if (calm()) { beats.forEach(b => b.classList.add('on')); at.beat = beats.length; at.done = at.shot === shots.length - 1; return pause(); }        // less motion: every part stands still, the student clicks on
    clearTimeout(timer); timer = setTimeout(tick, 250);
  }
  function tick() {
    if (!el.isConnected) return void (playing = false);
    if (!playing) return;
    if (at.beat < beats.length) { const b = beats[at.beat++]; b.classList.add('on'); if (at.shot > 0 || right) nodes[shots[at.shot].at]?.classList.toggle('told', at.beat === beats.length); sound('step'); timer = setTimeout(tick, time(b)); return; }
    if (pics && at.box?.isConnected && !at.clip.ended && !at.clip.error && at.clip.currentTime > (at.seen ?? -1)) { at.seen = at.clip.currentTime; timer = setTimeout(tick, 400); return; }      // let the clip of the mistake end
    if (at.shot < shots.length - 1) { open(at.shot + 1); timer = setTimeout(tick, 350); return; }
    at.done = true; pause();
  }
  function pause() { playing = false; clearTimeout(timer); at.clip?.pause(); show(); }
  const stopAll = () => { if (playing) pause(); };
  function show() { const k = playing ? 'pause' : at.done ? 'again' : 'play'; add(clear(main), icon(k)); main.setAttribute('aria-label', F[k]); el.classList.toggle('playing', playing); }

  open(0); show();
  el.start = () => { if (prefs.film || calm()) run(); };
  return el;
}
const clear = e => { e.replaceChildren(); return e; };
