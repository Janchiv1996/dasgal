// The recorder beside the chat with Claude. It is the site's own recording page (js/screens/voice.js) with another place for the recordings (keep.js here).
// Made into one folder for publishing by tools/recorder/build.py
import { render } from '../../js/screens/voice.js';
import * as keep from './keep.js';
import { h } from '../../js/core/h.js';

const root = document.getElementById('app');
async function show() {
  const [, film, line] = location.hash.slice(1).split('-');
  try { root.replaceChildren(await render({ args: [film, line], keep })); } catch (e) { console.error(e); root.replaceChildren(h('p.voice-note', 'The page did not open. Reload it.')); }
}
await keep.open(); await show(); addEventListener('hashchange', show);
// the phone app gives pages no microphone: say it before he tries
try { const p = await globalThis.claude?.use('permissions'); if (p && await p.state('microphone') === 'unavailable') root.prepend(h('p.voice-note', 'The microphone does not work here. Open this chat on claude.ai in Chrome on a computer, and record there.')); } catch { /* not known here */ }
