// Step "explore": sliders change a picture; the student has to reach a goal.
import { h, add } from '../core/h.js';
import { rich } from '../core/rich.js';
import { scene } from '../ui/scenes.js';
import { sliders } from '../ui/slider.js';
import { STUCK } from '../core/config.js';

export default function explore(step, api) {
  const x = { ...step.start }, hits = new Set(); let misses = 0;
  const picture = h('div.picture'), readout = h('div.readout');

  function draw() {
    picture.replaceChildren(scene(step.scene(x)));
    readout.replaceChildren(); add(readout, [h('div', rich(step.readout(x))), h('small', rich(step.unit))]);
  }
  function judge() {                       // on letting go of a slider, not while it moves
    if (hits.size >= step.need) return;
    if (!step.hit(x)) { api.say('idle', step.tell(x)); if (++misses >= STUCK.tries) api.skip(); return; }
    hits.add(step.same(x));
    if (hits.size >= step.need) { api.say('ok', step.ok); api.done(); } else api.say('ok', step.more);
  }
  const list = sliders(step.sliders, x, draw, judge);
  draw(); api.say('idle', step.tell(x));
  return h('div.explore', picture, h('div.controls', readout, list));
}
