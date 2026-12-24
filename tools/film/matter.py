# Units 1 and 2: matter and atoms, bonding and formulas
from stage import *
SECONDS = dict(mixtures=9, shells=9, groups=9, covalent=8, formulas=9)
POSTER = dict(mixtures=3.4, shells=8, groups=6.5, covalent=6, formulas=8)

def mixtures():                                   # sand stays on the filter, water evaporates, salt crystallises
    for x in range(-9, 10):
        if x % 2 == 0: span(rod(GREY), (x * .5, -1.6, 1), (x * .5, 1.6, 1), .07)
    for a, b in (((-4.6, -1.6, 1), (4.6, -1.6, 1)), ((-4.6, 1.6, 1), (4.6, 1.6, 1)), ((-4.6, -1.6, 1), (-5.6, -1.6, 4.6)), ((4.6, -1.6, 1), (5.6, -1.6, 4.6))): span(rod(DARK), a, b, .1)
    for a, b in (((-4.4, 0, -.2), (-4.4, 0, -4.6)), ((-4.4, 0, -4.6), (4.4, 0, -4.6)), ((4.4, 0, -4.6), (4.4, 0, -.2))): span(rod(DARK), a, b, .1)
    sand = [(ball(YEL, .62), V(-3.6 + (i % 6) * 1.42 + rnd.uniform(-.1, .1), rnd.uniform(-.7, .7), 1.75 + (i // 6) * 1.2)) for i in range(12)]
    wet = []
    for i in range(34):
        salt = i < 8; top = V(rnd.uniform(-4, 4), rnd.uniform(-1, 1), rnd.uniform(1.6, 4.4)); low = V(-3.9 + (i * 5 % 27) * .3, rnd.uniform(-.7, .7), -4.1 + (i * 7 % 10) * .27)
        cr = V(-1.05 + (i % 4) * .7, 0, -4.2 + (i // 4) * .7); wet.append((ball(R if salt else B, .34 if salt else .27), top, low, cr, .8 + i * .06, 5.2 + rnd.uniform(0, 1.6), rnd.uniform(0, 6), salt))
    def f(t):
        for o, p in sand: o.location = p + wob(t, p.x, 1) * .12 * (1 - ez(t, 3, 4)) 
        for o, a, b, cr, s, e, ph, salt in wet:
            k = ez(t, s, s + 1.3); p = a.lerp(b, k) + wob(t, ph) * .15
            if salt: p = p.lerp(cr, ez(t, 6.4, 8)); show(o, .34)
            else: u = ez(t, e, e + 1.7); p = p + V(0, 0, 4.2 * u); show(o, .27 * (1 - ez(t, e + .7, e + 1.7)))
            o.location = p
        look((0, 0, 0), 26, -90 + 6 * math.sin(t * .4), 9)
    return f

def flat(h, r, rings, col=G, er=.21):             # an atom seen from the front: rings of electrons. put(place, spin, how many electrons are shown)
    core = ball(h, r); rs = [(ring(GREY, .02), rad, [ball(col, er) for _ in range(n)]) for rad, n in rings]
    def put(c, spin, shown=99, on=1):
        c = V(*c); core.location = c; n = 0; spots = []
        for k, (o, rad, E) in enumerate(rs):
            first = n; o.location = c; o.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2); show(o, rad * min(1, max(0, (shown - first + .6)) * 1.6) * on)
            for i, e_ in enumerate(E): a = i / len(E) * 6.283 + spin * (1 if k % 2 else -1) + k * .4; p = c + V(math.cos(a) * rad, -.05, math.sin(a) * rad); spots.append(p); e_.location = p; show(e_, er * on * min(1, max(0, shown - n))); n += 1
        return spots
    return put, rs

def shells():                                     # sodium: electrons fill the shells from the inside
    put, rs = flat(R, .9, [(1.75, 2), (2.95, 8), (4.15, 1)]); glow = ring(YEL, .12); last = rs[2][2][0]
    def f(t):
        put((0, 0, 0), t * .22, 11 * min(1, max(0, (t - .5) / 5.6))); k = ez(t, 6.4, 7); show(glow, (.5 + .08 * math.sin(t * 6)) * k); glow.location = last.location + V(0, -.1, 0); glow.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2)
        look((0, 0, 0), 21, -90 + 8 * math.sin(t * .4), 8)
    return f

def groups():                                     # Li, Na, K: one more shell each time, the outer electron leaves more easily
    A = [flat(R, .5 + .1 * i, [(1 + j * .62, 2 if j == 0 else 8) for j in range(i + 1)] + [(1 + (i + 1) * .62, 1)], er=.15) for i in range(3)]; X = (-6.2, -1.5, 4.6)
    def f(t):
        for i, ((put, rs), x) in enumerate(zip(A, X)):
            on = ez(t, i * .9, i * .9 + .8); put((x, 0, 0), t * .25, 99, max(on, .001)); e_ = rs[-1][2][0]; a = -t * .25 * (1 if (i + 1) % 2 == 0 else -1); rad = rs[-1][1]
            go = ez(t, 4, 7.6) * (0, .35, 1)[i]; back = math.sin(min(1, max(0, (t - 4) / 3.6)) * math.pi) * (.5, .3, 0)[i]; home = V(x, -.05, rad); e_.location = V(*e_.location).lerp(home, ez(t, 3, 3.9)) + V(0, 0, 3.4 * go + back)
            show(e_, (.15 + .12 * ez(t, 3, 3.9)) * on)
        look((-.4, 0, .5), 26, -90, 6)
    return f

def covalent():                                   # two chlorine atoms share one pair
    a, ar = flat(B, .8, [(2.3, 8)]); b, br = flat(B, .8, [(2.3, 8)])
    pa, pb = ar[0][2][7], br[0][2][7]; own = [e_ for r_ in (ar, br) for e_ in r_[0][2][:7]]; mine = ball(YEL, .3); yours = ball(YEL, .3)
    def f(t):
        k = ez(t, 1.6, 4.4); d = 4.4 - 2.45 * k; T = t * .0
        for s, (put, rs) in ((-1, (a, ar)), (1, (b, br))):
            put((s * d, 0, 0), 0); E = rs[0][2]
            for i in range(7): u = (i // 2 - 1) * math.pi / 2 + (i % 2 - .5) * .24 + math.pi if i < 6 else 0; c = V(s * d, -.05, 0); o = E[i]; o.location = c + (V(-math.cos((i // 2 - 1) * math.pi / 2 + (i % 2 - .5) * .26) * 2.3 * -s, 0, math.sin((i // 2 - 1) * math.pi / 2 + (i % 2 - .5) * .26) * 2.3) if i < 6 else V(-s * 2.3, 0, 0))
            show(E[6], 0); show(E[7], 0)
        spin = .13 * math.sin(t * 2); m = ez(t, 3.6, 4.8)
        mine.location = V(-d + 2.3, -.2, .02).lerp(V(0, -.2, .42 + spin), m); yours.location = V(d - 2.3, -.2, -.02).lerp(V(0, -.2, -.42 - spin), m)
        look((0, 0, 0), 21, -90 + 7 * math.sin(t * .5), 8)
    return f

def formulas():                                   # Al 3+ and O 2-: charges are balanced on a beam
    beam = box(DARK, (9.4, .5, .3)); post = box(DARK, (.5, .5, 3.4)); post.location = (0, 0, -3.1); foot = box(DARK, (3.4, 2, .3)); foot.location = (0, 0, -4.7); piv = ball(YEL, .42)
    pans = [box(GREY, (3.4, 2, .2)), box(GREY, (3.4, 2, .2))]; cub = {}
    for s, h, n, m in ((-1, R, 2, 3), (1, B, 3, 2)):
        for i in range(n):
            for j in range(m): cub[s, i, j] = box(h if i % 2 == 0 else ('FF7A85' if h == R else '6FABFF'), (.92, .92, .92), 1, .1)
    T = {(-1, 0): .2, (1, 0): 1.1, (1, 1): 2.6, (-1, 1): 4, (1, 2): 5.6}; tilt = [0.]
    def weight(s, t): return sum((3 if s < 0 else 2) * ez(t, a + .7, a + 1.2) for (k, i), a in T.items() if k == s)
    def f(t):
        d = weight(1, t) - weight(-1, t); a = math.radians(6.5 * d); q = Quaternion((0, 1, 0), a); beam.rotation_quaternion = q; beam.location = (0, 0, -1.3); piv.location = (0, -.35, -1.3)
        for s, o in zip((-1, 1), pans): o.location = V(0, 0, -1.3) + q @ V(s * 4.6, 0, 0) + V(0, 0, .3)
        for (s, i, j), o in cub.items():
            k = ez(t, T[s, i], T[s, i] + 1); wide = 3 if s < 0 else 3; col = j if s < 0 else i; row = i if s < 0 else j
            o.location = pans[0 if s < 0 else 1].location + V((col - 1) * 1.02, 0, .62 + row * 1.0 + 5.5 * (1 - k)); o.hide_render = k < .02
        look((0, 0, -.6), 24, -90 + 6 * math.sin(t * .4), 9)
    return f
