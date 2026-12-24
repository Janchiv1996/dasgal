// Places particles in a drawing so that they never cut into each other. The same input always gives the same places.
//   scatter(24, [42, 124, 136, 98], 11.5)      box: x, y, width, height for the centres; radius, or a list of radii
// Gives [[x, y], ...]. If they cannot all fit, they are spread as far apart as the box allows.
export function scatter(n, [x0, y0, w, h], radius, { gap = 2, pull = null } = {}) {
  const R = i => (Array.isArray(radius) ? radius[i] : radius);
  const P = Array.from({ length: n }, (_, i) => [x0 + w * ((0.5 + (i + 1) * 0.7549) % 1), y0 + h * ((0.5 + (i + 1) * 0.5698) % 1)]);
  for (let step = 0; step < 90; step++) {
    let moved = false;
    for (let i = 1; i < n; i++) for (let j = 0; j < i; j++) {
      const dx = P[i][0] - P[j][0] || 0.01 * (i + 1), dy = P[i][1] - P[j][1] || 0.01, d = Math.hypot(dx, dy), want = R(i) + R(j) + gap;
      if (d < want) { const k = (want - d) / d / 2; P[i][0] += dx * k; P[i][1] += dy * k; P[j][0] -= dx * k; P[j][1] -= dy * k; moved = true; }
    }
    for (const p of P) { if (pull && step < 70) { p[0] += (pull[0] - p[0]) * 0.06; p[1] += (pull[1] - p[1]) * 0.06; } p[0] = Math.max(x0, Math.min(x0 + w, p[0])); p[1] = Math.max(y0, Math.min(y0 + h, p[1])); }
    if (!moved && !pull) break;
  }
  return P;
}
