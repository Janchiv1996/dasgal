# Units 5 and 6: energy, rate, equilibrium, structure of matter
from stage import *
SECONDS = dict(heat=9, hess=9, equilibrium=10, kc=9, orbitals=10, ionization=10, polarity=9, forces=10, gaslaws=10)
POSTER = dict(heat=4.4, hess=7.6, equilibrium=7, kc=8, orbitals=8.6, ionization=2.4, polarity=7, forces=2, gaslaws=8.6)

def hill(P, h, deep=2.6, low=-4):                 # a solid whose top edge follows the points (x, z)
    me = bpy.data.meshes.new('hill'); n = len(P); v = [(x, y, z) for y in (-deep / 2, deep / 2) for x, z in P] + [(x, y, low) for y in (-deep / 2, deep / 2) for x, _ in P]
    fc = [(i, i + 1, n + i + 1, n + i) for i in range(n - 1)] + [(2 * n + i, 2 * n + i + 1, i + 1, i) for i in range(n - 1)]; me.from_pydata(v, [], fc); me.materials.append(mat(h)); o = bpy.data.objects.new('hill', me); sc.collection.objects.link(o)
    for p in me.polygons: p.use_smooth = p.index < n - 1
    return o

def heat():                                       # over the energy barrier, then down: energy is given out
    def z(x): up = 1 / (1 + math.exp(-(x + 1.6) * 2.4)); dn = 1 / (1 + math.exp(-(x - 1.5) * 2.1)); return .2 + 3 * up - 5.6 * dn
    hill([(-7.5 + i * .15, z(-7.5 + i * .15)) for i in range(101)], '8CC1FF'); b = ball(R, .62); E = [(ball(YEL, .24), i / 14 * 6.283, rnd.uniform(.7, 1.3)) for i in range(14)]
    def f(t):
        x = -5.6 + 1.0 * math.sin(max(0, t - .3) * 1.9) * (1 - ez(t, 1.6, 2.4)); k = ez(t, 2.2, 4.4); x = x * (1 - k) + 0 * k
        if t > 4.4: x = 0 + 5.2 * ez(t, 4.3, 6.1)
        n = V(-(z(x + .05) - z(x - .05)) / .1, 0, 1).normalized(); b.location = V(x, 0, z(x)) + n * .62
        for i, (o, a, v) in enumerate(E): u = min(1, max(0, (t - 5.4 - .12 * (i % 5)) / 2)); o.location = (4.6 + math.cos(a) * 3.6 * u * v, -.6 + math.sin(a) * 1.4 * u, z(5) + .8 + (1.2 + math.sin(a)) * 2.6 * u * v); show(o, .26 * math.sin(u * math.pi) if u > 0 else 0)
        look((0, 0, -.2), 23, -90 + 6 * math.sin(t * .4), 14)
    return f

def hess():                                       # one jump or two: the end is the same
    A = box('FF8A94', (4, 5, 1)); A.scale = (1, 1, 7); A.location = (-5, 0, -1); M = box('8CC1FF', (3, 2.3, 1)); M.scale = (1, 1, 4.6); M.location = (0, -1.35, -2.2); Z = box('7FE08A', (4, 5, 1)); Z.scale = (1, 1, 1.4); Z.location = (5, 0, -3.8)
    a, b = ball(R, .6), ball(B, .6)
    def hop(p, q, k, h=1.6): x = p.lerp(q, k); x.z = p.z + (q.z - p.z) * k * k + math.sin(k * math.pi) * h; return x
    a0, a1 = V(-5.9, 1, 3.1), V(5.9, 1, -2.5); b0, b1, b2 = V(-4.1, -1.3, 3.1), V(0, -1.35, .7), V(4.2, -1.3, -2.5)
    def f(t):
        a.location = hop(a0, a1, ez(t, 1.2, 3), 2); b.location = hop(b0, b1, ez(t, 3.6, 4.8)) if t < 5.2 else hop(b1, b2, ez(t, 5.2, 6.4)); c = .35 * abs(math.sin((t - 6.8) * 4)) * (t > 6.8) * (1 - ez(t, 8, 8.8)); a.location.z += c; b.location.z += c
        look((0, 0, -.5), 25, -90 + 8 * math.sin(t * .4), 17)
    return f

class Flip:                                       # balls that change between red and blue. red: how many are red at each moment
    def __init__(me, places, first, plan): me.o = [(ball(R, .42), ball(B, .42)) for _ in places]; me.p = places; me.s = [[(-9, c)] for c in first]; [me.s[i].append((t, c)) for t, i, c in plan]
    def put(me, t):
        for (r, b), p, s in zip(me.o, me.p, me.s):
            t0, c = [x for x in s if x[0] <= t][-1]; k = min(1, (t - t0) / .35); q = p + wob(t, p.x + p.z * 2, 1.1) * .34
            for o, on in ((r, c), (b, not c)): o.location = q; show(o, .42 * (1 + .4 * math.sin(k * math.pi) * (k < 1)) if on else 0)
def plan(n, first, goal, t0, t1, t2, step=.42):   # until t1 the reds go to `goal`, then one there and one back at every step
    c = list(first); P = []; r = random.Random(8); need = goal - sum(c); m = abs(need)
    for j in range(m): i = r.choice([k for k in range(n) if c[k] == (need < 0)]); c[i] = need > 0; P.append((t0 + (t1 - t0) * (1 - (1 - (j + 1) / m) ** .6), i, c[i]))
    t = t1 + .4
    while t < t2: a = r.choice([k for k in range(n) if c[k]]); b = r.choice([k for k in range(n) if not c[k] and k != a]); c[a], c[b] = False, True; P += [(t, a, False), (t, b, True)]; t += step
    return P
def grid(cx, nx, nz, dx, dz, z0): return [V(cx + (i % nx - (nx - 1) / 2) * dx + rnd.uniform(-.15, .15), rnd.uniform(-.5, .5), z0 + (i // nx) * dz + rnd.uniform(-.15, .15)) for i in range(nx * nz)]

def equilibrium():                                # red turns blue, blue turns red, the numbers stop changing
    frame(0, 12, 3.4, 7.6, -3.8, .08); F = Flip(grid(0, 6, 4, 1.85, 1.75, -2.65), [True] * 24, plan(24, [True] * 24, 9, .8, 5, 10))
    def f(t): F.put(t); look((0, 0, 0), 22, -90 + 7 * math.sin(t * .4), 8)
    return f
def kc():                                         # from the reactants or from the products: the same mixture in the end
    for x in (-4, 4): frame(x, 6.6, 3, 7, -3.5, .07)
    A = Flip(grid(-4, 4, 4, 1.45, 1.6, -2.4), [True] * 16, plan(16, [True] * 16, 4, .8, 5, 9, .7)); C = Flip(grid(4, 4, 4, 1.45, 1.6, -2.4), [False] * 16, plan(16, [False] * 16, 4, 1.4, 5, 9, .7))
    def f(t): A.put(t); C.put(t); look((0, 0, 0), 25, -90 + 7 * math.sin(t * .4), 8)
    return f

def orbitals():                                   # one round s orbital, three p orbitals at right angles; electrons go one by one, then pair
    s = ball(YEL, 1); L = [(ball(h, 1), Vector(d) * k, Vector(d)) for d, h in (((1, 0, 0), R), ((0, 1, 0), G), ((0, 0, 1), B)) for k in (-1, 1)]; E = [ball(DARK, .24) for _ in range(6)]
    def f(t):
        q = Quaternion((0, 0, 1), .62 + t * .3); show(s, 1.15 * ez(t, .2, 1.2) * (1 - .35 * ez(t, 2, 3))); s.location = (0, 0, 0)
        for i, (o, p, d) in enumerate(L): k = ez(t, 2 + (i // 2) * .8, 3 + (i // 2) * .8); o.location = q @ (p * 1.95 * k); o.rotation_quaternion = (q @ d).to_track_quat('Z', 'Y'); o.scale = (max(.01, .78 * k), max(.01, .78 * k), max(.01, 1.35 * k)); o.hide_render = k < .02
        for i, o in enumerate(E): ax = (Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1)))[i % 3]; k = ez(t, 5 + i * .5 + (i > 2) * .6, 5.5 + i * .5 + (i > 2) * .6); o.location = q @ (ax * (3.75 + 3 * (1 - k)) * (1 if i < 3 else -1)); show(o, .27 * k)
        look((0, 0, 0), 19.5, -90, 18)
    return f

def ionization():                                 # magnesium: two electrons leave, the third is held much harder
    from matter import flat
    put, rs = flat(R, .85, [(1.5, 2), (2.6, 8), (3.9, 2)], er=.2); A, C = rs[2][2]; D = rs[1][2][0]
    def f(t):
        put((-1.6, 0, 0), 0 if t < 0 else .0); gone = ez(t, 4.4, 5); show(rs[2][0], 3.9 * (1 - .999 * gone))
        for o, y, t0, d in ((A, .8, .8, 1.5), (C, -.8, 2.6, 1.7)): k = ez(t, t0, t0 + d); home = V(-1.6 + math.cos(y * .75) * 3.9, -.05, math.sin(y * .75) * 3.9); o.location = home + V(9.5 * k, 0, y * 1.2 * k); show(o, .27 * (1 - ez(t, t0 + d - .3, t0 + d)))
        u = max(0, t - 5.2); pull = (ez(u, .2, 1.4) - ez(u, 1.4, 1.75)) * 1.5 + (ez(u, 2.2, 3.4) - ez(u, 3.4, 3.75)) * 2; home = V(1.0, -.05, 0); D.location = home + V(pull, 0, 0); show(D, .2 + .1 * ez(t, 5, 5.4))
        for i, o in enumerate(rs[1][2][1:]): a = (i + 1) / 8 * 6.283; o.location = V(-1.6 + math.cos(a) * 2.6, -.05, math.sin(a) * 2.6)
        look((0, 0, 0), 21, -90 + 6 * math.sin(t * .4), 7)
    return f

def polarity():                                   # H-H shares evenly, H-Cl pulls the pair to Cl
    h = [ball(R, .85), ball(R, .85)]; hcl = [ball(R, .85), ball('14A34A', 1.35)]; P = [ball(YEL, .27) for _ in range(4)]; bars_ = [rod(GREY), rod(GREY)]
    def f(t):
        pull = ez(t, 3, 5); h[0].location, h[1].location = (-1.7, 0, 2.3), (1.7, 0, 2.3); hcl[0].location, hcl[1].location = (-2, 0, -1.7), (1.9, 0, -1.7)
        span(bars_[0], h[0].location, h[1].location, .12); span(bars_[1], hcl[0].location, hcl[1].location, .12)
        for i, o in enumerate(P): top = i < 2; a = t * 2.4 + (i % 2) * math.pi; c = V(0 if top else -.5 + .75 * pull, 0, 2.3 if top else -1.7); o.location = c + V(math.cos(a) * .24, -.42 * abs(math.sin(a)) - .15, math.sin(a) * .55)
        show(hcl[1], 1.2 + .22 * pull); show(hcl[0], .85 - .2 * pull)
        look((0, 0, .2), 16, -90 + 7 * math.sin(t * .4), 6)
    return f

def forces():                                     # hydrogen bonds hold the molecules, heating breaks them, the molecules stay whole
    M = [(React([('O', [(0, 0, 0)]), ('H', [(.66, 0, -.5)]), ('H', [(-.66, 0, -.5)])], []), V((i % 4 - 1.5) * 3.2 + (.0 if i < 4 else 1.6), (i % 2) * .3, 1.75 if i < 4 else -1.75), rnd.uniform(0, 6), V((i % 4 - 1.5 + (0 if i < 4 else .5)) * .75, (-.5 if i < 4 else .6), 1 if i < 4 else -.8)) for i in range(7)]
    links = [(0, 1, 4), (1, 2, 5), (2, 1, 5), (3, 2, 6), (1, 1, 5), (2, 2, 6)]; pairs = [(0, 1, 4), (1, 2, 4), (1, 1, 5), (2, 2, 5), (2, 1, 6), (3, 2, 6)]; D = [[ball(G, .13) for _ in range(4)] for _ in pairs]
    def f(t):
        hot = ez(t, 3.6, 5.4); fly = max(0, t - 4.8); W_ = []
        for m, p, a, v in M: c = p + wob(t, a, 1 + 2.2 * hot) * (.1 + .16 * hot) + v * fly * fly * .13 * (1 if t > 4.8 else 0); q = Quaternion((.2, 1, 0), math.sin(t * 1.5 + a) * .12 + fly * v.x * .9); W_.append(m.put(0, c, q, 1.25))
        for (i, j, k), ds in zip(pairs, D):
            a, b = W_[i][j], W_[k][0]
            for n, o in enumerate(ds): o.location = a.lerp(b, .2 + .13 * n); show(o, .13 * (1 - ez(t, 4, 5)))
        look((0, 0, 0), 22, -90 + 6 * math.sin(t * .4), 7)
    return f

def gaslaws():                                    # half the volume: twice as many hits on the walls
    W2, D2, FL = 3.4, 1.5, -3.6; frame(0, 7.4, 3.6, 7.8, FL - .25, .07); lid = box(R, (7, 3.2, .5)); shaft = rod(GREY); r = random.Random(3); P = [[r.uniform(-3, 3), r.uniform(-1, 1), r.uniform(-3, 3)] for _ in range(14)]; U = [[r.choice((-1, 1)) * r.uniform(2, 3.6), r.choice((-1, 1)) * r.uniform(1, 2), r.choice((-1, 1)) * r.uniform(2.6, 4)] for _ in range(14)]; O_ = [ball(B, .36) for _ in P]; H_ = [ring(YEL, .1) for _ in range(12)]
    top = lambda t: 3.6 - 3.7 * ez(t, 3.6, 5.4); film = []; hits = []; dt = 1 / 120
    for n in range(10 * 120 + 1):
        t = n * dt; hi = top(t) - .36
        if n % 8 == 0: film.append([tuple(p) for p in P])
        for p, u in zip(P, U):
            for d, (a, b) in enumerate(((-W2, W2), (-D2, D2), (FL + .36, hi))):
                p[d] += u[d] * dt
                if p[d] < a: p[d] = a; u[d] = abs(u[d]); d != 1 and hits.append((t, tuple(p), d))
                elif p[d] > b: p[d] = b; u[d] = -abs(u[d]); d != 1 and hits.append((t, tuple(p), d))
    def f(t):
        for o, p in zip(O_, film[min(int(round(t * 15)), len(film) - 1)]): o.location = p
        z = top(t); lid.location = (0, 0, z + .25); span(shaft, (0, 0, z + .4), (0, 0, z + 9), .35); now = [h_ for h_ in hits if 0 <= t - h_[0] < .3][-12:]
        for i, o in enumerate(H_):
            if i < len(now): k = (t - now[i][0]) / .3; o.location = V(*now[i][1]) + (V(.3 * (1 if now[i][1][0] > 0 else -1), 0, 0) if now[i][2] == 0 else V(0, 0, .3 * (1 if now[i][1][2] > -2 else -1))); o.rotation_quaternion = Quaternion((0, 1, 0), math.pi / 2) if now[i][2] == 0 else Quaternion(); show(o, .3 + .6 * k)
            else: show(o, 0)
        look((0, 0, .2), 23, -90 + 7 * math.sin(t * .4), 10)
    return f
