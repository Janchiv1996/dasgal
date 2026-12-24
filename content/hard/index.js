// Which file holds the long problems of a topic. In that file: export default { topic: { problems, mistakes } }
// two files with problems of the same topic
const both = (a, b) => () => Promise.all([a(), b()]).then(([x, y]) => ({ default: Object.fromEntries([...new Set([...Object.keys(x.default), ...Object.keys(y.default)])].map(t => [t, { problems: { ...x.default[t]?.problems, ...y.default[t]?.problems }, mistakes: { ...x.default[t]?.mistakes, ...y.default[t]?.mistakes } }])) }));
const mole2 = () => import('./mole2.js'), mole = () => import('./mole.js'), react = () => import('./react.js'), energy = () => import('./energy.js'), equil = () => import('./equil.js'), phys = () => import('./phys.js'), organic = () => import('./organic.js');
export const HARD = {
  moles: mole, empirical: mole, reacting: mole, limiting: both(mole, mole2), yield: both(mole, mole2), gasvolume: both(mole, mole2),
  atom: react, conc: both(react, mole2), titration: react, oxidation: react,
  heat: energy, hess: energy, rate: energy, gaslaws: energy,
  kc: equil, ph: equil, weak: equil, buffer: equil, ksp: equil,
  ratelaw: phys, entropy: phys, cells: phys, electrolysis: phys, nuclear: phys,
  alkanes: organic, alcohols: organic, esters: organic,
};
