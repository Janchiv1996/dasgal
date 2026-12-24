// The roadmap of one subject: units one under another, topics on a winding path, the drop stands where the student is.
import { h, svg } from '../core/h.js';
import { SCORE } from '../core/config.js';
import { TOPICS, unitsOf, readyIn } from '../../content/topics.js';
import { store } from '../data/store.js';
import { topicOf, resume } from '../brain/progress.js';
import { has, unitBadge, unitOpen, pending } from '../brain/badges.js';
import { scene } from '../ui/scenes.js';
import { drop } from '../ui/drop.js';
import { sticker, link } from '../ui/bits.js';
import { T } from '../../content/text.js';

// the path swings right and left; height of one topic; how far it swings (px, same numbers in css/road.css)
const BEND = [0, 1, 0, -1], ROW = 252, SMALL = matchMedia('(max-width: 900px)').matches, WIDE = SMALL ? 340 : 400, SWING = SMALL ? 72 : 110;
const R = 71, AROUND = Math.round(2 * Math.PI * R);

function stop(id, i, now) {
  const t = TOPICS[id], s = topicOf(store.state, id), done = !!store.state.stickers[id], share = Math.min(1, s.score / SCORE.done), here = id === now.topic;
  const inside = [h('span.disc', scene(t.art), svg(`<svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="${R}" fill="none" stroke="#E6EBF2" stroke-width="12"/>${share ? `<circle cx="80" cy="80" r="${R}" fill="none" stroke="${done ? '#2ED158' : '#1E7BFF'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Math.round(AROUND * share)} 999" transform="rotate(-90 80 80)"/>` : ''}</svg>`, 'around'), done && h('b.tick', '✓')),
    h('span.name', h('strong', t.mn), h('span.en', `(${t.en})`), !t.ready && h('small', T.home.soon))];
  const cls = 'stop' + (done ? '.done' : '') + (here ? '.here' : '') + (t.ready ? '' : '.soon'), style = { '--x': BEND[i % 4] };
  const el = t.ready ? h('a.' + cls, { href: (store.state.lessons[id] ? '#practice-' : '#lesson-') + id, style }, inside) : h('div.' + cls, { style }, inside);
  if (here) el.append(h('span.me-here', drop('happy', { size: 92 })));
  return el;
}

// the last stop of a unit: the check, with the scientist waiting on it
function checkStop(u, i, now) {
  const done = store.state.stickers, got = has('unit:' + u.id, done), open = unitOpen(u.id, done), here = now.check === u.id;
  const inside = [h('span.disc', h('span.scene', sticker(unitBadge(u.id), got)), got && h('b.tick', '✓')), h('span.name', h('strong', T.unitCheck.title), h('small', T.unitCheck.line))];
  const cls = 'stop.exam' + (got ? '.done' : '') + (here ? '.here' : '') + (open ? '' : '.shut'), style = { '--x': BEND[i % 4] };
  const el = open ? h('a.' + cls, { href: '#check-' + u.id, style }, inside) : h('div.' + cls, { style, title: T.unitCheck.locked }, inside);
  if (here) el.append(h('span.me-here', drop('proud', { size: 92 })));
  return el;
}

function unit(u, i, now) {
  const done = u.topics.filter(id => store.state.stickers[id]).length, badge = unitBadge(u.id), n = u.topics.length, rows = n + 1;
  const points = Array.from({ length: rows }, (_, k) => [WIDE / 2 + BEND[k % 4] * SWING, k * ROW + 80]);
  const d = points.map(([x, y], k) => k ? `C${points[k - 1][0]} ${y - ROW / 2} ${x} ${y - ROW / 2} ${x} ${y}` : `M${x} ${y}`).join(' ');
  return h('section.unit.u' + i % 3, { id: 'unit-' + u.id }, h('div.in',
    h('header', h('p.lead', T.road.unit(i + 1) + ', ' + u.grade), h('h2', u.mn), h('p.en', `(${u.en})`), h('p', T.road.done(done, n)), h('span.track', h('i' + (done === n ? '.full' : ''), { style: { width: done / n * 100 + '%' } })),
      badge && h('div.prize', sticker(badge, has('unit:' + u.id, store.state.stickers)), h('span', has('unit:' + u.id, store.state.stickers) ? h('strong', badge.name) : T.road.prize))),
    h('div.trail', { style: { height: rows * ROW + 'px' } }, svg(`<svg viewBox="0 0 ${WIDE} ${rows * ROW}" aria-hidden="true"><path d="${d}" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#C5CFDB" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 20"/></svg>`, 'line'), u.topics.map((id, k) => stop(id, k, now)), checkStop(u, n, now))));
}

export function render({ route }) {
  const units = unitsOf(route), wait = pending(store.state.stickers), now = resume(readyIn(route), store.state), ids = units.flatMap(u => u.topics), done = ids.filter(id => store.state.stickers[id]).length;
  if (wait?.subject === route) { now.check = wait.id; now.topic = null; now.started = true; now.href = '#check-' + wait.id; }
  const name = wait && now.check ? [h('span', wait.mn), h('strong', T.unitCheck.title)] : [h('span', T.road.now), h('strong', TOPICS[now.topic].mn)];
  const page = h('div.road', h('header.road-top', h('div.in', h('div', h('h1', T.subject[route]), h('p', T.road.count(units.length, ids.length) + '. ' + T.road.done(done, ids.length))),
    h('nav', units.map((u, i) => h('button.jump', { type: 'button', onclick: () => document.getElementById('unit-' + u.id).scrollIntoView({ behavior: 'smooth' }) }, `${i + 1}. ${u.mn}`))))), units.map((u, i) => unit(u, i, now)),
    h('div.go-bar', h('div', name), link(now.started ? T.home.go : T.home.start, now.href)));
  if (now.started) setTimeout(() => page.querySelector('.here')?.scrollIntoView({ block: 'center' }), 60);     // open at the student's place
  return page;
}
