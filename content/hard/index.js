// Which file holds the long problems of a topic. In that file: export default { topic: { problems, mistakes } }
const mole = () => import('./mole.js'), react = () => import('./react.js'), energy = () => import('./energy.js'), equil = () => import('./equil.js'), phys = () => import('./phys.js'), organic = () => import('./organic.js');
export const HARD = {
  moles: mole, empirical: mole, reacting: mole, limiting: mole, yield: mole, gasvolume: mole,
  atom: react, conc: react, titration: react, oxidation: react,
  heat: energy, hess: energy, rate: energy, gaslaws: energy,
  kc: equil, ph: equil, weak: equil, buffer: equil, ksp: equil,
  ratelaw: phys, entropy: phys, cells: phys, electrolysis: phys, nuclear: phys,
  alkanes: organic, alcohols: organic, esters: organic,
};
