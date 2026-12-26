// The short films of the lessons: one for every page of the explanation part (content/<topic>/learn.js). How they play: js/ui/movie.js
// A topic with films of its own is in FILMS. Every other page gets a film from its text and drawing, with the 3D clip from CLIP_OF first.
// ORDER: the way through a lesson. l: lecture is always first. Numbers: pages of the explanation, each with its problems.
//        p predict, e explore, m molecule, k link, s solve: the steps of content/<topic>/lesson.js
// LONG: the long film at the start of a unit, a script from content/voice/
const mole = () => import('./mole.js'), react = () => import('./react.js'), solution = () => import('./solution.js');
export const FILMS = { moles: mole, empirical: mole, reacting: mole, balance: react, limiting: react, yield: react, gasvolume: solution, conc: solution, titration: solution };
export const LONG = { mole: { mn: 'Гар дулаацуулагч яагаад халдаг вэ?', en: 'how a hand warmer works', film: () => import('../voice/warm.js') } };

// topic: { page: clip }
export const CLIP_OF = {
  states: { 1: 'states' }, mixtures: { 3: 'mixtures' }, atom: { 1: 'atom' }, shells: { 1: 'shells' }, groups: { 2: 'groups' }, ionic: { 2: 'ionic', 3: 'hit' }, covalent: { 1: 'covalent' }, formulas: { 1: 'formulas' },
  acids: { 3: 'acids' }, salts: { 2: 'salts' }, oxidation: { 3: 'oxidation' }, metals: { 2: 'metals' }, iontests: { 1: 'iontests' }, heat: { 1: 'heat' }, hess: { 1: 'hess' }, rate: { 2: 'collide' }, equilibrium: { 1: 'equilibrium' },
  orbitals: { 1: 'orbitals' }, ionization: { 3: 'ionization' }, shapes: { 1: 'shapes' }, polarity: { 2: 'polarity' }, forces: { 1: 'forces' }, lattices: { 3: 'hit' }, gaslaws: { 1: 'gaslaws' },
  kc: { 3: 'kc' }, ph: { 1: 'ph' }, weak: { 2: 'weak' }, buffer: { 1: 'buffer' }, ksp: { 1: 'ksp' }, ratelaw: { 4: 'ratelaw' }, entropy: { 1: 'entropy' }, cells: { 2: 'cell' }, electrolysis: { 1: 'electrolysis' }, transition: { 4: 'transition' }, nuclear: { 2: 'nuclear' },
  naming: { 4: 'naming' }, isomers: { 3: 'mirror' }, alkanes: { 1: 'alkanes' }, alkenes: { 1: 'alkenes' }, alcohols: { 2: 'alcohols' }, carbonyl: { 2: 'carbonyl' }, esters: { 3: 'esters' }, arenes: { 1: 'benzene' }, amines: { 3: 'amines' }, polymers: { 1: 'polymer' },
  enzyme: { 1: 'enzyme' }, osmosis: { 1: 'osmosis' }, respiration: { 1: 'respiration' }, nephron: { 2: 'nephron' },
};

export const ORDER = {
  states: 'p 1 2 3 e k 4 s', mixtures: 'p 1 2 3 e 4 k s', atom: 'p 1 2 k 3 e 4 5 s', shells: 'p 1 e 2 3 k s', groups: 'p 1 e 2 k 3 4 s',
  ionic: 'p 1 2 e 3 k s', covalent: 'p 1 2 e 3 k 4 s', formulas: 'p 1 k 2 e 3 4 s', balance: 'p 1 2 e 3 k s',
  moles: 'p 1 2 3 4 5 e k 6 s', empirical: 'p 1 e 2 k 3 4 5 s', reacting: 'p 1 k 2 e 3 s', limiting: 'p 1 e 2 k 3 4 5 s', yield: 'p 1 2 e 3 k 4 5 6 7 s', gasvolume: 'p 1 k 2 e 3 4 5 s', conc: 'p 1 e 2 k 3 4 5 s', titration: 'p 1 2 3 e 4 k 5 6 s',
  acids: 'p 1 k 2 3 e s', salts: 'p 1 2 e 3 k s', oxidation: 'p 1 e 2 3 k 4 5 s', metals: 'p 1 2 e 3 4 k s', iontests: 'p 1 2 e k 3 4 5 s',
  heat: 'p 1 2 k 3 4 e 5 s', hess: 'p 1 e 2 k 3 4 5 s', rate: 'p 1 2 3 e 4 k 5 s', equilibrium: 'p 1 2 k 3 e s',
  orbitals: 'p 1 e 2 3 4 k s', ionization: 'p 1 2 3 k 4 e s', shapes: 'p 1 2 e m 3 k s', polarity: 'p 1 e 2 3 k m s', forces: 'p 1 2 e 3 k s', lattices: 'p 1 2 e 3 4 k s', gaslaws: 'p 1 k 2 e 3 4 5 6 s',
  kc: 'p 1 2 e 3 k 4 5 s', ph: 'p 1 e 2 3 4 k 5 s', weak: 'p 1 2 k 3 e 4 5 s', buffer: 'p 1 k 2 3 e 4 5 s', ksp: 'p 1 2 3 4 e k 5 s',
  ratelaw: 'p 1 2 3 4 e 5 k 6 s', entropy: 'p 1 2 3 k 4 e 5 s', cells: 'p 1 2 k 3 e 4 5 s', electrolysis: 'p 1 2 3 k 4 e 5 s', transition: 'p 1 2 3 e 4 k s', nuclear: 'p 1 2 3 k 4 e 5 s',
  naming: 'p 1 e 2 3 4 k s', isomers: 'p 1 e 2 k 3 m s', alkanes: 'p 1 k 2 e 3 m 4 5 s', alkenes: 'p 1 m 2 e 3 k s', alcohols: 'p 1 m 2 e 3 4 k 5 s', carbonyl: 'p 1 m 2 e 3 k s', esters: 'p 1 2 e m 3 k 4 s', arenes: 'p 1 e m 2 k 3 s', amines: 'p 1 2 m k 3 e 4 s', polymers: 'p 1 2 e 3 k 4 s',
  enzyme: 'p 1 2 e 3 k s', osmosis: 'p 1 2 k 3 4 e s', respiration: 'p 1 e 2 3 k s', nephron: 'p 1 2 3 e 4 k s',
};
