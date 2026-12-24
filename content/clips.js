// All clips. The key is the file name in assets/clips/ (.mp4 and a .jpg picture), unless file: says another one. A topic's own clip has the topic's name.
//   say: the words beside the film, [second, text]. They are not in the film, so a word can change without filming again
//   topic: the topic it belongs to, when it is not the topic's own clip   long: seconds   soon: true = not filmed yet; lessons and lists leave it out
// The words are in content/clips/: nine, ten, eleven, twelve (with organic), bio, basic (the mole, reactions, limiting reagent once more). New films are made by tools/clips.py
import nine from './clips/nine.js';
import ten from './clips/ten.js';
import eleven from './clips/eleven.js';
import twelve from './clips/twelve.js';
import bio from './clips/bio.js';
import basic from './clips/basic.js';

export const CLIPS = { ...nine, ...ten, ...eleven, ...twelve, ...bio, ...basic };
