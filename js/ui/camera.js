// The camera of the films with subtitles: on a small screen it moves close to the part that is named, and the film can fill the whole screen.
//   const cam = camera(el);  cam.look(svg, 'iron')   cam.look(svg)  the whole picture again   cam.full()  whole screen on and off
import { calm } from '../core/prefs.js';

const W = 1000, H = 562, NEAR = 600;      // the pictures of js/ui/show.js are 1000 x 562; a small screen shows at least 600 of it
export function camera(el) {
  let view = [0, 0, W], go = 0;
  const small = () => el.clientWidth < 620 && !el.classList.contains('full');
  function look(svg, id) {
    if (!svg) return; const from = svg.dataset.view ? view : [0, 0, W]; let to = [0, 0, W]; svg.dataset.view = 1;
    const parts = id && small() ? [...svg.querySelectorAll(`[data-p="${id}"]`)] : [];
    if (parts.length) {
      const b = parts.map(x => x.getBBox()).filter(x => x.width), x0 = Math.min(...b.map(q => q.x)), y0 = Math.min(...b.map(q => q.y)), x1 = Math.max(...b.map(q => q.x + q.width)), y1 = Math.max(...b.map(q => q.y + q.height));
      const w = Math.min(W, Math.max(NEAR, x1 - x0 + 60, (y1 - y0 + 50) * W / H)), hh = w * H / W, inside = from[2] < W && x0 >= from[0] && x1 <= from[0] + from[2] && y0 >= from[1] && y1 <= from[1] + from[2] * H / W;
      to = inside ? from : [Math.max(0, Math.min(W - w, (x0 + x1 - w) / 2)), Math.max(0, Math.min(H - hh, (y0 + y1 - hh) / 2)), w];
    }
    const set = v => { view = v; svg.setAttribute('viewBox', `${v[0].toFixed(1)} ${v[1].toFixed(1)} ${v[2].toFixed(1)} ${(v[2] * H / W).toFixed(1)}`); }, t0 = performance.now(), my = ++go;
    if (calm() || from.every((x, i) => Math.abs(x - to[i]) < 1)) return set(to);
    const step = t => { if (my !== go) return; const k = Math.min(1, (t - t0) / 600), e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2; set(from.map((x, i) => x + (to[i] - x) * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); full(false); } };
  function full(on = !el.classList.contains('full')) {      // popover: above everything, also above a window
    el.classList.toggle('full', on);
    try { if (on) { el.setAttribute('popover', 'manual'); el.showPopover(); } else { if (el.matches(':popover-open')) el.hidePopover(); el.removeAttribute('popover'); } } catch { /* old browser: the class alone does it */ }
    if (on) addEventListener('keydown', key, true); else removeEventListener('keydown', key, true);
    const svg = el.querySelector('.show > svg'); if (svg) look(svg);
  }
  return { look, full };
}
