# Biology
from stage import *
SECONDS = dict(enzyme=10, respiration=10, nephron=10)
POSTER = dict(enzyme=3.4, respiration=7, nephron=6)

def enzyme():                                     # the substrate fits, is split, the enzyme is free again
    r = random.Random(2); G2 = '7FE08A'; body = []
    for i in range(46):
        a = r.uniform(0, 6.283); z = r.uniform(-1, 1); q = V(math.cos(a) * math.sqrt(1 - z * z) * 3.1, math.sin(a) * math.sqrt(1 - z * z) * 1.7 + .5, z * 2.1 - 1.6)
        if q.z > -.9 and abs(q.x) < 1.75: continue
        body.append((ball(G if i % 3 else G2, r.uniform(.72, 1.0)), q, 1 if q.x > 0 else -1))
    for x, z in ((-2.4, .4), (2.4, .4), (-1.2, -1.6), (0, -1.9), (1.2, -1.6), (-2.1, -.7), (2.1, -.7), (-2.6, 1.1), (2.6, 1.1)): body.append((ball(G, .82), V(x, 0, z), 1 if x > .3 else -1 if x < -.3 else 0))
    S = [[ball(R, .72), ball(YEL, .72), rod(DARK)] for _ in range(2)]
    def f(t):
        grip = sum(ez(t, 1.6 + d, 2.4 + d) - ez(t, 3.4 + d, 4 + d) for d in (0, 4.6))
        for o, p, s in body: o.location = p + V(-s * .22 * grip, 0, 0) + wob(t, p.x, .6) * .05
        for n, (a, b, bond) in enumerate(S):
            u = t - n * 4.6; k, o_ = ez(u, .2, 1.8), ez(u, 3.6, 5.6); c = V(-5.5 + 5.5 * k, -.35, 4.6 - 4.55 * k); cut = ez(u, 2.7, 3.3); a.location = c + V(-.68 - .2 * cut, 0, 0) + V(-4.6 * o_, 0, 4.6 * o_); b.location = c + V(.68 + .2 * cut, 0, 0) + V(4.6 * o_, 0, 4.6 * o_)
            span(bond, a.location, b.location, .17); bond.hide_render = cut > .4 or u < 0; a.hide_render = b.hide_render = u < 0 or o_ > .99
        look((0, 0, -.1), 21, -90 + 7 * math.sin(t * .4), 9)
    return f

def respiration():                                # glucose is split, the mitochondrion uses oxygen, ATP comes out
    cell = ring('8CC1FF', .035); mito = ring('FF7A85', .07); folds = []
    for i in range(6): x = 1.2 + i * .78; h = 1.75 * math.sqrt(max(0, 1 - ((x - 3.1) / 2.9) ** 2)); s = 1 if i % 2 else -1; folds.append((x, h, s)); span(rod('FF7A85'), (x, 0, s * h), (x, 0, -s * h * .3), .17); ball('FF7A85', .17).location = (x, 0, -s * h * .3)
    hexa = [V(math.cos(i * math.pi / 3), 0, math.sin(i * math.pi / 3)) * .62 for i in range(6)]; g = [ball(DARK, .36) for _ in range(6)]; ox = [[ball(B, .3), ball(B, .3)] for _ in range(4)]; co = [[ball(DARK, .3), ball(B, .26), ball(B, .26)] for _ in range(4)]; atp = [ball(YEL, .24) for _ in range(32)]; r = random.Random(4)
    A = [(r.uniform(-.6, 1.8), r.uniform(1.6, 3.4), r.uniform(1.4, 4.8)) for _ in atp]
    def f(t):
        cell.location = (0, .6, 0); cell.scale = (6.9, 4.3, 1); cell.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2); mito.location = (3.1, 0, 0); mito.scale = (3.15, 2.05, 1); mito.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2)
        k, cut, go = ez(t, .3, 2), ez(t, 2.2, 3), ez(t, 3.2, 4.6); c = V(-9.5 + 6.2 * k, -.2, .4)
        for i, (o, p) in enumerate(zip(g, hexa)): half = 1 if i < 3 else -1; q = c + p + V(0, 0, half * .75 * cut); q = q.lerp(V(1.6 + (i % 3) * .9, -.3, half * .75), go); o.location = q; show(o, .36 * (1 - ez(t, 5 + (i % 3) * .5, 5.6 + (i % 3) * .5)))
        for i, (a, b) in enumerate(ox): u = ez(t, 2.6 + i * .7, 4.4 + i * .7); p = V(8.6, -.2, 3.4 - i * 2.1).lerp(V(4.4, -.4, .8 - i * .5), u); a.location, b.location = p + V(-.24, 0, 0), p + V(.24, 0, 0); s = .3 * (1 - ez(t, 4.6 + i * .7, 5.1 + i * .7)); show(a, s); show(b, s)
        for i, (a, b, d) in enumerate(co): u = ez(t, 5.4 + i * .5, 7.6 + i * .5); p = V(3.4, -.5, -.6).lerp(V(6 - i * 2.6, -.5, -6.4), u); a.location, b.location, d.location = p, p + V(-.42, 0, 0), p + V(.42, 0, 0); s = 1 if u > .01 else 0; show(a, .3 * s); show(b, .26 * s); show(d, .26 * s)
        for i, (o, (x, z, y)) in enumerate(zip(atp, A)): t0 = 2.7 + i * .1 if i < 2 else 5.2 + i * .09; u = ez(t, t0, t0 + 1.6); start = V(-3, -.4, .4) if i < 2 else V(3, -.5, .2); end = V(-5 + (i % 8) * .62, -.4, .3 + (i // 8) * .62); o.location = start.lerp(end, u); show(o, .24 * min(1, u * 5))
        look((0, 0, 0), 25, -90 + 5 * math.sin(t * .4), 6)
    return f

def nephron():                                    # filtration on the left, useful things return on the right
    wall = [ball('FF9AA3', .46) for _ in range(17)]
    for i, o in enumerate(wall): o.location = (-8 + i * 1.0, 0, 0)
    for z, h in ((3.5, R), (-3.5, 'F0B84A')): span(rod(h), (-10, 0, z), (10, 0, z), .24)
    span(rod('FF9AA3'), (-10, 0, 0), (10, 0, 0), .1); r = random.Random(3); P = []
    for i in range(4): P.append((ball(R, .78), 'cell', i / 4, 1.9 + (i % 2) * .5, 0))
    for i in range(4): P.append((ball('9B6BFF', .6), 'protein', i / 4 + .12, 1.2 + (i % 2) * 1.2, 0))
    for kind, h, s, n in (('water', B, .26, 12), ('glucose', G, .34, 5), ('urea', GREY, .32, 5)):
        for i in range(n): P.append((ball(h, s), kind, i / n + r.uniform(-.02, .02), r.uniform(.9, 2.7), r.uniform(0, 6)))
    def f(t):
        for o, kind, ph_, z, a in P:
            u = (t / 10 + ph_) % 1; x = -10 + 20 * u; y = -.5 if kind in ('cell', 'protein') else -.62
            if kind in ('cell', 'protein'): zz = z
            else:
                down = ez(x, -7 + (a % 3), -4.6 + (a % 3)); back = ez(x, 1 + (a % 3), 3.6 + (a % 3)) if kind == 'glucose' or (kind == 'water' and a > .7) else 0; low = -z - .1; zz = z + (low - z) * down; zz = zz + (z - zz) * back
            o.location = V(x, y, zz) + wob(t, a) * .1
            if kind == 'cell': o.scale = (.8, .8, .5)
        look((0, 0, 0), 23, -90, 5)
    return f
