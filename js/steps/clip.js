// Step "clip": a short 3D film with captions at the start of a lesson. The student may go on at any time.
import { h } from '../core/h.js';
import { clip as film } from '../ui/clip.js';

export default function clip(step, api) {
  api.say('idle', step.ok); api.done();
  return h('div.watch', film(step.clip, { auto: true }));
}
