// The roadmap of one subject: units open and close, topics on a winding path, the drop stands where the student is.
import { h, svg } from '../core/h.js';
import { SCORE } from '../core/config.js';
import { TOPICS, unitsOf, readyIn } from '../../content/topics.js';
import { LONG } from '../../content/movies/index.js';
import { icon } from '../ui/film.js';
import { store } from '../data/store.js';
import { topicOf, resume } from '../brain/progress.js';
import { has, unitBadge, unitOpen, pending, isFull } from '../brain/badges.js';
import { scene } from '../ui/scenes.js';
import { drop } from '../ui/drop.js';
import { play } from '../ui/sound.js';
import { sticker, link, lock } from '../ui/bits.js';
import { whyClosed, wayTo } from '../ui/locked.js';
import { holding } from '../brain/tasks.js';
import { T } from '../../content/text.js';

const WAVE = 22, GAP = 30, R = 71, AROUND = Math.round(2 * Math.PI * R);      // every second topic stands lower; room under a name; the ring round a topic

function stop(id, now) {
  const t = TOPICS[id], s = topicOf(store.state, id), done = !!store.state.stickers[id], share = Math.min(1, s.score / SCORE.done), here = id === now.topic, shut = whyClosed(id);
  const inside = [h('span.disc', scene(t.art), svg(`<svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="${R}" fill="none" stroke="#E6EBF2" stroke-width="12"/>${share ? `<circle cx="80" cy="80" r="${R}" fill="none" stroke="${done ? '#2ED158' : '#1E7BFF'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Math.round(AROUND * share)} 999" transform="rotate(-90 80 80)"/>` : ''}</svg>`, 'around'), done && (isFull(id, store.state) ? h('b.tick.star', { title: T.party.full }, '★') : h('b.tick', '✓')), shut && h('b.tick.shut-mark', lock())),
    h('span.name', h('strong', t.mn), h('span.en', `(${t.en})`), !t.ready && h('small', T.home.soon))];
  const cls = 'stop' + (done ? '.done' : '') + (here ? '.here' : '') + (t.ready ? '' : '.soon') + (shut ? '.closed' : '');
  const el = t.ready ? h('a.' + cls, { href: (store.state.lessons[id] ? '#practice-' : '#lesson-') + id }, inside) : h('div.' + cls, inside);
  if (here) el.firstChild.append(h('span.me-here', drop('happy', { size: 64 })));
  return el;
}

// the last stop of a unit: the check, with the scientist waiting on it
function checkStop(u, now) {
  const done = store.state.stickers, got = has('unit:' + u.id, done), open = unitOpen(u.id, done) && !whyClosed(null, u.id), here = now.check === u.id;
  const inside = [h('span.disc', h('span.scene', sticker(unitBadge(u.id), got)), got && h('b.tick', '✓')), h('span.name', h('strong', T.unitCheck.title), h('small', T.unitCheck.line))];
  const cls = 'stop.exam' + (got ? '.done' : '') + (here ? '.here' : '') + (open ? '' : '.shut');
  const el = open ? h('a.' + cls, { href: '#check-' + u.id }, inside) : h('div.' + cls, { title: T.unitCheck.locked }, inside);
  if (here) el.firstChild.append(h('span.me-here', drop('proud', { size: 64 })));
  return el;
}

// the topics of a unit in rows, left to right, then back: as many in a row as the screen allows
function trail(u, now) {
  const stops = [...u.topics.map(id => stop(id, now)), checkStop(u, now)], line = h('span.line'), el = h('div.trail', line, stops);
  const lay = () => {
    const w = el.clientWidth; if (!w) return;
    // every row is as high as its longest name needs, so names never reach the next circle
    const cols = w > 1000 ? 5 : w > 780 ? 4 : w > 560 ? 3 : 2, cell = w / cols, tops = [0], middle = stops[0].querySelector('.disc').offsetHeight / 2;
    stops.forEach((s, i) => { const r = Math.floor(i / cols), n = s.querySelector('.name'); tops[r + 1] = Math.max(tops[r + 1] || 0, tops[r] + (i % cols % 2 ? WAVE : 0) + n.offsetTop + n.offsetHeight + GAP); });
    const tall = tops.at(-1), at = stops.map((_, i) => { const r = Math.floor(i / cols), c = i % cols; return [((r % 2 ? cols - 1 - c : c) + 0.5) * cell, tops[r] + (c % 2 ? WAVE : 0) + middle]; });
    stops.forEach((s, i) => { s.style.left = at[i][0] - 105 + 'px'; s.style.top = at[i][1] - middle + 'px'; });
    const d = at.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = at[i - 1]; return Math.abs(x - a) < 1 ? `L${x} ${y}` : `C${(a + x) / 2} ${b} ${(a + x) / 2} ${y} ${x} ${y}`; }).join(' ');
    el.style.height = tall + 'px';
    line.replaceChildren(svg(`<svg width="${w}" height="${tall}" viewBox="0 0 ${w} ${tall}" aria-hidden="true"><path d="${d}" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#C5CFDB" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 20"/></svg>`));
  };
  new ResizeObserver(() => requestAnimationFrame(lay)).observe(el);
  document.fonts?.ready.then(() => requestAnimationFrame(lay));
  return el;
}

// one unit: a row that opens on a click. The topics are drawn when it opens for the first time
function unit(u, i, now, open) {
  const finished = store.state.stickers, done = u.topics.filter(id => finished[id]).length, n = u.topics.length, badge = unitBadge(u.id), got = has('unit:' + u.id, finished), body = h('div.unit-body', { id: 'body-' + u.id });
  const head = h('button.unit-head', { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'body-' + u.id, onclick: () => open(el, true) },
    sticker(badge, got), h('span.words', h('span.lead', T.road.unit(i + 1) + ', ' + u.grade), h('strong', u.mn), h('span.en', `(${u.en})`)),
    h('span.how', h('span', got ? T.road.won(badge.name) : T.road.done(done, n)), h('span.track', h('i' + (done === n ? '.full' : ''), { style: { width: done / n * 100 + '%' } }))),
    svg('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9 L12 16 L19 9" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'arrow'));
  const el = h('section.unit.u' + i % 3, { id: 'unit-' + u.id }, head, body);
  el.set = on => {
    if (on && !body.firstChild) body.append(h('div.fold', LONG[u.id] && h('a.unit-film', { href: '#film-' + u.id }, icon('play'), h('span', h('small', `${T.movie.unit}, ${T.movie.minutes}`), h('strong', LONG[u.id].mn))), h('p.rule', T.road.prize), trail(u, now)));
    el.classList.toggle('open', on); head.setAttribute('aria-expanded', String(on)); body.inert = !on;
  };
  el.set(false);
  return el;
}

export function render({ route }) {
  const units = unitsOf(route), wait = pending(store.state.stickers), now = resume(readyIn(route), store.state), ids = units.flatMap(u => u.topics), done = ids.filter(id => store.state.stickers[id]).length;
  const first = holding(store.mine, store.state, Date.now()).flatMap(t => t.left).find(t => TOPICS[t]?.subject === route);
  if (first) Object.assign(now, { topic: first, started: true, href: wayTo(first) });       // the assignment that keeps the rest closed
  else if (wait?.subject === route) { now.check = wait.id; now.topic = null; now.started = true; now.href = '#check-' + wait.id; }
  const name = now.check ? [h('span', wait.mn), h('strong', T.unitCheck.title)] : [h('span', T.road.now), h('strong', TOPICS[now.topic].mn)];
  // one unit is open at a time, so the page stays short
  const open = (el, byHand) => { const on = !el.classList.contains('open'); rows.forEach(r => r.set(r === el && on)); if (byHand) play(on ? 'open' : 'close'); if (byHand && on) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 330); };
  const rows = units.map((u, i) => unit(u, i, now, open)), mine = rows[units.findIndex(u => u.id === now.check || u.topics.includes(now.topic))];
  open(mine);
  const page = h('div.road', h('header.road-top', h('div', h('h1', T.subject[route]), h('p', T.road.count(units.length, ids.length) + '. ' + T.road.done(done, ids.length))),
    h('div.go-bar', h('div', name), link(now.started ? T.home.go : T.home.start, now.href))), h('div.units', { 'data-own': true }, rows));
  return page;
}
