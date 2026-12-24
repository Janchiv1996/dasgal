// Moving pictures of the explanation film, for the kinds of problems where a drawing helps.
// note on the first picture: a word under the drawing that says what it shows
//   'topic/kind': (n, p, end) => [picture before, picture at step 1, ... picture at the last step]
// n: the numbers in the question and the data line, in reading order. end: the last number of every solution step.
// A picture is a drawing from js/ui/scenes.js; between two of the same kind the numbers glide. Fewer pictures than steps is fine.
// A kind that is not here gets a film without a drawing. Nothing else has to change.
const cap = (x, lo, hi) => Math.max(lo, Math.min(hi, x)), top = l => Math.max(...l.map(Math.abs)) || 1;
const beaker = (mol, cm3) => ({ kind: 'beaker', n: cap(Math.round(mol * 100), 1, 60), v: cap(cm3 / 10, 8, 100) });
const bars = (v, l, hot, note = 'масс') => ({ kind: 'bars', v, l, hot, note });
const grow = (v, l) => v.map((_, i) => bars(v.map((x, k) => (k <= i ? x : top(v) * 0.01)), l, i, 'урвалын хурд'));
const names = p => [...(p.given || '').matchAll(/M\(([^)]+)\)/g)].map(m => m[1]);
const ph = v => [{ kind: 'scale', ph: 7 }, { kind: 'scale', ph: v }];
const heat = dh => { const d = cap(dh, -1, 1) * 38; return [{ kind: 'profile', a: 50, b: 50, top: 78 }, { kind: 'profile', a: 50 - d / 2, b: 50 + d / 2, top: 84 }]; };
const half = (x0, steps) => [{ kind: 'plot', id: 'half', x: 0 }, { kind: 'plot', id: 'half', x: cap(steps / 4, 0, 1) }];
const answer = p => Number(p.answer.replace('−', '-').replace(/[^\d.-].*$/, ''));

export const FILM = {
  'conc/prepare': (n, p, e) => [beaker(0.01, n.find((x, i) => i > 0 && x >= 100 && x <= 1000) || 500), beaker(e[0], n.find((x, i) => i > 0 && x >= 100 && x <= 1000) || 500)],
  'conc/findmoles': (n, p) => [beaker(n[0], 1000), beaker(answer(p), n[1])],
  'conc/findmass': (n, p, e) => [beaker(n[0], 1000), beaker(n[0] * n[1] / 1000, n[1])],
  'titration/dilute': n => [{ kind: 'beaker', n: 14, v: cap(n[1] / n[2] * 90, 14, 90) }, { kind: 'beaker', n: 14, v: 90 }],
  'titration/titrate': () => [{ kind: 'burette', v: 5, color: '#EAF4FF' }, { kind: 'burette', v: 55, color: '#EAF4FF' }, { kind: 'burette', v: 88, color: '#FFB3D1' }],
  'titration/ratio': () => [{ kind: 'burette', v: 5, color: '#EAF4FF' }, { kind: 'burette', v: 55, color: '#EAF4FF' }, { kind: 'burette', v: 88, color: '#FFB3D1' }],
  'reacting/mass': (n, p, e) => [bars([e[0], e[0] * 0.01], names(p), 0, 'моль'), bars([e[0], e[0] * 0.01], names(p), 0, 'моль'), bars([e[0], e[1]], names(p), 1, 'моль')],
  'reacting/back': (n, p, e) => [bars([e[0] * 0.01, e[0]], names(p), 1, 'моль'), bars([e[0] * 0.01, e[0]], names(p), 1, 'моль'), bars([e[1], e[0]], names(p), 0, 'моль')],
  'yield/yield': n => [bars([n[0], n[0] * 0.01], ['онол', 'туршилт'], 0), bars([n[0], n[1]], ['онол', 'туршилт'], 1)],
  'yield/purity': n => [bars([n[0], n[0] * 0.01], ['чулуу', 'CaCO₃'], 0), bars([n[0], n[1]], ['чулуу', 'CaCO₃'], 1)],
  'gasvolume/volume': n => [{ kind: 'piston', v: 12, n: 2 }, { kind: 'piston', v: cap(n[0] * 45, 20, 95), n: cap(Math.round(n[0] * 14), 3, 26) }],
  'gaslaws/boyle': n => { const v2 = n[0] * n[1] / n[2], m = Math.max(n[0], v2) / 88; return [{ kind: 'piston', v: cap(n[0] / m, 14, 92), n: 12 }, { kind: 'piston', v: cap(v2 / m, 14, 92), n: 12 }]; },
  'gaslaws/combined': (n, p) => { const v2 = answer(p), m = Math.max(n[0], v2) / 88; return [{ kind: 'piston', v: cap(n[0] / m, 14, 92), n: 12, hot: 0.1 }, { kind: 'piston', v: cap(v2 / m, 14, 92), n: 12, hot: v2 > n[0] ? 1 : 0.05 }]; },
  'atom/neutrons': n => { const [z, a] = [Math.min(...n.slice(0, 2)), Math.max(...n.slice(0, 2))]; return [{ kind: 'nucleus', p: z, n: 0, e: 0 }, { kind: 'nucleus', p: z, n: a - z, e: 0 }]; },
  'atom/ions': (n, p) => { const [z, a] = n.slice(-2), e = answer(p); return [{ kind: 'nucleus', p: z, n: a - z, e: z }, { kind: 'nucleus', p: z, n: a - z, e }]; },
  'shells/write': (n, p) => { const l = p.answer.split(', ').map(Number); return l.map((_, i) => ({ kind: 'shells', list: l.slice(0, i + 1) })); },
  'heat/molar': (n, p) => heat(answer(p)), 'heat/bonds': (n, p) => heat(answer(p)), 'hess/formation': (n, p) => heat(answer(p)), 'hess/cycle': (n, p) => heat(answer(p)), 'hess/scale': (n, p) => heat(answer(p)),
  'rate/average': n => [{ kind: 'plot', id: 'rate', x: cap(n[0] / 80, 0.05, 0.9) }, { kind: 'plot', id: 'rate', x: cap(n[2] / 80, 0.1, 0.95) }],
  'rate/temperature': (n, p) => { const k = Math.round(Math.log(answer(p)) / Math.log(n[1])), v = Array.from({ length: Math.min(k, 5) + 1 }, (_, i) => n[1] ** i), l = v.map((_, i) => `${n[2] + i * 10}°`); return grow(v, l); },
  'ratelaw/halflife': (n, p) => half(0, Math.log2(n.find(x => x > answer(p)) / answer(p)) || 2), 'nuclear/left': (n, p) => half(0, Math.log2(n[0] / answer(p)) || 2),
  'ph/strong': (n, p) => ph(answer(p)), 'ph/base': (n, p) => ph(answer(p)), 'ph/mix': (n, p) => ph(answer(p)), 'weak/phweak': (n, p) => ph(answer(p)), 'buffer/value': (n, p) => ph(answer(p)), 'buffer/make': (n, p) => ph(answer(p)),
  'polymers/units': () => [{ kind: 'beadchain', n: 1 }, { kind: 'beadchain', n: 12 }],
  'osmosis/percent': n => [bars([n[0], n[0] * 0.01], ['өмнө', 'дараа'], 0), bars([n[0], n[1]], ['өмнө', 'дараа'], 1)],
  'nephron/amount': (n, p) => [bars([n[0], n[0] * 0.01], ['анхдагч', 'эцсийн'], 0, 'шээс, л'), bars([n[0], answer(p)], ['анхдагч', 'эцсийн'], 1, 'шээс, л')],
};

// a 3D clip that shows the idea of a whole topic: played in the film when the problem has no drawing of its own
export const TOPIC_CLIP = { states: 'states', atom: 'atom', isotopes: 'atom', ionic: 'ionic', balance: 'water', rate: 'collide', shapes: 'shapes', cells: 'cell', lattices: 'hit', polymers: 'polymer', osmosis: 'osmosis', isomers: 'mirror', arenes: 'benzene' };
