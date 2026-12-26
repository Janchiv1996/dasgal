// Checks every topic: problems, mistakes, lessons, clips. Runs in tests/run.js and on the #debug page.
// Gives back a list of plain sentences, each naming the file to open.
import { TOPICS, UNITS, loadTopic } from '../../content/topics.js';
import { CLIPS } from '../../content/clips.js';
import { SYMBOLS } from '../../content/symbols.js';
import { MOLECULES } from '../../content/molecules.js';
import { STICKERS } from '../../content/stickers.js';
import { ELEMENTS } from '../../content/elements.js';
import { plain } from '../core/rich.js';
import { build } from './problem.js';

const STEP_TYPES = ['long', 'lecture', 'part', 'molecule', 'predict', 'explore', 'link', 'solve'];

export async function checkContent(seeds = 300) {
  const bad = [];
  for (const u of UNITS) for (const id of u.topics) if (!TOPICS[id]) bad.push(`content/road/: unit "${u.mn}" lists unknown topic "${id}"`);
  for (const [id, info] of Object.entries(TOPICS)) {
    if (!/^[a-z]+$/.test(id)) bad.push(`content/road/: topic id "${id}" must be small letters only`);
    if (!info.ready) continue;
    let topic; try { topic = await loadTopic(id); } catch (e) { bad.push(`content/${id}/: does not load: ${e.message}`); continue; }
    checkProblems(topic, seeds, bad); checkLesson(topic, bad); checkLearn(topic, bad);
    for (const [m, info2] of Object.entries(topic.mistakes)) {
      const where = `content/${id}/mistakes.js "${m}"`;
      if (!/^[a-z0-9]+$/.test(m)) bad.push(`${where}: id must be small letters and digits`);
      if (!info2.name || !info2.en || !info2.why) bad.push(`${where}: needs name, en and why`);
      if (info2.clip && !CLIPS[info2.clip]) bad.push(`${where}: clip "${info2.clip}" is not in content/clips.js`);
      if (!Object.values(topic.problems).some(p => p.mistakes.includes(m))) bad.push(`${where}: no problem can show it`);
    }
  }
  for (const key of Object.keys(STICKERS)) { const [what, id] = key.split(':'); if (what === 'topic' ? !TOPICS[id] : !UNITS.some(u => u.id === id)) bad.push(`content/stickers.js: "${key}" does not exist`); }
  for (const u of UNITS) if (!STICKERS['unit:' + u.id]) bad.push(`content/stickers.js: no scientist for the unit "${u.id}"`);
  if (UNITS.filter(u => u.subject === 'chem').flatMap(u => u.topics).length > ELEMENTS.length) bad.push('content/elements.js: more chemistry topics than elements');
  return bad;
}

function checkProblems(topic, seeds, bad) {
  for (const [kind, recipe] of Object.entries(topic.problems)) {
    const where = `content/${topic.id}/problems.js "${kind}"`;
    for (const m of recipe.mistakes) if (!topic.mistakes[m]) bad.push(`${where}: mistake "${m}" is not in mistakes.js`);
    const seen = new Set();
    for (let seed = 1; seed <= seeds; seed++) {
      let p; try { p = build(topic, kind, seed); } catch (e) { bad.push(`${where} seed ${seed}: ${e.message}`); break; }
      const say = t => bad.push(`${where} seed ${seed}: ${t}`), all = plain(p.steps.map(s => s.text).join(' '));
      const ids = p.options.filter(o => !o.right).map(o => o.mistake), number = p.unit !== ''; ids.forEach(m => seen.add(m));
      let stop = true;
      if (ids.some(m => !recipe.mistakes.includes(m))) say(`a wrong answer (${ids}) is not in its mistakes list`);
      else if (p.options.length !== 4) say(`has ${p.options.length} answers, wanted 4`);
      else if (number && p.options.some(o => !(recipe.signed ? /^−?[\d.]+(\s·\s10[⁻⁰-⁹¹²³]+)?$/ : /^[\d.]+(\s·\s10[⁻⁰-⁹¹²³]+)?$/).test(o.text) || (!recipe.zero && /^−?0(\.0+)?$/.test(o.text)))) say('an answer is not a good number: ' + p.options.map(o => o.text));
      else if (!number && p.options.some(o => !o.text.trim() || o.text.length > 60)) say('an answer is empty or over 60 letters');
      else if (number && !all.includes(p.answer + ' ' + p.unit)) say(`the solution does not end in ${p.answer} ${p.unit}`);
      else if (/undefined|NaN(?![O₃])|\{|\}|\*\*/.test(plain(p.ask) + all)) say('broken text: ' + plain(p.ask));
      else stop = false;
      if (stop) break;
    }
    for (const m of recipe.mistakes) if (!seen.has(m)) bad.push(`${where}: mistake "${m}" never appears as an answer`);
  }
}

function checkLesson(topic, bad) {
  topic.lesson.forEach((s, i) => {
    const say = t => bad.push(`content/${topic.id}/lesson.js step ${i + 1}: ${t}`);
    if (!STEP_TYPES.includes(s.type)) return say(`unknown type "${s.type}"`);
    if (s.type === 'lecture') return checkLecture(topic, bad);
    if (s.type === 'part' || s.type === 'long') return;
    if (s.type === 'solve') { if (!topic.problems[s.kind]) say(`no problem "${s.kind}"`); return; }
    if (!s.ask || !s.ok) say('needs ask and ok');
    if (s.type === 'molecule' && (!s.no || !s.mol?.every(m => MOLECULES[m]))) say('needs no, and mol with names from content/molecules.js');
    if (s.options && !s.options[s.right]) say('right points to no option');
    if (s.type === 'explore') {      // can the goal be reached at all?
      const found = new Set(), walk = (x, k) => { const d = s.sliders[k]; if (!d) { if (s.hit(x)) found.add(s.same(x)); return; } for (let v = d.min; v <= d.max; v += d.step) walk({ ...x, [d.key]: v }, k + 1); };
      walk({}, 0);
      if (found.size < s.need) say(`only ${found.size} of ${s.need} answers can be reached`);
      if (s.hit(s.start)) say('the start position is already an answer');
    }
  });
}

// the lecture: 3 to 8 pages, with films, short sentences, three points at the end
function checkLecture(topic, bad) {
  const L = topic.lecture, say = (i, t) => bad.push(`content/${topic.id}/lecture.js page ${i + 1}: ${t}`);
  if (L.length < 3 || L.length > 8) say(L.length - 1, `the lecture has ${L.length} pages, wanted 3 to 8`);
  if (L.at(-1)?.sum?.length !== 3) say(L.length - 1, 'the last page needs sum with three points');
  L.forEach((p, i) => {
    const text = [p.big, ...(p.say || p.sum || CLIPS[p.clip]?.say?.map(x => x[1]) || [])].filter(Boolean).map(plain);
    if (p.clip && !(CLIPS[p.clip]?.say && CLIPS[p.clip].long)) say(i, `clip "${p.clip}" is not in content/clips/ or has no words or no length`);
    if (!p.clip && !p.sum && (!p.mn || !p.en || !p.say)) say(i, 'needs mn, en and say');
    if (p.to && !p.show) say(i, 'to needs show');
    for (const t of text) { if (t.length > 150) say(i, `a sentence is too long (${t.length}): ${t}`); if (/undefined|NaN(?![O₃])|\{|\}|\*\*/.test(t)) say(i, 'broken text: ' + t); }
    if (text.length > 5) say(i, 'too many sentences on one page');
  });
}

// the explanation part: no kind of problem without a page, no letter without a meaning
const signs = keys => keys.flatMap(k => (Array.isArray(k) ? k[0] : k).split(', '));
function checkLearn(topic, bad) {
  const say = (i, t) => bad.push(`content/${topic.id}/learn.js page ${i + 1}: ${t}`), told = new Set(topic.learn.flatMap(x => x.kinds));
  for (const kind of Object.keys(topic.problems)) if (!told.has(kind)) bad.push(`content/${topic.id}/learn.js: no page explains the problems "${kind}"`);
  // the order of the lesson (content/movies/index.js): every page and every step once
  const way = topic.lesson.filter(s => s.type !== 'lecture' && s.type !== 'long'), parts = way.filter(s => s.type === 'part').map(s => s.n);
  if ([...parts].sort((a, b) => a - b).join() !== topic.learn.map((_, i) => i).join()) bad.push(`content/movies/index.js: ORDER of ${topic.id} needs every page of learn.js once`);
  if (way.length - parts.length !== topic.steps) bad.push(`content/movies/index.js: ORDER of ${topic.id} has ${way.length - parts.length} of ${topic.steps} steps of lesson.js`);
  topic.learn.forEach((x, i) => {
    if (x.clip && !CLIPS[x.clip]?.say) say(i, `no clip "${x.clip}" with words (CLIP_OF in content/movies/index.js)`);
    if (x.only) { const asks = new Set(); for (const k of x.kinds) for (let s = 1; s < 150; s++) { const p = build(topic, k, s); if (x.only.test(p.ask)) asks.add(p.ask); } if (asks.size < 1) say(i, '`only` fits no problem'); }
    if (!x.mn || !x.en || !x.say?.length) return say(i, 'needs mn, en and say');
    for (const k of x.kinds) if (!topic.problems[k]) say(i, `no problem "${k}"`);
    if (x.say.length > 6) say(i, 'too many sentences on one page');
    for (const t of [...x.say, ...[x.big || []].flat()].map(plain)) { if (t.length > 240) say(i, `a sentence is too long (${t.length}): ${t}`); if (/undefined|NaN(?![O₃])|\{|\}|\*\*/.test(t)) say(i, 'broken text: ' + t); }
    if (x.ex && !topic.problems[x.ex[0]]) say(i, `no problem "${x.ex[0]}" for the example`);
    const keys = x.keys || []; for (const k of keys) if (typeof k === 'string' && !SYMBOLS[k]) say(i, `the letter ${k} is not in content/symbols.js`);
    // letters of the formula: take away what is explained, formulas of substances and words; nothing may be left
    for (const big of [x.big || []].flat()) { let t = plain(big); if (!t.includes(' = ')) continue; t = t.replace(/\((?:[A-Z][a-z]?[₀-₉]*|\([A-Z][A-Za-z₀-₉]*\)[₀-₉]*)+[⁰-⁹⁺⁻²³]*\)/g, ' ');
      for (const s of signs(keys).sort((a, b) => b.length - a.length)) t = t.split(s).join(' ');
      const left = t.match(/[A-Za-z∆]+/g); if (left) say(i, `the formula uses ${[...new Set(left)]} without saying what it means`); }
  });
  // letters in the solutions: every known letter that stands before «=» is explained on a page for that kind
  for (const kind of Object.keys(topic.problems)) { const known = new Set(topic.learn.filter(x => x.kinds.includes(kind)).flatMap(x => signs(x.keys || []))), miss = new Set();
    for (let seed = 1; seed <= 25; seed++) { const p = build(topic, kind, seed); for (const m of (p.steps.map(s => plain(s.text)).join(' ; ') + ' ; ' + plain(p.given || '').replace(/(Aᵣ|M): .*/, '')).matchAll(/(?:^|[\s,;(])([A-Za-z∆][A-Za-zид°]*[₀-₉ₘᵣ½]*)(?:\([^)=]*\))? = /g)) if ((SYMBOLS[m[1]] || SYMBOLS[m[1].replace(/[₀-₉]+$/, '')]) && !known.has(m[1])) miss.add(m[1]); }
    if (miss.size && told.has(kind)) bad.push(`content/${topic.id}/learn.js: the solution of "${kind}" uses ${[...miss]}, no page for it says what that means`); }
}
