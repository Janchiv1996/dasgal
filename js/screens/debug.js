// #debug: for the teacher and for fixing, not linked in the menu. In English on purpose.
import { h } from '../core/h.js';
import { VERSION, SERVER } from '../core/config.js';
import { getEvents, report } from '../core/log.js';
import { store } from '../data/store.js';
import { checkContent } from '../brain/check.js';
import { moods, drop } from '../ui/drop.js';
import { button } from '../ui/bits.js';

export async function render() {
  const out = h('pre', 'not run yet');
  const run = button('Check all content', async () => { out.textContent = 'checking...'; const bad = await checkContent(150); out.textContent = bad.length ? bad.join('\n') : 'all content is fine'; });
  return h('div.list.debug', h('h1', 'Debug'),
    h('p', `version ${VERSION}, ${SERVER ? 'server ' + SERVER.url : 'no server, progress on this device'}, ${store.user ? store.user.email : 'guest'}`),
    h('h2', 'Content'), run, out,
    h('h2', 'Report'), h('pre', report()),
    h('h2', 'Last events'), h('pre', getEvents().map(e => `${e.t}  ${e.what}  ${e.data === undefined ? '' : JSON.stringify(e.data)}`).join('\n') || 'none'),
    h('h2', 'Progress'), h('pre', JSON.stringify(store.state, null, 1)),
    h('h2', 'Drop moods'), h('div.row', moods.map(m => h('figure.mood', drop(m, { size: 90 }), h('figcaption', m)))));
}
