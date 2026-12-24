# Unit 4: acids, salts, electrons that move, metals, flame colours
from stage import *
SECONDS = dict(acids=9, salts=9, oxidation=9, metals=10, iontests=10)
POSTER = dict(acids=7.6, salts=8, oxidation=4.4, metals=8.5, iontests=1.4)

def acids():                                      # H+ and OH- become water
    P = [(React([('H', [(0, 0, 0)]), ('O', [(0, 0, 0)]), ('H', [(.6, 0, -.55)])], [], .12), i) for i in range(5)]
    def f(t):
        for m, i in P:
            t0 = .6 + i * .95; k = ez(t, t0, t0 + 1.5); z = 3.3 - i * 1.65; x = -7 + 6.2 * k; o = 6.6 - 6 * k
            m.P[0][0] = V(x, 0, z).lerp(V(-.62, 0, z - .45), ez(k, .75, 1)); m.P[1][0] = V(o - .3, 0, z).lerp(V(0, 0, z), ez(k, .75, 1)); m.P[2][0] = m.P[1][0] + V(.62, 0, -.45)
            m.put(0, wob(t, i) * .1)
        look((0, 0, 0), 23, -90 + 6 * math.sin(t * .4), 7)
    return f

def salts():                                      # Ag+ and Cl- form a solid, Na+ and NO3- stay in the water
    tank(0, 12, 8, -4)(3.3); S = []
    for i in range(24):
        kind = i % 4; h, r = ((GREY, .52), ('14A34A', .56), (R, .36), (B, .44))[kind]; n = i * 7 % 24; p = V((n % 8 - 3.5) * 1.38, rnd.uniform(-.4, .4), (n // 8) * 2 - 2.4 + rnd.uniform(-.3, .3))
        if kind < 2: j = i // 4 * 2 + kind; c, row = j % 6, j // 6; goal = V((c - 2.5) * 1.12, 0, -3.35 + row * 1.12); goal = goal if (c + row) % 2 == kind else V((c + (1 if c % 2 == 0 else -1) - 2.5) * 1.12, 0, goal.z)
        else: goal = None
        S.append((ball(h, r), p, goal, 1.8 + (i // 4) * .62, rnd.uniform(0, 6)))
    def f(t):
        for o, p, g, s, a in S:
            q = p + wob(t, a, .9) * .3
            if g: q = q.lerp(g, ez(t, s, s + 2.1))
            else: q.z = max(q.z, -1.1 + .5 * math.sin(a) if t > 0 else q.z) if ez(t, 2, 4) > .99 else q.z + max(0, -1.1 + .5 * math.sin(a) - q.z) * ez(t, 2, 4)
            o.location = q
        look((0, 0, -.2), 23, -90 + 5 * math.sin(t * .4), 6)
    return f

def oxidation():                                  # Zn gives two electrons to Cu2+
    zn, cu = ball(GREY, 1), ball('C96A3B', 1); E = [ball(G, .34), ball(G, .34)]; floor = box('DCEBFA', (13, 5, .2)); floor.location = (0, 0, -2.2)
    def f(t):
        for i, e_ in enumerate(E):
            k = ez(t, 2 + i * 1.5, 3.9 + i * 1.5); a = t * 1.6 + i * math.pi; orbit = V(-3.8 + math.cos(a) * 2.05, math.sin(a) * 2.05 * .55 - .2, math.sin(a) * 1.0); b = a; land = V(3.8 + math.cos(b) * 1.95, math.sin(b) * 1.95 * .55 - .2, math.sin(b) * 1.0)
            p = orbit.lerp(land, k); p.z += math.sin(k * math.pi) * 2.6; e_.location = p
        a, b = (ez(t, 2.4, 3) + ez(t, 3.9, 4.5)) / 2, (ez(t, 3.3, 3.9) + ez(t, 4.8, 5.4)) / 2
        show(zn, 1.55 - .6 * a); zn.location = (-3.8, 0, 0); show(cu, .95 + .55 * b); cu.location = (3.8, 0, 0)
        look((0, 0, .3), 20, -90 + 7 * math.sin(t * .4), 13)
    return f

def metals():                                     # iron in copper sulfate: copper settles, iron goes into the solution
    Fe = []; tank(1.4, 12.4, 8, -4)(3.4)
    for i in range(3):
        for k in range(7): Fe.append((ball(GREY, .55), V(-3.9 + i * 1.02, 0, -3.3 + k * 1.02), i, k))
    out = [f_ for f_ in Fe if f_[2] == 2]; Cu = [(ball('C96A3B', .55), V(3.2 + (j * 5 % 7) * .62, rnd.uniform(-.4, .4), -3 + (j * 3 % 7) * .92), rnd.uniform(0, 6)) for j in range(7)]; E = [ball(G, .2) for _ in range(14)]
    order = [3, 5, 1, 6, 0, 4, 2]
    def f(t):
        for o, p, i, k in Fe: o.location = p
        for n, k in enumerate(order):
            o, p, _, _ = out[k]; c, q, a = Cu[n]; t0 = .8 + n * 1.05; go = ez(t, t0, t0 + 1.4); leave = q.lerp(V(1.3 + (n * 3 % 7) * .85, .3, -3 + (n * 5 % 7) * .95), 1); wall = p + V(1.05, 0, 0)
            o.location = p.lerp(leave, ez(t, t0 + .5, t0 + 2)) + (wob(t, a) * .16 if go > .5 else V(0, 0, 0)) * ez(t, t0 + .6, t0 + 1.2)
            c.location = (q + wob(t, a) * .2 * (1 - go)).lerp(wall.lerp(p, ez(t, t0 + 1.4, t0 + 2.1)), go)
            for j in (0, 1): e_ = E[n * 2 + j]; u = ez(t, t0 + .5 + j * .12, t0 + 1.2 + j * .12); show(e_, .2 * math.sin(u * math.pi)); e_.location = p.lerp(wall, u) + V(0, -.62, .25 * (1 if j else -1))
        look((1.2, 0, -.2), 23, -90 + 5 * math.sin(t * .4), 6)
    return f

def iontests():                                   # the flame takes the colour of the metal ion
    def teardrop(h, s):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=1); o = bpy.context.object; bpy.ops.object.shade_smooth(); o.rotation_mode = 'QUATERNION'
        for v in o.data.vertices:
            if v.co.z > 0: w_ = (1 - v.co.z) ** .62 * (1 + .55 * v.co.z); v.co.x *= w_ / max(1e-3, math.sqrt(max(1e-6, 1 - v.co.z ** 2))) if v.co.z < .999 else 0; v.co.y *= w_ / max(1e-3, math.sqrt(max(1e-6, 1 - v.co.z ** 2))) if v.co.z < .999 else 0; v.co.z *= 2.3
        o.data.materials.append(mat(h)); return o
    F, I = teardrop(R, 1), teardrop('FFFFFF', 1); c1, c2 = paint(F, R), paint(I, 'FFFFFF')
    span(rod(GREY), (0, 0, -5.4), (0, 0, -1.6), .62); foot = cone(DARK, 2, .7, .9); foot.location = (0, 0, -5.6); collar = rod(DARK); span(collar, (0, 0, -3.6), (0, 0, -2.9), .8)
    wire = rod(GREY); tip = ball('FFFFFF', .3); C = [('FF2D3F', 'FFB3BA'), ('FFB800', 'FFE9A3'), ('9B6BFF', 'DCCBFF'), ('7FE08A', 'D8F7DC')]
    def f(t):
        i = min(3, int(t / 2.5)); u = t - i * 2.5; k = ez(u, 0, .5); a = C[max(0, i - 1)] if i else ('5AA8FF', 'D6EAFF'); b = C[i]; c1(a[0], b[0], k); c2(a[1], b[1], k)
        s = 1 + .04 * math.sin(t * 13) + .03 * math.sin(t * 21); F.scale = (1.5, 1.05, 1.55 * s); F.location = (0, 0, -.12); I.scale = (.74, .55, .76 * s); I.location = (0, -.85, -.55); F.rotation_quaternion = Quaternion((0, 1, 0), .04 * math.sin(t * 7))
        dip = ez(u, 0, .35) - ez(u, 2.2, 2.5); p = V(3.6 - 2.3 * dip, -1.5, 1); span(wire, p, p + V(6, 0, 1.4), .09); tip.location = p
        look((0, 0, -.5), 22, -90, 5)
    return f
