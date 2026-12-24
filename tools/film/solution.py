# Units 7 and 8: acids and bases in balance, rate law, entropy, electrolysis, complexes, nuclei
from stage import *
SECONDS = dict(ph=9, weak=9, buffer=10, ksp=10, ratelaw=9, entropy=9, electrolysis=10, transition=10, nuclear=10)
POSTER = dict(ph=8, weak=5, buffer=7.6, ksp=9, ratelaw=3, entropy=7.6, electrolysis=6, transition=8.8, nuclear=2.6)

def ph():                                         # pH 3, 2, 1: ten times more H+ each time
    P = []; X = (-5.7, 0, 5.7)
    for x, n, t0 in zip(X, (1, 10, 100), (.5, 2.4, 4.6)):
        frame(x, 4.9, 3, 6.4, -3.2, .07); r = random.Random(n)
        spots = [V(x, 0, 0)] if n == 1 else [V(x + (i % 5 - 2) * .85, r.uniform(-.8, .8), (i // 5 - .5) * 2.6) for i in range(10)] if n == 10 else [V(x + (i % 5 - 2) * .87, (i // 5 % 2 - .5) * 1.4, (i // 10 - 4.5) * .61) for i in range(100)]
        for i, p in enumerate(spots): P.append((ball(R, .27), p + V(r.uniform(-.13, .13), 0, r.uniform(-.1, .1)), t0 + 1.7 * i / n, r.uniform(0, 6)))
    def f(t):
        for o, p, s, a in P: o.location = p + wob(t, a) * .12; show(o, .27 * ez(t, s, s + .5))
        look((0, 0, 0), 27, -90 + 5 * math.sin(t * .4), 8)
    return f

def weak():                                       # strong acid: every molecule splits. Weak acid: one of eight, and it comes back
    for x in (-4.2, 4.2): frame(x, 7.2, 3, 7.4, -3.7, .07)
    A = []
    for s, x in enumerate((-4.2, 4.2)):
        for i in range(8): A.append((s, i, ball(B, .56), ball(R, .34), V(x + (i % 4 - 1.5) * 1.65, 0, 1.75 - (i // 4) * 3.5), rnd.uniform(0, 6)))
    def f(t):
        for s, i, a, h_, p, w_ in A:
            c = p + wob(t, w_) * .14; a.location = c; near = c + V(.66, -.1, .34); d = V(math.cos(w_ * 2) * .8, -.4, (1.75 if i < 4 else -1.55) * .75 * (-1 if i < 4 else -1) + math.sin(w_) * .5)
            if s == 0: k = ez(t, 1 + i * .14, 2.2 + i * .14)
            else: k = ez(t, 1.6, 2.8) - ez(t, 4.6, 5.6) if i == 2 else ez(t, 4.4, 5.6) - ez(t, 7.6, 8.6) if i == 5 else ez(t, 7.4, 8.6) if i == 0 else 0
            h_.location = near.lerp(c + d + wob(t, w_ + 2) * .25, k)
        look((0, 0, 0), 25, -90 + 6 * math.sin(t * .4), 8)
    return f

def buffer():                                     # added H+ stays free in water, a buffer binds it
    for x in (-4.3, 4.3): tank(x, 7.2, 7, -3.9)(1.8)
    A = [(ball(B, .54), V(4.3 + (i % 4 - 1.5) * 1.6, 0, -2.9 + (i // 4) * 1.75), rnd.uniform(0, 6), i % 2 == 0) for i in range(12)]; own = [(ball(R, .32), a) for a in A if a[3]]; free = [a for a in A if not a[3]]; H = []
    for n in range(5):
        for s, x in enumerate((-4.3, 4.3)): H.append((ball(R, .32), s, n, V(x - 2.4 + n * 1.2, 0, 6.6), 1 + n * 1.1, V(-4.3 + (n * 2 % 5 - 2) * 1.35, 0, -2.6 + (n * 3 % 5) * .85), rnd.uniform(0, 6)))
    def f(t):
        for o, p, a, _ in A: o.location = p + wob(t, a) * .12
        for o, (b, p, a, _) in own: o.location = V(*b.location) + V(.6, -.12, .36)
        for o, s, n, p, t0, g, a in H:
            k = ez(t, t0, t0 + 1.4); goal = g + wob(t, a, 1.3) * .3 if s == 0 else V(*free[(n * 2) % 5][0].location) + V(.6, -.12, .36); o.location = p.lerp(goal, k)
        look((0, 0, .1), 26, -90 + 5 * math.sin(t * .4), 6)
    return f

def ksp():                                        # ions leave and return; more Cl- pushes them back into the solid
    tank(0, 12, 8.4, -4.2)(3.2); S = []
    for k in range(2):
        for i in range(6): S.append([ball(GREY if (i + k) % 2 == 0 else '14A34A', .5), V((i - 2.5) * 1.05, 0, -3.55 + k * 1.05)])
    F = [[ball(GREY if i % 2 == 0 else '14A34A', .5), V((i - 2.5) * 1.9, 0, -.8 + 1.2 * (i % 3)), rnd.uniform(0, 6)] for i in range(6)]; N = [[ball('14A34A', .5), V(-1.9 + i * 1.9, 0, 7.4), rnd.uniform(0, 6)] for i in range(3)]
    def f(t):
        for o, p in S: o.location = p
        for o, p, a in F: o.location = p + wob(t, a) * .3
        # a pair leaves the corner while another pair takes its place
        a, b, c, d = S[10][0], S[11][0], F[1], F[4]; k = ez(t, 1, 2.6); u = ez(t, 2.8, 4.4); a.location = S[10][1].lerp(V(4.3, 0, -2), k) + wob(t, 1) * .2 * k; b.location = S[11][1].lerp(V(5.1, 0, -.4), k) + wob(t, 2) * .2 * k
        c[0].location = (c[1] + wob(t, c[2]) * .3).lerp(S[10][1], u); d[0].location = (d[1] + wob(t, d[2]) * .3).lerp(S[11][1], u)
        for i, (o, p, w_) in enumerate(N): j = ez(t, 5 + i * .25, 6.3 + i * .25); m = V(-3.9 + i * 3.6, 0, 2.2) + wob(t, w_) * .25; g = V((i * 2 - 1.5) * 1.05, 0, -1.45); o.location = p.lerp(m, j).lerp(g, ez(t, 7 + i * .4, 8.4 + i * .4))
        for i, (o, g) in enumerate(((F[0], V(-2.5 * 1.05, 0, -1.45)), (F[2], V(-.5 * 1.05, 0, -1.45)))): o[0].location = V(*o[0].location).lerp(g, ez(t, 7.2 + i * .4, 8.6 + i * .4))
        b.location = V(*b.location).lerp(V(1.5 * 1.05, 0, -1.45), ez(t, 7.8, 9))
        look((0, 0, 0), 23.5, -90 + 5 * math.sin(t * .4), 6)
    return f

def ratelaw():                                    # 32, 16, 8, 4: the same time halves what is left
    r = random.Random(5); idx = list(range(32)); r.shuffle(idx); P = [(paint(o := ball(R, .56), R), o, V((i % 8 - 3.5) * 1.5, 0, (1.5 - i // 8) * 1.5)) for i in range(32)]; T = [2, 4, 6]; when = {}
    for n, i in enumerate(idx[:28]): w_ = 0 if n < 16 else 1 if n < 24 else 2; m = (16, 8, 4)[w_]; j = n - (0, 16, 24)[w_]; when[i] = .7 + w_ * 2.3 + 2.1 * (j + 1) / m
    floor = box('DCEBFA', (13, .3, 7)); floor.location = (0, 1.1, 0)
    def f(t):
        for i, (col, o, p) in enumerate(P): k = ez(t, when[i], when[i] + .35) if i in when else 0; col(R, 'C5D2E0', k); o.location = p; show(o, .56 - .2 * k + .16 * math.sin(k * math.pi))
        look((0, 0, 0), 19.5, -90 + 6 * math.sin(t * .4), 7)
    return f

def entropy():                                    # the wall goes up, two gases mix by themselves
    frame(0, 13, 3.4, 7.4, -3.7, .08); wall = box(GREY, (.25, 3.3, 7.2)); r = random.Random(6); P = []
    for i in range(24): s = -1 if i < 12 else 1; j = i % 12; P.append([ball(R if s < 0 else B, .42), [s * (1.2 + (j % 3) * 1.9), (j % 2 - .5) * 1.5, (j // 3 - 1.5) * 1.75], [r.choice((-1, 1)) * r.uniform(1.6, 3.2), r.choice((-1, 1)) * r.uniform(.5, 1.2), r.choice((-1, 1)) * r.uniform(1.4, 2.8)], s])
    film = []; dt = 1 / 120
    for n in range(9 * 120 + 1):
        t = n * dt
        if n % 8 == 0: film.append([tuple(p[1]) for p in P])
        for _, p, u, s in P:
            shut = t < 2.8; lim = ((-6.1, -.55) if s < 0 else (.55, 6.1)) if shut else (-6.1, 6.1)
            for d, (a, b) in enumerate((lim, (-1.2, 1.2), (-3.3, 3.3))): p[d] += u[d] * dt; u[d] = abs(u[d]) if p[d] < a else -abs(u[d]) if p[d] > b else u[d]; p[d] = min(b, max(a, p[d]))
    def f(t):
        for (o, *_), p in zip(P, film[min(int(round(t * 15)), len(film) - 1)]): o.location = p
        wall.location = (0, 0, 9 * ez(t, 2, 3.6))
        look((0, 0, 0), 24, -90 + 6 * math.sin(t * .4), 9)
    return f

def electrolysis():                               # molten NaCl: Na+ takes an electron, Cl- gives one
    tank(0, 12.4, 6.6, -4.2, 'FFD9A0')(1.6)
    for x in (-4.6, 4.6): span(rod(DARK), (x, 0, -3.2), (x, 0, 4.4), .34)
    for a, b in (((-4.6, 0, 4.4), (-1.1, 0, 4.4)), ((1.1, 0, 4.4), (4.6, 0, 4.4))): span(rod(DARK), a, b, .12)
    bat = box(R, (1.1, .9, 1)), box(DARK, (1.1, .9, 1)); bat[0].location = (.55, 0, 4.4); bat[1].location = (-.55, 0, 4.4)
    Na = [(ball(R, .42), V(-1.6 + (i * 3 % 5) * 1.0, 0, -3.3 + i * .98), .8 + i * 1.5) for i in range(5)]; Cl = [(ball(B, .56), V(-2.6 + i * 1.1, .5, -2.7 + (i * 2 % 3) * 1.5), .8 + (i // 2) * 2.4 + (i % 2) * .5) for i in range(6)]; tint = [paint(o, R) for o, _, _ in Na]; E = [ball(G, .2) for _ in range(12)]
    def f(t):
        for (o, p, s), c in zip(Na, tint): k = ez(t, s, s + 1.8); i = Na.index((o, p, s)); g = V(-3.8, -.1, -2.9 + i * .92); o.location = p.lerp(g, k) + wob(t, p.x) * .16 * (1 - k); m = ez(t, s + 1.7, s + 2.2); c(R, GREY, m); show(o, .42 + .1 * m)
        for i, (o, p, s) in enumerate(Cl): k = ez(t, s, s + 1.8); pair = i // 2; j = i % 2; up = max(0, t - (.8 + pair * 2.4 + 2.6)); g = V(3.75 - .0 * j, -.1, -2 + j * .9); o.location = p.lerp(g, k) + wob(t, p.z) * .16 * (1 - k) + V(-.5 * min(1, up), 0, 1.7 * up); show(o, .56 * (1 - ez(o.location.z, 2.2, 3.3)))
        for i, o in enumerate(E): u = (t * .22 + (i % 6) / 6) % 1; o.location = V(-1.2 - 3.4 * min(1, u * 1.8), -.36, 4.4 - max(0, u * 1.8 - 1) * 5) if i < 6 else V(4.6 - 3.4 * max(0, u * 1.8 - .8), -.36, 4.4 - 4 * max(0, .8 - u * 1.8)); show(o, .2)
        look((0, 0, .3), 23.5, -90 + 5 * math.sin(t * .4), 6)
    return f

def transition():                                 # six water molecules around Cu2+, four are replaced by NH3: the blue becomes deep
    core = ball('5EB0FF', 1.05); tint = paint(core, '5EB0FF'); D = [V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0), V(0, 0, 1), V(0, 0, -1)]; W_ = []
    for d in D: s = V(0, 0, 1) if abs(d.z) < .5 else V(1, 0, 0); c = d.cross(s); W_.append((React([('O', [d * 2.5]), ('H', [d * 2.95 + s * .62]), ('H', [d * 2.95 - s * .62])], []), rod(GREY)))
    N_ = [(React([('N', [d * 2.5]), ('H', [d * 2.8 + V(0, 0, .68)]), ('H', [d * 2.8 + V(-d.y, d.x, 0) * .6 - V(0, 0, .36)]), ('H', [d * 2.8 - V(-d.y, d.x, 0) * .6 - V(0, 0, .36)])], []), rod(GREY)) for d in D[:4]]
    def f(t):
        q = Quaternion((0, 0, 1), .5 + t * .42); done = 0
        for i, ((m, b), d) in enumerate(zip(W_, D)): out = ez(t, 3 + i * .9, 4.3 + i * .9) if i < 4 else 0; m.put(0, q @ (d * 6 * out), q, max(.01, 1 - out)); span(b, (0, 0, 0), q @ (d * 2.2), .12); b.hide_render = 0 < out < .98 and True or out >= .98
        for i, ((m, b), d) in enumerate(zip(N_, D)): k = ez(t, 3.5 + i * .9, 4.8 + i * .9); m.put(0, q @ (d * 6 * (1 - k)), q, max(.01, k)); span(b, (0, 0, 0), q @ (d * 2.2), .12); b.hide_render = k < .97; done += k / 4
        tint('7CC4FF', '1B2FC9', done); look((0, 0, 0), 15.5, -90, 16)
    return f

def nuclear():                                    # alpha: 2 p and 2 n leave. beta: a neutron becomes a proton, an electron flies off
    N = []; g = math.pi * (3 - math.sqrt(5)); n = 34
    for i in range(n): y = 1 - 2 * (i + .5) / n; r = math.sqrt(1 - y * y); N.append((ball(R if i % 5 in (0, 2) else GREY, .56), V(math.cos(g * i) * r, math.sin(g * i) * r, y) * 1.75))
    for i in range(8): y = 1 - 2 * (i + .5) / 8; r = math.sqrt(1 - y * y); N.append((ball(R if i % 2 else GREY, .56), V(math.cos(g * i) * r, math.sin(g * i) * r, y) * .8))
    al = [(ball(R if i < 2 else GREY, .56), V(*p) * .5) for i, p in enumerate([(1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1)])]; b = min(range(n), key=lambda i: (N[i][1] - V(.6, -1.6, .3)).length); N[b][0].hide_render = True; flip = ball(GREY, .57); tint = paint(flip, GREY); e_ = ball(G, .26); glow = ring(YEL, .06)
    def f(t):
        shake = .05 * math.sin(t * 34) * (ez(t, 1.1, 1.7) - ez(t, 1.8, 2)) + .05 * math.sin(t * 34) * (ez(t, 5.2, 5.8) - ez(t, 5.9, 6.1)); q = Quaternion((0, 0, 1), .12 * math.sin(t * .8)); at = V(-2.2 + shake, 0, 0)
        for i, (o, p) in enumerate(N): o.location = at + q @ p; o.hide_render = i == b
        u = max(0, t - 1.9); c = at + V(1.6, -.4, .7) + V(3.3 * u, 0, 1.15 * u)
        for o, p in al: o.location = c + Quaternion((.2, 1, .3), t * 2) @ p
        flip.location = at + q @ N[b][1] + V(0, -.05, 0); tint(GREY, R, ez(t, 5.9, 6.3)); show(flip, .57 * (1 + .5 * math.sin(ez(t, 5.6, 6.6) * math.pi)))
        v = max(0, t - 6); e_.location = V(*flip.location) + V(4.4 * v, -.3, -1.3 * v); show(e_, .28 if v > 0 else 0); glow.location = flip.location + V(0, -.5, 0); glow.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2); k = ez(t, 5.9, 6.9); show(glow, (.6 + 1.6 * k) if 0 < k < .97 else 0)
        look((.6, 0, 0), 18, -90, 8)
    return f
