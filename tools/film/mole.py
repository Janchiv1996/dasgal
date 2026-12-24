# Unit 3: the mole and stoichiometry
from stage import *
SECONDS = dict(moles=9, empirical=8, reacting=9, limiting=10, yield_=9, gasvolume=8, conc=9, titration=10)
POSTER = dict(moles=7.6, empirical=7, reacting=7.5, limiting=9, yield_=8.4, conc=5, titration=9)

def moles():                                      # a drop of water is a cloud of molecules, one of them comes close
    drop = ball(B, 1); M = []; n = 0
    for i in range(7):
        for j in range(3):
            for k in range(5):
                if (i + j + k) % 2 == 0: M.append(([ball(*SYM['O']), ball(*SYM['H']), ball(*SYM['H'])], V((i - 3) * 2.35 + rnd.uniform(-.25, .25), (j - 1) * 2.6 + 2.4, (k - 2) * 1.9 + rnd.uniform(-.2, .2)), rnd.uniform(0, 6)))
    big = React([('O', [(0, 0, 0)]), ('H', [(.86, 0, -.62)]), ('H', [(-.86, 0, -.62)])], [])
    def f(t):
        k, c = ez(t, 1.8, 4), ez(t, 5, 6.4); show(drop, 2.7 * (1 - ez(t, 1.8, 2.7))); far = 1 - .0 * c
        for O_, p, a in M:
            q = Quaternion((.3, 1, .2), a + t * .5); s = max(.02, ez(t, 1.9, 2.8)) * (1 - .45 * c); at = p * (.18 + .82 * k) + V(0, 7 * c, 0) + wob(t, a) * .12
            for o, d, r in zip(O_, (V(0, 0, 0), V(.62, 0, -.45), V(-.62, 0, -.45)), (.5, .32, .32)): o.location = at + q @ (d * s); show(o, r * s if t > 1.8 else 0)
        big.put(0, (0, -3.2, 0), Quaternion((0, 0, 1), .25 * math.sin(t)), max(.01, 2.3 * c))
        look((0, 0, 0), 23, -90 + 5 * math.sin(t * .4), 8)
    return f

def empirical():                                  # 4 Fe and 6 O fall apart into two equal groups 2 : 3
    A = []
    G1 = [(-1, .9), (1, .9), (-1.5, -.8), (0, -.95), (1.5, -.8)]
    for s in (-1, 1):
        for i, (x, z) in enumerate(G1): A.append((ball(R if i < 2 else B, .86 if i < 2 else .7), V(s * 3.9 + x * 1.1, 0, z * 1.1), None))
    mix = [(-3.6, 1.7), (.3, 2), (-1.9, -.3), (3.7, 1.5), (2, -1.9), (-1.7, 2.1), (2.1, .6), (-3.9, -1.3), (4, -1), (-.2, -1.9)]
    plates = [box('DCEBFA', (6, 3, .25)), box('DCEBFA', (6, 3, .25))]
    def f(t):
        k = ez(t, 2, 4.4)
        for (o, p, _), (x, z) in zip(A, mix): o.location = V(x, 0, z).lerp(p, k) + wob(t, x + z, .9) * .13 * (1 - .6 * k)
        for s, o in zip((-1, 1), plates): show(o, ez(t, 3.8, 5)); o.location = (s * 3.9, 0, -1.95)
        look((0, 0, 0), 21.5, -90 + 7 * math.sin(t * .5), 9)
    return f

def reacting():                                   # 2 Mg + O2 -> 2 MgO, one set, then two more
    S = []
    for s in range(3): S.append(([ball(GREY, .72) for _ in range(2)], [ball(B, .56) for _ in range(2)], rod(DARK), [rod(G) for _ in range(2)], 2.7 - 2.7 * s, .8 + s * 2.3))
    line = rod(GREY); span(line, (.4, 0, -4), (.4, 0, 4), .05)
    def f(t):
        for Mg, O_, dbl, nb, z, t0 in S:
            go = ez(t, t0, t0 + 1.9); hop = V(0, 0, math.sin(go * math.pi) * .5)
            for i, (m, o) in enumerate(zip(Mg, O_)):
                goal = V(3 + 3.6 * i, 0, z); m.location = V(-7.4 + 1.7 * i, 0, z).lerp(goal - V(.62, 0, 0), go) + hop; o.location = V(-2.6 + .98 * i, 0, z).lerp(goal + V(.62, 0, 0), go) + hop
                span(nb[i], m.location, o.location, .16); nb[i].hide_render = go < .97
            span(dbl, O_[0].location, O_[1].location, .15); dbl.hide_render = go > .06
        look((0, 0, 0), 24, -90 + 6 * math.sin(t * .4), 8)
    return f

def limiting():                                   # 8 slices of bread, 3 of cheese: 3 sandwiches
    bread = [box('E2A75E', (2.3, 2, .42), 1, .16) for _ in range(8)]; cheese = [box(YEL, (2.3, 2, .2), 1, .05) for _ in range(3)]; mark = ring(R, .1)
    def f(t):
        for i, o in enumerate(bread):
            home = V(-5.6, 0, -2.4 + i * .5); s = i // 2 if i < 6 else None; o.location = home
            if s is not None: k = ez(t, 1 + s * 1.9 + (i % 2) * .7, 2 + s * 1.9 + (i % 2) * .7); src = V(-5.6, 0, -2.4 + (7 - i) * .5); goal = V(1 + s * 2.95, 0, -2.4 + (i % 2) * .64); p = src.lerp(goal, k); p.z += math.sin(k * math.pi) * 2.4; o.location = p
            else: o.location = V(-5.6, 0, -2.4 + (7 - i) * .5)
        for s, o in enumerate(cheese): k = ez(t, 1.35 + s * 1.9, 2.35 + s * 1.9); p = V(-2.4, 0, -2.4 + (2 - s) * .3).lerp(V(1 + s * 2.95, 0, -2.08), k); p.z += math.sin(k * math.pi) * 1.8; o.location = p
        show(mark, 1.5 * ez(t, 7.2, 7.8) * (1 + .05 * math.sin(t * 6))); mark.location = (-2.4, 0, -2.2); mark.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2)
        look((.1, 0, -.8), 24, -90 + 6 * math.sin(t * .4), 14)
    return f

def yield_():                                     # crystals are moved from the paper to the scale: some stay behind
    A = [box('DCEBFA', (6.4, 4, .22)), box(GREY, (6.4, 4, .5))]; A[0].location = (-4.3, 0, -1.6); A[1].location = (4.3, 0, -1.74); C = []
    for i in range(20): C.append((box(B, (.86, .86, .86), 1, .1), V(-4.3 + (i % 5 - 2) * 1.12, (i // 5 % 2 - .5) * 1.25, -1.02 + (i // 10) * .95), rnd.uniform(-.3, .3)))
    order = [19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 6, 5, 4, 2]
    def f(t):
        for i, (o, p, a) in enumerate(C):
            if i in order: n = order.index(i); k = ez(t, 1 + n * .3, 2 + n * .3); goal = V(4.3 + (n % 4 - 1.5) * 1.2, (n // 4 % 2 - .5) * 1.25, -1.04 + (n // 8) * .95); q = p.lerp(goal, k); q.z += math.sin(k * math.pi) * 2.6; o.location = q
            else: o.location = p + V(a, a, 0) * ez(t, 6, 6.8)
            o.rotation_quaternion = Quaternion((0, 0, 1), a * .6)
        look((0, 0, -.4), 23, -90 + 6 * math.sin(t * .4), 17)
    return f

def gasvolume():                                  # the same number of small and of big molecules fills the same volume
    for x in (-4, 4): frame(x, 6.4, 4, 6.4, -3.2, .07)
    P = []
    for x, h, r in ((-4, R, .22), (4, None, .3)):
        for i in range(12): P.append((x, [ball(R, .25), ball(R, .25)] if h else [ball(DARK, .36), ball(B, .34), ball(B, .34)], V((i % 3 - 1) * 1.95, (i % 2 - .5) * 1.6, (i // 3 - 1.5) * 1.55), 1.7 if h else .8, rnd.uniform(0, 6)))
    def f(t):
        for x, O_, g, v, a in P:
            c = V(x, 0, 0) + g + wob(t, a, v) * .42; q = Quaternion((.2, 1, .1), a + t * 1.4)
            D = [V(-.2, 0, 0), V(.2, 0, 0)] if len(O_) == 2 else [V(0, 0, 0), V(-.5, 0, 0), V(.5, 0, 0)]
            for o, d in zip(O_, D): o.location = c + q @ d
        look((0, 0, 0), 24, -90 + 8 * math.sin(t * .5), 9)
    return f

def conc():                                       # more solute in the same volume, then more water
    level = tank(0, 9, 7, -3.5); S = [(ball(R, .34), V((i * 7 % 18 - 8.5) * .45, rnd.uniform(-.5, .5), (i * 5 % 18) / 18), 0 if i < 6 else 1.6 + (i - 6) * .13, rnd.uniform(0, 6)) for i in range(18)]
    def f(t):
        up = ez(t, 5.6, 7.6); top = -.3 + 3.2 * up; level(top)
        for o, p, s, a in S:
            k = ez(t, s, s + 1.1) if s else 1; z = -2.85 + p.z * (top + 2.5); o.location = V(p.x, p.y, z + (1 - k) * 6) + wob(t, a) * .16; o.hide_render = k < .02
        look((0, 0, 0), 21, -90 + 5 * math.sin(t * .4), 6)
    return f

def titration():                                  # alkali drops into acid until the indicator turns pink
    tube = rod('DCE6F2'); span(tube, (0, 0, 2.1), (0, 0, 7.5), .42); fill = rod(B); span(rod(DARK), (0, 0, 1.4), (0, 0, 2.1), .14); tap = rod(R); span(tap, (-.6, 0, 2.05), (.6, 0, 2.05), .2)
    body = cone('EAF4FF', 2.7, 1.25, 2.6); body.location = (0, 0, -2.6); tint = paint(body, 'EAF4FF')
    for s in (-1, 1): span(rod(GREY), (s * 2.86, -.1, -3.95), (s * .72, -.1, -.1), .1); span(rod(GREY), (s * .72, -.1, -.1), (s * .72, -.1, .75), .1)
    lip = ring(GREY, .12); lip.location = (0, 0, .75); show(lip, .74); base = ring(GREY, .05); base.location = (0, 0, -3.95); show(base, 2.86); D = [ball(B, .2) for _ in range(6)]
    def f(t):
        go = min(t, 8.2); span(fill, (0, -.06, 2.15), (0, -.06, 7.1 - go * .42), .39)
        for i, o in enumerate(D): u = (t * .8 + i / 6) % 1; o.location = (0, 0, 1.3 - 2.7 * u * u); show(o, .2 if t < 8.2 else 0)
        flash = max(0, math.sin(t * 5)) * .35 * ez(t, 4, 7.4); tint('EAF4FF', 'FF5FA2', max(flash if t < 7.6 else 0, .75 * ez(t, 7.5, 8.3)))
        look((0, 0, 1.1), 28, -90, 7)
    return f
