// #sounds: the teacher listens to the sound sets and compares them. Not linked in the menu, in English on purpose like #debug
import { h } from '../core/h.js';
import { prefs, setPref } from '../core/prefs.js';
import { SETS, WHEN, BEST } from '../../content/sounds.js';
import { play, prepare, current } from '../ui/sound.js';
import { button } from '../ui/bits.js';

export function render({ redraw }) {
  Object.keys(SETS).forEach(prepare);
  return h('div.list.sounds', h('h1', 'Sounds'), h('p', 'Press a button to hear it. "Use this set" changes only this device. Students hear the set marked "for everyone".'), !prefs.sound && h('p.red', 'Sound is switched off in the settings.'),
    Object.entries(SETS).map(([id, s]) => h('section.sound-set' + (id === current() ? '.now' : ''), h('header', h('h2', s.name), id === BEST && h('span.tag', 'for everyone'), id === current() ? h('b', 'playing on this device') : button('Use this set', () => { setPref('set', id); redraw(); }, 'second')),
      h('p', s.about), h('div.row', { 'data-own': true }, Object.entries(WHEN).map(([k, name]) => h('button.pick-topic', { type: 'button', onclick: () => play(k, id) }, name))))));
}
