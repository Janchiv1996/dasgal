// Pictures whose parts light up while they are named. Every part is p('name', ...), the script lights it with [words|name] (content/voice/).
//   const pic = picture('w2');  pic.el on the page;  pic.light(['iron'], seen)     seen: the parts that were named before
// The drawings: js/ui/show-warm.js, show-warm2.js (long video 1), show-sum.js (calculations), show-react.js (equations), show-lab.js (glassware), show-mole.js (mole, formulas, gases), show-road.js (grams to moles to grams)
import { svg } from '../core/h.js';

export const C = { ink: '#101828', grey: '#475467', line: '#98A2B3', pale: '#F2F6FB', blue: '#1160E0', sky: '#CFE4FF', red: '#C40F27', rose: '#FFE9EB', green: '#0B7A2B', mint: '#E4FAEA', heat: '#F2541B', sun: '#FFF3D6' };
export const p = (id, inner, later) => `<g data-p="${id}"${later ? ' class="later"' : ''}>${inner}</g>`;
export const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.z || 22}" font-weight="${o.w || 800}" fill="${o.f || C.ink}" text-anchor="${o.a || 'middle'}">${s}</text>`;
export const l = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || C.ink}" stroke-width="${o.w || 3}" ${o.d ? `stroke-dasharray="${o.d}"` : ''} stroke-linecap="${o.cap || 'round'}"/>`;
export const box = (x, y, w, H, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="${o.r ?? 18}" fill="${o.f || '#fff'}" stroke="${o.c || C.line}" stroke-width="${o.w ?? 3}" ${o.d ? `stroke-dasharray="${o.d}"` : ''}/>`;
export const path = (d, o = {}) => `<path d="${d}" fill="${o.f || 'none'}" stroke="${o.c || C.ink}" stroke-width="${o.w ?? 3}" stroke-linecap="round" stroke-linejoin="round" ${o.d ? `stroke-dasharray="${o.d}"` : ''}/>`;
export const arrow = (x1, y1, x2, y2, c = C.ink, w = 5) => { const a = Math.atan2(y2 - y1, x2 - x1), k = 7 + w * 1.6, e = s => `L${(x2 - k * Math.cos(a - s)).toFixed(1)} ${(y2 - k * Math.sin(a - s)).toFixed(1)}`; return path(`M${x1} ${y1}L${x2} ${y2}${e(0.5)}M${x2} ${y2}${e(-0.5)}`, { c, w }); };
export const cross = (x, y, r) => `<g class="x">${path(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, { c: '#FF2D3F', w: 13 })}</g>`;

// atoms in the colours of the textbooks: O red, H white, C dark, N blue, Cl green, S yellow, metals grey and orange
const ATOM = { Fe: ['#FFE2C9', '#D97B3C'], O: ['#FFC2BC', '#E8261C'], H: ['#fff', '#DCE3EC'], C: ['#8A93A3', '#2B313B'], N: ['#C3D6FF', '#2F62E8'], Cl: ['#DDFBD0', '#3DBB2E'], S: ['#FFF6BF', '#F2C500'], Al: ['#fff', '#AEB8C6'], Na: ['#EBDCFF', '#9A5BE0'], Ca: ['#E8F6D8', '#8CBF4A'], dot: ['#CFE4FF', '#1E7BFF'], acid: ['#FFD5DA', '#E5122A'] };
export const ball = (x, y, r, a, name) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#g-${a})" stroke="${C.ink}" stroke-width="1.6"/>` + (name ? t(x, y + r * 0.32, name === true ? a : name, { z: r * 0.92, f: 'C O N'.includes(a) ? '#fff' : C.ink }) : '');
const defs = `<defs>${Object.entries(ATOM).map(([k, [a, b]]) => `<radialGradient id="g-${k}" cx=".35" cy=".3"><stop offset="0" stop-color="${a}"/><stop offset=".95" stop-color="${b}"/></radialGradient>`).join('')}<linearGradient id="g-sky" x2="0" y2="1"><stop offset="0" stop-color="#0E3A8C"/><stop offset="1" stop-color="#5AA2F5"/></linearGradient></defs>`;
export const sub = s => s.replace(/_(\d+)/g, (m, n) => [...n].map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join(''));      // H_2O -> H₂O

// the hand warmer as a flat drawing: white cloth with holes. x, y: the middle
export const packet = (x, y, w, H, o = {}) => { const dots = []; for (let i = 1; i < 9; i++) for (let j = 1; j < 6; j++) dots.push(`<circle cx="${x - w / 2 + w * i / 9}" cy="${y - H / 2 + H * j / 6}" r="${Math.max(1.4, w / 85)}" fill="${o.hole || '#8794A8'}"/>`); return box(x - w / 2, y - H / 2, w, H, { r: H / 7, f: o.f || '#fff', c: o.c || C.ink }) + dots.join(''); };
export const waves = (x, y, k = 1, c = C.heat) => [-40, 0, 40].map(d => path(`M${x + d * k} ${y}q${-14 * k} ${-16 * k} 0 ${-32 * k}t0 ${-32 * k}`, { c, w: 7 * k })).join('');
export const balance = (x, y, read, o = {}) => box(x - 120, y, 240, 76, { r: 14, f: '#fff', c: C.ink }) + box(x - 62, y + 18, 124, 42, { r: 8, f: '#DDF3E4', c: C.green, w: 2.5 }) + t(x, y + 48, read, { z: 27, f: C.green }) + path(`M${x - 104} ${y - 14}H${x + 104}M${x} ${y - 14}V${y}`, { w: 7 }) + (o.on || '');

const FILES = [() => import('./show-warm.js'), () => import('./show-warm2.js'), () => import('./show-sum.js'), () => import('./show-react.js'), () => import('./show-lab.js'), () => import('./show-mole.js'), () => import('./show-road.js'), () => import('./show-bio.js')];
let PICS = null;
export async function loadPictures() { if (!PICS) PICS = Object.assign({}, ...(await Promise.all(FILES.map(f => f()))).map(m => m.default)); return PICS; }

export function picture(name) {
  const el = svg(`<svg viewBox="0 0 1000 562" role="img" xmlns="http://www.w3.org/2000/svg">${defs}${PICS[name]?.() || t(500, 290, name)}</svg>`, 'show'), parts = [...el.querySelectorAll('[data-p]')];
  return { el, names: new Set(parts.map(x => x.dataset.p)), light(on = [], seen = []) {
    el.classList.toggle('on', on.length > 0);
    for (const x of parts) { const id = x.dataset.p; x.classList.toggle('lit', on.includes(id)); x.classList.toggle('seen', on.includes(id) || seen.includes(id)); }
  } };
}
