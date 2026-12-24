# The fundamentals once more, slowly: the mole, reactions, the limiting reagent. Rules these films follow:
#   something from daily life first, then particles, then the number (the number stands in the caption);
#   particles wander and bump into each other, they never fly straight to a partner; things to compare stand in equal rows.
from stage import *
SECONDS = dict(dozen=11, samecount=10, molesize=11, weigh=11, inside=10, rearrange=10, balancing=12, mgburn=12, halve=10, limmol=12, tables=12, fewer=11, purity=10)
POSTER = dict(dozen=9.5, samecount=8, molesize=3, weigh=9, inside=8.6, rearrange=5, balancing=11, mgburn=9.5, halve=1.5, limmol=10.5, tables=10.5, fewer=9.8, purity=1.5)
UPR = Quaternion((1, 0, 0), math.pi / 2)          # turns a disc or a ring to the camera
MOLS = dict(H2=[('H', (-.3, 0, 0)), ('H', (.3, 0, 0))], O2=[('O', (-.46, 0, 0)), ('O', (.46, 0, 0))], N2=[('N', (-.44, 0, 0)), ('N', (.44, 0, 0))], H2O=[('O', (0, 0, 0)), ('H', (.6, -.05, -.44)), ('H', (-.6, -.05, -.44))],
            CO2=[('C', (0, 0, 0)), ('O', (-.98, 0, 0)), ('O', (.98, 0, 0))], NH3=[('N', (0, 0, 0)), ('H', (0, -.5, .58)), ('H', (.62, -.2, -.36)), ('H', (-.62, -.2, -.36))], Mg=[('Mg', (0, 0, 0))])
SYM.setdefault('Mg', (GREY, .74))
class Mol:                                        # a whole molecule that is moved as one
    def __init__(me, kind): me.a = [(ball(*SYM[s]), V(*p), SYM[s][1]) for s, p in MOLS[kind]]
    def put(me, at, q=Quaternion(), s=1):
        for o, p, r in me.a: o.location = V(*at) + q @ (p * s); show(o, r * s)
def disc(h, r, thick=.16, alpha=1): o = rod(h, alpha); o.scale = (r, r, thick); return o
def pair(L=4.3, top=3.3, drop=4.2, r=2.5):        # a balance. put(a): a > 0 left side down; gives back the places of the two pans
    span(rod(DARK), (0, .9, -4), (0, .9, top), .16); disc(DARK, 1.5, .3).location = (0, .9, -4.1); beam = rod(DARK); knob = ball(R, .36); knob.location = (0, .55, top); pans = [disc(LB, r, .2) for _ in 'ab']; ropes = [[rod(GREY) for _ in 'ab'] for _ in 'ab']
    def put(a):
        E = [V(-L * math.cos(a), 0, top - L * math.sin(a)), V(L * math.cos(a), 0, top + L * math.sin(a))]; span(beam, E[0], E[1], .15); P = []
        for e, p, rs in zip(E, pans, ropes):
            c = e - V(0, 0, drop); p.location = c; P.append(c + V(0, 0, .1))
            for s, o in zip((-1, 1), rs): span(o, e, c + V(s * (r - .15), 0, 0), .045)
        return P
    return put
def hop(a, b, k, h=2): p = V(*a).lerp(V(*b), k); p.z += math.sin(k * math.pi) * h; return p
def roam(p, v, t, box): return V(*(fold(a + b * t, -c, c) for a, b, c in zip(p, v, box)))      # flies straight, bounces off the walls

def dozen():                                      # a box of eggs, a pack of paper, a glass of water: three words for a number
    tray = box(B, (4.3, 1.9, .8), 1, .2); tray.location = (-5.1, 0, -2.1); E = [(ball('FFF3E2', .4), V(-5.1 + (i % 6 - 2.5) * .66, (.5 if i < 6 else -.45), -1.5)) for i in range(12)]
    S = [box('DCEBFA' if i % 2 else WHITE, (3, 2.1, .13), 1, .02) for i in range(15)]; wrap = box(R, (.7, 2.16, 2.12), 1, .03)
    body = disc(LB, 1.35, 1.75); body.location = (5.2, 0, -1.57); water = disc(B, 1.3, .06); water.location = (5.2, 0, -.68); rims = [ring(GREY, .05) for _ in 'ab']; rims[0].location = (5.2, 0, -.15); rims[1].location = (5.2, 0, -2.45); [show(o, 1.35) for o in rims]
    sides = [rod(GREY) for _ in 'ab']; [span(o, (5.2 + x * 1.35, 0, -2.45), (5.2 + x * 1.35, 0, -.15), .05) for x, o in zip((-1, 1), sides)]; M = [(Mol('H2O'), rnd.uniform(0, 6.28), V((i % 3 - 1) * 1.45 + rnd.uniform(-.1, .1), rnd.uniform(-.4, .4), .65 + (i // 3) * 1.12 + rnd.uniform(-.08, .08))) for i in range(9)]; cup = [body, water, *rims, *sides]; keep = [o.location.copy() for o in cup]
    def f(t):
        for i, (o, p) in enumerate(E): k = ez(t, .3 + i * .17, 1.1 + i * .17); o.location = p + V(0, 0, (1 - k) * 6); o.scale = (.36, .36, .47); o.hide_render = k < .02
        for i, o in enumerate(S): k = ez(t, 3.6 + i * .1, 4.4 + i * .1); o.location = V(.1, 0, -2.42 + i * .142 + (1 - k) * 6); o.hide_render = k < .02
        w = ez(t, 5.6, 6.2); wrap.scale = (1, 1, 1); wrap.location = (.1, 0, -1.42 + (1 - w) * 5); wrap.hide_render = w < .02
        c = ez(t, 6.6, 7.4)
        for o, p in zip(cup, keep): o.hide_render = c < .02; o.location = p + V(0, 0, (1 - c) * 7)
        for n, (m, a, p) in enumerate(M): k = ez(t, 7.5 + n * .06, 9 + n * .06); m.put(V(5.2, 0, -.8).lerp(V(5.2, 0, 0) + p + wob(t, a) * .07, k), Quaternion((.3, 1, .2), a + t), max(.001, .5 * k))
        look((0, 0, -.3), 22.5, -90 + 4 * math.sin(t * .4), 15)
    return f

def samecount():                                  # eight atoms here, eight atoms there, but not the same mass
    put = pair(); L_ = [(ball(DARK, .44), i) for i in range(8)]; R_ = [(ball('C2703D', .62), i) for i in range(8)]
    def f(t):
        n = [ez(t, .8 + i * .5, 1.6 + i * .5) for i in range(8)]; a = -.3 * min(1, sum(n) / 5) * (1 + .05 * math.sin(t * 5) * (1 - ez(t, 5, 7))); P = put(a)
        for side, (A, gap) in enumerate(((L_, 1.05), (R_, 1.25))):
            for o, i in A: goal = P[side] + V((i % 4 - 1.5) * gap, (i // 4 - .5) * -1.3, .1 + o.scale[2]); o.location = goal + V(0, 0, (1 - n[i]) * 7); o.hide_render = n[i] < .02
        look((0, 0, -.3), 24, -90 + 5 * math.sin(t * .4), 12)
    return f

def molesize():                                   # one mole of each, in true proportion: 1 unit = 1 cm. Then the gas: a cube of 29 cm
    x = -6.1
    for h, a in ((DARK, 1.745), (GREY, 1.922), (B, 2.62), ('FBFCFE', 3.0)): o = box(h, (a, a, a), 1, .09); o.location = (x + a / 2, 0, a / 2 - 2); x += a + 1.05
    floor = disc('8FC4FA', 8.6, .16); floor.location = (.4, 0, -2.09); old = set(sc.collection.objects); frame(0, 29.2, 29.2, 29.2, -2, .16, '5AA5FF'); edges = [o for o in sc.collection.objects if o not in old]; G_ = [(Mol('O2'), [rnd.uniform(-13, 13) for _ in range(3)], [rnd.choice((-1, 1)) * rnd.uniform(1.5, 3.2) for _ in range(3)], rnd.uniform(0, 6)) for _ in range(26)]
    def f(t):
        k = ez(t, 4.4, 7.4)
        for o in edges: o.hide_render = t < 4.45
        for m, p, v, a in G_: q = roam(p, v, t, (13.3, 13.3, 13)); m.put(q + V(0, 0, 12.6), Quaternion((.4, 1, .3), a + t * 1.6), max(.001, 1.15 * k))
        look((0, 0, -.5 + 11.5 * k), 21 + 58 * k, -90 + 10 * k + 3 * math.sin(t * .4), 15 - 1 * k)
    return f

def weigh():                                      # one, ten, fifty: the needle counts for us
    base = box(B, (6.6, 3.4, 3), 1, .3); base.location = (0, 0, -2.6); plate = disc(GREY, 3.1, .22); face = disc(WHITE, 1.3, .1); face.rotation_quaternion = UPR; face.location = (0, -1.74, -2.6); needle = rod(R); hub = ball(R, .16); hub.location = (0, -1.95, -2.6)
    for i in range(7): a = math.radians(210 - 40 * i); d = V(math.cos(a), 0, math.sin(a)); span(rod(DARK), V(0, -1.86, -2.6) + d * 1.0, V(0, -1.86, -2.6) + d * 1.2, .035)
    A = [(ball(YEL, .47), V((i % 25 % 5 - 2) * 1.0, (i % 25 // 5 - 2) * .82, -.42 + (i // 25) * .84 + .02 * (i % 3)), .5 if i == 0 else 2.4 + i * .12 if i < 10 else 5.2 + (i - 10) * .05) for i in range(50)]
    def f(t):
        n = 0
        for o, p, s in A: k = ez(t, s, s + .9); n += k; o.location = p + V(0, 0, (1 - k) * 7 - .08 * min(1, n / 50)); o.hide_render = k < .02
        plate.location = (0, 0, -1 - .08 * n / 50); a = math.radians(210 - 240 * n * 2 / 120); d = V(math.cos(a), 0, math.sin(a)); span(needle, V(0, -1.95, -2.6) - d * .2, V(0, -1.95, -2.6) + d * 1.02, .055)
        look((0, 0, -1.1), 21, -90 + 5 * math.sin(t * .4), 17)
    return f

def inside():                                     # three molecules of CO2 come apart into three C and six O
    D = []
    for m in range(3):
        z = 2.7 - 2.7 * m; D.append((ball(*SYM['C']), V(-5.4, 0, z), V(1.2, 0, -3 + 1.35 * (2 - m)), m)); [D.append((ball(*SYM['O']), V(-5.4 + s * 1.02, 0, z), V(5.2, 0, -3 + 1.35 * (2 * (2 - m) + (s + 1) / 2)), m)) for s in (-1, 1)]
    for x in (1.2, 5.2): disc('DCEBFA', 1.25, .16).location = (x, 0, -3.75)
    def f(t):
        for o, a, b, m in D: k = ez(t, 2.4 + m * 1.5, 4 + m * 1.5); o.location = hop(a + wob(t, m) * .12 * (1 - k), b, k, 1.2) + V(0, (-1.3 if b.x > 3 else .6) * math.sin(k * math.pi), 0)
        look((0, 0, 0), 23.5, -90 + 5 * math.sin(t * .4), 7)
    return f

def rearrange():                                  # CH4 + 2 O2: the atoms are counted in rows, then join as CO2 + 2 H2O
    C = V(-4.6, 0, 0); h = [(.95, 0, .72), (-.95, 0, .72), (.6, -.8, -.75), (-.6, .8, -.75)]; row = lambda i, n, z: ((i - (n - 1) / 2) * 1.7, 0, z); W1, W2 = water3((5, 0, 2.1), False, 1.15), water3((5, 0, -1.9), False, 1.15)
    A = [('C', [C, row(0, 1, 2.6), (-3.9, 0, 0)])] + [('H', [C + V(*p), row(i, 4, .2), [W1[1], W1[2], W2[1], W2[2]][i]]) for i, p in enumerate(h)] + [('O', [p, row(i, 4, -2.4), g]) for i, (p, g) in enumerate(zip([(2.7, 0, 2), (4, 0, 2), (3.6, 0, -2), (4.9, 0, -2)], [(-5.35, 0, 0), W1[0], (-2.45, 0, 0), W2[0]]))]
    rx = React(A, [(0, i, 1, 0, 0) for i in range(1, 5)] + [(5, 6, 2, 0, 0), (7, 8, 2, 0, 0), (0, 5, 2, 2, 2), (0, 7, 2, 2, 2), (6, 1, 1, 2, 2), (6, 2, 1, 2, 2), (8, 3, 1, 2, 2), (8, 4, 1, 2, 2)])
    rows = [box('DCEBFA', (7.4, 1.9, .2), 1, .06) for _ in range(3)]
    def f(t):
        rx.put(ez(t, 2.2, 3.9) + ez(t, 6.4, 8.2)); s = ez(t, 3.3, 3.9) * (1 - ez(t, 6.2, 6.7))
        for o, z in zip(rows, (1.88, -.32, -3.12)): o.scale = (max(s, .001),) * 3; o.hide_render = s < .02; o.location = (0, .3, z)
        look((0, 0, 0), 23, -90 + 5 * math.sin(t * .4), 9)
    return f

def balancing():                                  # H2 + O2 and H2O on a balance; two more molecules make it level
    put = pair(); A = [(Mol('H2'), 0, (-1.25, -.2, .45), 0), (Mol('O2'), 0, (.95, .1, .65), 0), (Mol('H2O'), 1, (-1.05, 0, .75), 0), (Mol('H2O'), 1, (1.1, 0, .75), 4), (Mol('H2'), 0, (-1.15, -.2, 1.3), 8)]
    mass = [2, 32, 18, 18, 2]
    def f(t):
        n = [1 if not s else ez(t, s, s + 1.1) for *_, s in A]; d = sum(m * k * (1 if a[1] == 0 else -1) for m, k, a in zip(mass, n, A)); a = max(-.26, min(.26, d * .055 if abs(d) < 4 else d * .017)); a *= 1 + .12 * math.sin(t * 4.5) * (1 - ez(t, 1, 3)); P = put(a)
        for (m, side, p, s), k in zip(A, n): m.put(P[side] + V(*p) + V(0, 0, (1 - k) * 6), Quaternion(), 1.1 if k > .01 else .001)
        look((0, 0, -.3), 24, -90 + 5 * math.sin(t * .4), 10)
    return f

def mgburn():                                     # a strip of magnesium burns; inside, oxygen comes to the atoms and stays
    strip = box(GREY, (4.4, .7, .16), 1, .03); arms = [rod(DARK) for _ in 'ab']; fire = [(ball(h, 1), cone(h, 1, 0, 2), r, tall, y) for h, r, tall, y in (('FFEAA0', .92, 1.5, .5), ('FFF8E0', .66, 1.15, .1), ('FFFFFF', .42, .8, -.35))]; dust = [(ball(WHITE, .1), rnd.uniform(-1, 1), rnd.uniform(0, 1)) for _ in range(14)]
    Mg = [(ball(GREY, .76), V((i % 4 - 1.5) * 1.72, 0, (i // 4 - 1) * 1.72), i) for i in range(12)]; O_ = []
    for m in range(6): O_.append(([ball(B, .56), ball(B, .56)], [rnd.uniform(-8, 8), 0, rnd.choice((-1, 1)) * rnd.uniform(3.5, 5)], [rnd.choice((-1, 1)) * rnd.uniform(1.2, 2.2), 0, rnd.uniform(-1.2, 1.2)], 5.4 + m * .55, rnd.uniform(0, 6)))
    site = lambda i, odd: V((2 * (i % 4) + (i // 4 + odd) % 2 - 3.5) * 1.32, 0, (i // 4 - 1) * 1.32)      # rows of MgO: every Mg has O beside, above and below
    def f(t):
        far = 1 - ez(t, 3.2, 4.2); near = ez(t, 3.7, 4.7)
        burn = min(1, max(0, (t - .6) / 2.8)); left = 4.4 * (1 - .72 * burn); strip.scale = (left / 4.4 * max(far, .001),) + (max(far, .001),) * 2; strip.location = (-2.2 + left / 2 - 1, 0, .4); strip.hide_render = far < .02
        for s, o in zip((-1, 1), arms): span(o, (-3.1, 0, .4 + .12 * s), (-7.4, 0, 1.4 + .7 * s), .13); o.hide_render = far < .05
        fl = far * ez(t, .4, .9) * (1 + .16 * math.sin(t * 23) + .1 * math.sin(t * 37)); tip = V(-3.2 + left, 0, .5)
        for n, (o, c, r, tall, y) in enumerate(fire):
            w = r * max(fl, .001) * (1 + .07 * math.sin(t * 31 + n)); up = tall * w * (1.25 + .22 * math.sin(t * 19 + n * 2)); o.location = tip + V(0, y, .35 * r); o.scale = (w, w, w); c.location = o.location + V(.12 * math.sin(t * 13 + n) * w, 0, up + .1 * w); c.scale = (w * .985, w * .985, up); o.hide_render = c.hide_render = fl < .03
        for o, x, p in dust: u = (t * .5 + p) % 1; o.location = tip + V(x * .9, 0, -.4 - 3.6 * u * u); show(o, .11 * far if t > .9 else 0)
        n = [ez(t, T, T + 1.1) for *_, T, _ in O_ for _ in 'ab']; grow = ez(t, 5.6, 9.4)
        for o, p, i in Mg: o.location = p.lerp(site(i, 0), grow) + wob(t, i, 1.4) * .05; show(o, (.76 - .24 * grow) * near)      # the ion Mg2+ is smaller than the atom
        for m, (two, p, v, T, a) in enumerate(O_):
            q = Quaternion((0, 1, 0), a + t * 1.3)
            for s, o in zip((-1, 1), two): j = m * 2 + (s + 1) // 2; free = roam(p, v, t, (8.6, 1, 4.6)) + q @ V(s * .46, 0, 0); k = ez(t, T, T + 1.3); o.location = free.lerp(site(j, 1), k) + V(0, -1.5 * math.sin(k * math.pi), 0); show(o, (.56 + .22 * k) * near)      # and O2- larger
        look((0, 0, 0), 23 - 4 * (1 - far) * (1 - near), -90 + 5 * math.sin(t * .4), 8)
    return f

def halve():                                      # N2 + 3 H2 -> 2 NH3: four molecules become two, the lid comes down
    N1, N2 = V(-1.9, 0, -1.9), V(1.9, 0, -1.9); at = lambda c: [c + V(*p) * 1.12 for _, p in MOLS['NH3'][1:]]; g1, g2 = at(N1), at(N2)
    P0 = [(-2.6, 0, 1.6), (2.3, 0, 2.2), (.2, 0, -.6)]; A = [('N', [(-3.3, 0, -1.9), N1]), ('N', [(-2.4, 0, -1.9), N2])] + [('H', [V(*P0[i // 2]) + V(-.34 if i % 2 else .34, 0, 0), (g1 + g2)[i]]) for i in range(6)]
    rx = React(A, [], .1); W_, D_ = 8.6, 4.2; lid = box(B, (W_, D_, .4), 1, .08); stem = rod(DARK); post = [rod(GREY) for _ in range(4)]; floor = box(GREY, (W_ + .3, D_ + .3, .3), 1, .06); floor.location = (0, 0, -3.8)
    for o, (x, y) in zip(post, ((-1, -1), (1, -1), (-1, 1), (1, 1))): span(o, (x * W_ / 2, y * D_ / 2, -3.7), (x * W_ / 2, y * D_ / 2, 4.4), .06)
    dots = [ball(G, .3) for _ in range(4)]
    def f(t):
        k = ez(t, 3.4, 5.6); rx.put(k, wob(t, 1) * .18); z = 3.5 - 3.4 * ez(t, 4.4, 6.6); lid.location = (0, 0, z); span(stem, (0, 0, z), (0, 0, z + 5), .22)
        for i, o in enumerate(dots): o.location = (6.6, 0, -3.2 + i * .95); show(o, .32 * (1 if i < 2 else 1 - ez(t, 5.4, 6.2)))
        look((.7, 0, 0), 23.5, -90 + 6 * math.sin(t * .4), 10)
    return f

def limmol():                                     # six H2 and two O2 in a box: two meetings, then the oxygen is gone
    box_ = (6.2, .9, 3.4); frame(0, 14.2, 3, 8.2, -4.1, .07); q = lambda a, t: Quaternion((.3, 1, .2), a + t * 1.2); MEET = ((2.8, V(-2.8, 0, 1)), (6, V(2.9, 0, -.9))); near = [V(0, 0, 0), V(-1.3, 0, .8), V(1.3, 0, -.8)]
    def ways(seed): g = random.Random(seed); return [([g.uniform(-b, b) for b in box_], [g.choice((-1, 1)) * g.uniform(*r) for r in ((.5, 1.3), (.2, .4), (.35, 1))], g.uniform(0, 6)) for _ in range(12)]      # 0, 1: H2 that stay. then for each meeting: O2, H2, H2, and two H2O
    def spots(w, t):                              # where the molecules are at second t
        out = [roam(w[i][0], w[i][1], t, box_) for i in (0, 1)]
        for n, (T, c) in enumerate(MEET):
            b = 2 + 5 * n
            if t < T: out += [roam(w[b + m][0], w[b + m][1], t, box_).lerp(c + near[m], ez(t, T - 1.3, T)) for m in range(3)]
            else: out += [(c + V(-1.25 if m == 0 else 1.25, 0, 0)).lerp(roam(w[b + 3 + m][0], w[b + 3 + m][1], t, box_), ez(t, T + .9, T + 2.6)) for m in range(2)]
        return out
    def room(w):                                  # the smallest gap on the screen; partners that are meeting do not count
        best = 9
        for x in range(49):
            t = x * .25; P = spots(w, t); busy = [T - 1.5 < t < T + 1.8 for T, _ in MEET]; cut = 2 + (3 if t < MEET[0][0] else 2); team = [9, 8] + [0] * (cut - 2) + [1] * (len(P) - cut)
            for i, a in enumerate(P):
                for j in range(i):
                    if not (team[i] == team[j] and busy[team[i]]): best = min(best, math.hypot(a.x - P[j].x, a.z - P[j].z))
            if best < room.top: break
        room.top = max(room.top, best); return best
    room.top = 0; w = ways(max(range(12000), key=lambda k: room(ways(k)))); print('gap', round(room.top, 2)); free = [Mol('H2') for _ in range(2)]; marks = [ring(R, .07) for _ in 'ab']; sets = []
    for n, (T, c) in enumerate(MEET):
        A = [(ball(*SYM['O']), 0, V(s * .46, 0, 0), i, V(0, 0, 0)) for i, s in enumerate((-1, 1))]
        for i in range(4): A.append((ball(*SYM['H']), 1 + i // 2, V(.3 if i % 2 else -.3, 0, 0), i % 2, V(.6 if i // 2 else -.6, -.05, -.44)))
        sets.append((T, c, 2 + 5 * n, A))
    def f(t):
        for (p, v, a), m, o in zip(w, free, marks): at = roam(p, v, t, box_); m.put(at, q(a, t)); s = ez(t, 8.6, 9.3); o.location = at; o.rotation_quaternion = UPR; show(o, 1.15 * s * (1 + .06 * math.sin(t * 6)))
        for T, c, b, A in sets:
            come, turn, go = ez(t, T - 1.3, T), ez(t, T, T + .9), ez(t, T + .9, T + 2.6)
            for o, m, off, j, off2 in A:
                p, v, a = w[b + m]; at = roam(p, v, t, box_).lerp(c + near[m], come) + q(a, t).slerp(Quaternion(), come) @ off
                p, v, a = w[b + 3 + j]; bt = (c + V(-1.25 if j == 0 else 1.25, 0, 0)).lerp(roam(p, v, t, box_), go) + Quaternion().slerp(q(a, t), go) @ off2
                o.location = at.lerp(bt, turn)
        look((0, 0, 0), 23.5, -90 + 6 * math.sin(t * .4), 7)
    return f

def tables():                                     # 3 tops and 10 legs: two tables, though there were more legs than tops
    tops = [box('E2A75E', (3.4, 2.2, .34), 1, .1) for _ in range(3)]; legs = [box(B, (.34, .34, 1.9), 1, .08) for _ in range(10)]; mark = ring(R, .05); place = [V(.7, 0, -1.6), V(5.3, 0, -1.6)]
    home = [V(-5.4, 0, 2.2 + i * .42) for i in range(3)]; row = [V(-7.3 + i * .62, -.2, -2.4) for i in range(10)]; corner = [(-1.35, -.75), (1.35, -.75), (-1.35, .75), (1.35, .75)]
    def f(t):
        for i, o in enumerate(legs):
            if i < 8: s = i // 4; k = ez(t, 1.4 + s * 3.2 + (i % 4) * .3, 2.4 + s * 3.2 + (i % 4) * .3); x, y = corner[i % 4]; o.location = hop(row[9 - i], place[s] + V(x, y, -.8), k, 2.2)
            else: o.location = row[9 - i]
        for i, o in enumerate(tops):
            if i < 2: k = ez(t, 3 + i * 3.2, 4.1 + i * 3.2); o.location = hop(home[2 - i], place[i] + V(0, 0, .32), k, 1)
            else: k = ez(t, 8.4, 9.4); o.location = home[0].lerp(V(-5.4, 0, -1.3), k * 0)
        s = ez(t, 9, 9.6); mark.location = (-6.98, -.6, -2.4); mark.rotation_quaternion = UPR; show(mark, 1.35 * s * (1 + .05 * math.sin(t * 6)))
        look((-.6, 0, -.2), 24.5, -90 + 5 * math.sin(t * .4), 14)
    return f

def fewer():                                      # 5 H2, 3 O2, sets of 2 + 1: the hydrogen, of which there was more, is the first to end
    H_ = [Mol('H2') for _ in range(5)]; O_ = [Mol('O2') for _ in range(3)]; P = [box('DCEBFA', (4.1, 2.6, .24), 1, .08) for _ in range(3)]; X = (-4.9, 0, 4.9); gap = ring(R, .07)
    h0 = [V(-5.2 + i * 2.6, 0, 3.7) for i in range(5)]; o0 = [V(-5.2 + i * 2.6, 0, 1.9) for i in range(3)]; hs = [(0, -.95, .35), (0, .95, .35), (1, -.95, .35), (1, .95, .35), (2, -.95, .35)]
    def f(t):
        for o, x in zip(P, X): o.location = (x, 0, -2.6)
        for i, m in enumerate(H_): s, x, z = hs[i]; k = ez(t, 2 + s * 1.9 + (i % 2) * .45, 3.1 + s * 1.9 + (i % 2) * .45); m.put(hop(h0[i], V(X[s] + x, -.3, -2.05 + z * .2), k, .8) + wob(t, i) * .05, Quaternion(), 1.05)
        for i, m in enumerate(O_): k = ez(t, 2.6 + i * 1.9, 3.7 + i * 1.9); m.put(hop(o0[i], V(X[i], .1, -.85), k, .8) + wob(t, i + 7) * .05, Quaternion(), 1.05)
        s = ez(t, 8, 8.6); gap.location = (X[2] + .95, -.4, -1.98); gap.rotation_quaternion = UPR; show(gap, .85 * s * (1 + .07 * math.sin(t * 6)))
        look((0, 0, 0), 23.5, -90 + 4 * math.sin(t * .4), 10)
    return f

def purity():                                     # 20 pieces of rock, 17 of them limestone. Acid takes the limestone, 3 pieces stay
    bad = (3, 11, 16); C = [(box(DARK if i in bad else B, (1.14, 1.14, 1.14), 1, .12), V((i % 5 - 2) * 1.17, (.6 if i // 5 % 2 else -.6), -2.2 + (i // 10) * 1.17), i) for i in range(20)]; dish = disc('DCEBFA', 4.6, .2); dish.location = (0, 0, -2.95)
    bub = [(ball(WHITE, .2), rnd.uniform(-3, 3), rnd.uniform(-1, 1), rnd.random(), rnd.uniform(.12, .3)) for _ in range(34)]; drops = [(ball(R, .2), rnd.uniform(-2.6, 2.6), rnd.random()) for _ in range(9)]
    def f(t):
        for o, p, i in C: k = 0 if i in bad else ez(t, 3 + (i * 7 % 20) * .17, 4.6 + (i * 7 % 20) * .17); s = 1 - k; o.location = p + (V((bad.index(i) - 1) * 2.4 - p.x, -p.y, -2.27 - p.z) * ez(t, 7, 8.2) if i in bad else V(0, 0, -.5 * k)); o.scale = (max(s, .001),) * 3; o.hide_render = s < .02
        fizz = ez(t, 2.8, 3.4) * (1 - ez(t, 7.2, 8))
        for o, x, y, p, r in bub: u = (t * .55 + p) % 1; o.location = (x + .2 * math.sin(t * 3 + p * 9), y, -1.8 + u * 5.6); show(o, r * fizz * (1 - u ** 4))
        for o, x, p in drops: u = (t * .8 + p) % 1; o.location = (x, -.2, 4.6 - 6 * u * u); show(o, .2 if 1.8 < t < 6.8 else 0)
        look((0, 0, -.4), 21, -90 + 6 * math.sin(t * .4), 13)
    return f
