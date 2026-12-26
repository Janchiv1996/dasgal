// node tests/run.js      (no installs needed, a few seconds)
// Prints only what is wrong, with the file to open. Browser test: tests/browser.py
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), bad = [];
const use = f => import(join(root, f));
const same = (got, want, what) => { if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
const walk = dir => readdirSync(join(root, dir), { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));

/* ---- 1. content ---- */
const { checkContent } = await use('js/brain/check.js');
bad.push(...await checkContent(400));
const { CLIPS } = await use('content/clips.js'), { STICKERS } = await use('content/stickers.js');
const { SETS, WHEN } = await use('content/sounds.js');
for (const [id, c] of Object.entries(CLIPS)) if (!c.soon) for (const x of ['mp4', 'jpg']) if (!existsSync(join(root, `assets/clips/${c.file || id}.${x}`))) bad.push(`assets/clips/${c.file || id}.${x} is missing`);
for (const [id, s] of Object.entries(SETS)) for (const k of Object.keys(WHEN)) if (!s[k]) bad.push(`content/sounds.js: ${id} has no "${k}"`); else if (!existsSync(join(root, 'assets/sounds/' + s[k][0]))) bad.push(`assets/sounds/${s[k][0]} is missing`);
for (const s of Object.values(STICKERS)) if (!existsSync(join(root, `assets/stickers/${s.who}.webp`))) bad.push(`assets/stickers/${s.who}.webp is missing`);

/* ---- 2. structure: this is what keeps every fix small ---- */
const files = [...walk('js'), ...walk('content'), ...walk('css')], all = Object.fromEntries(files.map(f => [f, readFileSync(join(root, f), 'utf8')]));
const MAY = {                       // which folders a folder may use
  'js/core': ['js/core'], 'js/brain': ['js/core', 'js/brain', 'content'], 'js/data': ['js/core', 'js/brain', 'js/data'],
  'js/home': ['js/core', 'js/brain', 'js/data', 'js/ui', 'js/steps', 'content'], 'js/ui': ['js/core', 'js/brain', 'js/data', 'js/ui', 'content'], 'js/steps': ['js/core', 'js/brain', 'js/ui', 'js/steps', 'content'],
  'js/screens': ['js/core', 'js/brain', 'js/data', 'js/ui', 'js/steps', 'js/home', 'js/teacher', 'js/voice', 'content'], 'js/teacher': ['js/core', 'js/brain', 'js/data', 'js/ui', 'js/teacher', 'content'], 'js/voice': ['js/core', 'js/voice'], content: ['content', 'js/core/num.js'],
};
for (const [f, text] of Object.entries(all)) {
  if (statSync(join(root, f)).size > 15000) bad.push(`${f} is over 15 KB: split it`);
  const own = Object.keys(MAY).find(d => f.startsWith(d + '/'));
  for (const m of text.matchAll(/(?:from|import\()\s*'(\.[^']+)'/g)) {
    const to = normalize(join(dirname(f), m[1]));
    if (!all[to]) bad.push(`${f} opens ${to}, which does not exist`);
    if (own && !MAY[own].some(d => to.startsWith(d))) bad.push(`${f} must not use ${to}`);
  }
}
const map = readFileSync(join(root, 'MAP.md'), 'utf8');
for (const f of files) if (!map.includes(f) && !/^content\/[a-z]+\//.test(f)) bad.push(`MAP.md does not mention ${f}`);

/* ---- 3. Mongolian wording rules: no polite command forms, no quoted chemistry minus as a dash ---- */
for (const [f, text] of Object.entries(all)) if (f.startsWith('content/'))
  for (const m of text.matchAll(/[А-Яа-яӨөҮүЁё]*(?:аарай|ээрэй|оорой|өөрэй|на уу|нэ үү|но уу|нө үү)(?![а-яөүё])/g)) bad.push(`${f}: polite form "${m[0]}"`);

// the style of one page must not reach other pages
for (const m of (await import('node:fs')).readFileSync(new URL('../css/road.css', import.meta.url), 'utf8').replace(/\/\*[^]*?\*\//g, '').replace(/@media[^{]*\{/g, '').matchAll(/([^{}]+)\{[^{}]*\}/g)) for (const one of m[1].split(',')) if (!/^\.(road|go-bar)/.test(one.trim())) bad.push(`css/road.css: "${one.trim()}" must start with .road`);

/* ---- 3b. the recording page: every part named in a script is in its picture, and is shown ---- */
{ const { FILMS, lines } = await use('content/voice/index.js'), P = await (await use('js/ui/show.js')).loadPictures(), { parts, plain, relight } = await use('js/voice/say.js'), ids = new Set(); let n = 0;
  for (const x of FILMS.flatMap(lines)) { n++; if (ids.has(x.id)) bad.push(`voice line ${x.id} twice`); ids.add(x.id); const pic = P[x.pic]?.(); if (!pic) { bad.push(`voice line ${x.id}: no picture ${x.pic}`); continue; } if (/undefined|NaN|null/.test(pic)) bad.push(`picture ${x.pic} has undefined, NaN or null in it`);
    for (const id of parts(x.text)) if (!pic.includes(`data-p="${id}"`)) bad.push(`voice line ${x.id}: picture ${x.pic} has no part ${id}`); if (/[[\]|]/.test(plain(x.text)) || relight(x.text, plain(x.text)) !== x.text) bad.push(`voice line ${x.id}: brackets are wrong`); }
  console.log(`voice: ${n} lines, ${Object.keys(P).length} pictures`); }

/* ---- 3c. the short films of the lessons: pictures and parts exist, one film for every page, about a minute ---- */
{ const { FILMS } = await use('content/movies/index.js'), { loadTopic, TOPICS } = await use('content/topics.js'), { cut, plain } = await use('js/core/rich.js'), P = await (await use('js/ui/show.js')).loadPictures(), { CLIPS } = await use('content/clips.js'), { PHOTOS } = await use('content/photos.js'); let n = 0;
  for (const id of Object.keys(FILMS)) { const topic = await loadTopic(id);
    topic.learn.forEach((x, i) => { const say = t => bad.push(`content/movies: ${id} film ${i + 1}: ${t}`); if (!x.film) return say('is missing');
      const last = {}; let time = 0;
      for (const l of x.film) { if (!Array.isArray(l)) { if (!CLIPS[l.clip]?.say) say(`no clip "${l.clip}"`); time += (CLIPS[l.clip]?.long || 9); continue; }
        const [pic, text] = l, words = plain(cut(text).map(c => c[0]).join('')); time += 1.3 + words.length * 0.062; n++;
        if (pic.startsWith('photo:')) { const k = pic.slice(6); if (!PHOTOS[k]?.by || !PHOTOS[k].license || !readdirSync(join(root, 'assets/photos')).includes(k + '.webp')) say(`no photo "${k}" with author, license and file`); continue; }
        if (!P[pic]) { say(`no picture "${pic}"`); continue; }
        if (words.length > 130) say(`a line is too long (${words.length}): ${words}`); if (/[\[\]|{}]/.test(words)) say('broken marks: ' + words);
        const names = new Set([...P[pic]().matchAll(/data-p="(\w+)"/g)].map(m => m[1])), later = new Set([...P[pic]().matchAll(/data-p="(\w+)" class="later"/g)].map(m => m[1]));
        for (const [, p] of cut(text)) if (p && !names.has(p)) say(`picture "${pic}" has no part "${p}": ${text}`);
        (last[pic] ||= { later, seen: new Set() }); for (const [, p] of cut(text)) if (p) last[pic].seen.add(p); }
      if (time > 75) say(`is ${Math.round(time)} seconds long without its example`); if (time < 10) say(`is only ${Math.round(time)} seconds long`); }); }
  console.log(`films: ${n} lines`); }

/* ---- 4. score, reviews, mistakes ---- */
const P = await use('js/brain/progress.js'), { merge } = await use('js/brain/merge.js'), { SCORE, MISTAKE } = await use('js/core/config.js');
const DAY = 86400000, T0 = new Date(2026, 11, 21, 12).getTime();
const play = (state, list, at = T0) => { let news = []; for (const a of list) { const r = P.answer(state, { topic: 'conc', level: 2, right: true, canShow: ['cm3'], at, ...a }); state = r.state; news.push(...r.news); } return { state, news }; };
const many = (n, a = {}) => Array(n).fill(a);
let r = play(P.empty(), many(Math.ceil(SCORE.done / SCORE.gain[1])));
same(r.news, ['done', 'sticker'], 'progress.js: finishing a topic');
{ const top = play(r.state, many(6)), again = play(top.state, many(3)); same([top.state.topics.conc.score, top.news, again.news], [100, ['full'], []], 'progress.js: 100 points are celebrated once'); }
same(P.dueTopics(r.state, T0 + 6 * DAY), [], 'progress.js: not due after 6 days'); same(P.dueTopics(r.state, T0 + 8 * DAY), ['conc'], 'progress.js: due after 8 days');
let later = play(r.state, many(3), T0 + 8 * DAY); same(later.news.filter(n => n !== 'full'), ['remembered'], 'progress.js: review passed');
same(P.dueTopics(later.state, T0 + 20 * DAY), [], 'progress.js: second review waits 21 days');
later = play(r.state, many(3, { right: false, mistake: 'cm3' }), T0 + 8 * DAY); same([later.news, later.state.topics.conc.done], [['reopened'], false], 'progress.js: review failed');
let m = play(P.empty(), [{ right: false, mistake: 'cm3' }]); same([m.state.topics.conc.score, P.openMistakes(m.state).length], [0, 1], 'progress.js: a wrong answer');
m = play(m.state, many(MISTAKE.clearAfter)); same([m.news, P.openMistakes(m.state).length], [['fixed:cm3'], 0], 'progress.js: mistake cleared');
same(P.week(m.state, T0).days, 1, 'progress.js: week'); same(P.nextTopic(['moles', 'conc'], m.state), 'conc', 'progress.js: next topic');
const at2 = P.mark(P.empty(), 'conc', 2, 5), go = P.resume(['moles', 'conc', 'yield'], at2);
same([go.topic, go.step, go.href], ['conc', 2, '#lesson-conc'], 'progress.js: continue in the middle of a lesson');
same(P.resume(['moles', 'conc', 'yield'], P.mark(r.state, 'conc', null, T0)).topic, 'yield', 'progress.js: after a finished topic comes the next one');
same(merge(at2, P.empty()).place, at2.place, 'merge.js: the place is kept');
const B = await use('js/brain/badges.js'), { checkPlan } = await use('js/brain/unitcheck.js'), { UNITS, loadTopic } = await use('content/topics.js');
const matter = Object.fromEntries(UNITS[0].topics.map(t => [t, 1])), rest = { ...matter, [UNITS[0].topics[0]]: 0 };
same([B.unitOpen('matter', matter), B.unitOpen('matter', rest), B.has('unit:matter', matter), B.pending(matter).id, B.pending({ ...matter, 'unit:matter': 1 })], [true, false, false, 'matter', undefined], 'badges.js: the scientist comes after the check');
same(B.won('unit:matter', { ...matter, 'unit:matter': 1 }).map(x => x.who).length, 1, 'badges.js: one scientist for the unit');

{ const all = P.empty(), last = UNITS[0].topics.at(-1); for (const t of UNITS[0].topics) all.stickers[t] = 1; const one = play(P.empty(), many(20)).state;
  same([B.after(last, all).where, B.after('conc', one).topic !== 'conc', B.isFull('conc', one)], ['check-matter', true, true], 'badges.js: the way after a finished topic'); }
for (const u of UNITS) { const plan = checkPlan(await Promise.all(u.topics.map(loadTopic))); same([plan.length, new Set(plan.map(x => x.topic.id)).size], [10, Math.min(10, u.topics.length)], `unitcheck.js: ${u.id} asks every topic`); }
const both = merge(r.state, play(P.empty(), [{ topic: 'moles' }], T0 + 5).state);
same([both.topics.conc.done, both.topics.moles.tries, merge(null, null).topics], [true, 1, {}], 'merge.js: two devices');
same(merge(r.state, r.state), r.state, 'merge.js: same thing twice');

/* ---- assignments, locks, numbers for the teacher ---- */
{ const K = await use('js/brain/tasks.js'), C = await use('js/brain/classroom.js'), at = d => new Date(T0 + d * DAY).toISOString(), st = play(P.empty(), many(Math.ceil(SCORE.done / SCORE.gain[1]))).state;
  const task = (topics, due, lock, target = 80) => ({ id: 'a', topics, target, due: at(due), lock }), mine = (tasks, closed = []) => ({ tasks, closed }), why = (m, topic, unit, s = st) => K.closedBy(m, s, T0, topic, unit);
  same([K.reached('conc', 80, st), K.reached('conc', 100, st), K.reached('moles', 80, st)], [true, false, false], 'tasks.js: what counts as done');
  same([why(mine([task(['moles'], 3, 'late')]), 'atom', 'matter'), why(mine([task(['moles'], -1, 'late')]), 'atom', 'matter'), why(mine([task(['moles'], -1, 'late')]), 'moles', 'mole'), why(mine([task(['moles'], 3, 'now')]), 'atom', 'matter'), why(mine([task(['conc'], -1, 'now')]), 'atom', 'matter'), why(mine([task(['moles'], -1, 'no')]), 'atom', 'matter')], [null, 'task', null, 'task', null, null], 'tasks.js: when other topics are locked');
  same([why(mine([], ['matter']), 'atom', 'matter'), why(mine([task(['atom'], 3, 'no')], ['matter']), 'atom', 'matter'), why({ teacher: true, ...mine([], ['matter']) }, 'atom', 'matter'), why(null, 'atom', 'matter'), why(mine([task(['moles'], 3, 'now')]), null, 'matter')], ['unit', null, null, null, 'task'], 'tasks.js: units the teacher closed');
  const kid = (id, solved, correct, extra = {}) => ({ id, name: id, solved, correct, days: 1, last: at(-1), topics: st.topics, stickers: st.stickers, ...extra }), data = { students: [kid('a', 10, 9), kid('b', 20, 5), kid('c', 0, 0, { last: null, topics: null, stickers: null })], tasks: [task(['conc'], -1, 'no')], days: [{ day: '2026-12-20', solved: 30, correct: 14, students: 2 }] };
  same(C.attention(data, T0).map(x => x.student.id + x.why), ['clate', 'bwrong'], 'classroom.js: who needs help'); const t = C.totals(data); same([t.active, t.students, t.solved, t.right], [2, 3, 30, 47], 'classroom.js: totals');
  const days = C.everyDay(data.days, 7, '2026-12-25'); same([days.length, days[0].day, days[1].solved, days[6].solved], [7, '2026-12-19', 30, 0], 'classroom.js: every day of the week'); const g = C.progressOf(data.tasks[0], data.students, T0); same([g.done.length, g.open.map(r => r.student.id)], [2, ['c']], 'classroom.js: an assignment'); }

/* ---- 4b. typed answers ---- */
const { judge, numberOf } = await use('js/brain/judge.js'), { build } = await use('js/brain/problem.js');
let typedKinds = 0;
for (const u of UNITS) for (const id of u.topics) { const t = await loadTopic(id).catch(() => null); if (t) for (const kind of Object.keys(t.problems)) for (const seed of [1, 2, 3, 5, 6, 7]) {
  const p = build(t, kind, seed); if (!p.entry) continue; typedKinds++;
  for (const o of p.options) {          // writing any of the four answers must give exactly that answer
    const j = judge(p, p.entry.type === 'list' ? o.text.split(', ').map(Number) : { value: numberOf(o.text).value, text: '' });
    if (j.right !== o.right || j.mistake !== o.mistake) bad.push(`judge.js: ${p.code}: writing ${o.text} gives ${j.right ? 'right' : j.mistake}`);
  }
} }
same(typedKinds > 250, true, 'problem.js: enough typed problems');
const back = { unit: 'г', options: [{ text: '5.867', right: true, mistake: null }, { text: '17.6', right: false, mistake: 'massratio' }] }, says = (v, text) => { const j = judge(back, { value: v, text }); return j.right || j.mistake || j.note; };
same([says(5.87, '5.87'), says(5.9, '5.9'), says(5.8, '5.8'), says(6, '6'), says(17.6, '17.6'), says(58.67, '58.67'), says(-5.867, '-5.867'), says(3, '3')], [true, true, true, 'round', 'massratio', 'ten', 'sign', 'far'], 'judge.js: rounding and other slips');

/* ---- 4c. drawings: particles never cut into each other, formulas stay inside the picture ---- */
const { scatter } = await use('js/ui/scatter.js');
for (const [n, box, rad] of [[24, [30, 126, 160, 94], 11.5], [26, [44, 60, 132, 120], 8], [12, [44, 190, 132, 26], 8], [50, [42, 60, 136, 160], 6.5]]) {
  const P = scatter(n, box, rad), near = Math.min(...P.flatMap((a, i) => P.slice(0, i).map(b => Math.hypot(a[0] - b[0], a[1] - b[1]))));
  if (near < 2 * rad - 1.5) bad.push(`scatter.js: ${n} particles of radius ${rad} overlap: ${near.toFixed(1)}`);
  if (P.some(([x, y]) => x < box[0] - 0.1 || x > box[0] + box[2] + 0.1 || y < box[1] - 0.1 || y > box[1] + box[3] + 0.1)) bad.push('scatter.js: a particle left its box');
}

/* ---- 5. the report names the right files ---- */
const L = await use('js/core/log.js');
same(L.filesFrom('Error\n at x (https://a.b/js/ui/ring.js:12:3)\n at y (https://a.b/js/screens/home.js:9:1)', 'js/main.js'), ['js/ui/ring.js:12', 'js/screens/home.js:9'], 'log.js: files from an error');

console.log(bad.length ? bad.join('\n') + `\n\n${bad.length} problem(s)` : `all fine (${files.length} files)`);
process.exit(bad.length ? 1 : 0);
