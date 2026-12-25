// The scripts of the recording page (#voice). lines() gives every line the same shape: { id, scene, pic, text }
import warm from './warm.js';
import short from './short.js';

export const FILMS = [warm, short];
export const lines = film => film.scenes.flatMap((s, i) => s.lines.map((x, j) => { const [pic, text] = Array.isArray(x) ? x : [s.pic, x]; return { id: `${film.id}-${i + 1}-${j + 1}`, scene: i, first: j === 0, pic, text }; }));
