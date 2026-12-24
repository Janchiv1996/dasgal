# Unit 9: organic chemistry. zig(n) and React are in stage.py
from stage import *
SECONDS = dict(naming=10, alkanes=10, alkenes=9, alcohols=10, carbonyl=10, esters=10, amines=10)
POSTER = dict(naming=8.6, alkanes=8.6, alkenes=8, alcohols=1.4, carbonyl=8.6, esters=8.4, amines=8.6)

def naming():                                     # count the carbons from the end nearer to Cl
    C, H = zig(4, 1.75, .56); atoms = [('C', [c]) for c in C]; bonds = [(i, i + 1, 1, 0, 0) for i in range(3)]
    for i, hs in enumerate(H):
        for j, h_ in enumerate(hs):
            cl = (i, j) == (1, 0); d = V(0, -.3, 1.62) if cl else V(0, 1.1, .1) if i == 1 else (h_ - C[i]) * 1.12; bonds.append((i, len(atoms), 1, 0, 0)); atoms.append(('Cl' if cl else 'H', [C[i] + d]))
    m = React(atoms, bonds); mark = [ring(YEL, .1) for _ in range(4)]; big = ring(G, .1)
    def f(t):
        q = Quaternion((1, 0, 0), .2) @ Quaternion((0, 0, 1), .1 * math.sin(t * .6)); W_ = m.put(0, (0, 0, -.6), q, 1.2)
        for i, o in enumerate(mark): k = ez(t, 1.2 + i * .9, 1.7 + i * .9); show(o, 1.12 * k + .35 * math.sin(k * math.pi)); o.location = W_[i] + V(0, -.62, .1); o.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2)
        cl = [i for i, a in enumerate(atoms) if a[0] == 'Cl'][0]; k = ez(t, 6, 6.6); show(big, k * (1.42 + .08 * math.sin(t * 6))); big.location = W_[cl] + V(0, -.8, 0); big.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2)
        look((0, 0, .2), 16.5, -90, 8)
    return f

def alkanes():                                    # methane, ethane, propane, butane: one CH2 more each time
    n = 4; places = []; M = []
    for k in range(1, n + 1):
        C, H = zig(k, 1.6, .5)
        if k == 1: H = [[C[0] + V(*p) * 1.1 for p in ((0, -.8, .55), (0, .8, .55), (-.86, 0, -.5), (.86, 0, -.5))]]
        at = [('C', [c]) for c in C]; bd = [(i, i + 1, 1, 0, 0) for i in range(k - 1)]
        for i, hs in enumerate(H):
            for h_ in hs: bd.append((i, len(at), 1, 0, 0)); at.append(('H', [h_]))
        M.append(React(at, bd))
    def f(t):
        s = min(3, int(t / 2.4)); u = t - s * 2.4
        for i, m in enumerate(M):
            on = ez(u, 0, .7) if i == s else (1 - ez(u, 0, .35)) if i == s - 1 else 0; m.put(0, (0, 0, 0), Quaternion((1, 0, 0), .3) @ Quaternion((0, 0, 1), .38 + .2 * math.sin(t * .8)), max(.01, 1.25 * on))
            if on < .02:
                for o in m.o: o.hide_render = True
                for _, r_ in m.b:
                    for o in r_: o.hide_render = True
        look((0, 0, 0), 16.5, -90, 8)
    return f

def alkenes():                                    # Br2 opens the double bond
    flat_ = [V(-.95, 0, 0), V(.95, 0, 0)]; H0 = [V(-1.75, -1.15, 0), V(-1.75, 1.15, 0), V(1.75, -1.15, 0), V(1.75, 1.15, 0)]; C1 = [V(-.95, 0, -.3), V(.95, 0, .3)]; H1 = [V(-1.75, -1.0, -.75), V(-1.75, 1.0, -.75), V(1.75, -1.0, .75), V(1.75, 1.0, .75)]; Br0 = [V(-.95, 0, 4.4), V(.95, 0, 4.4)]; Br1 = [V(-.95, 0, 2.6), V(.95, 0, 2.6)]; Br2 = [V(-1.1, 0, 1.75), V(1.1, 0, -1.75)]
    m = React([('C', [flat_[0], flat_[0], C1[0]]), ('C', [flat_[1], flat_[1], C1[1]])] + [('H', [a, a, b]) for a, b in zip(H0, H1)] + [('Br', [Br0[0], Br1[0], Br2[0]]), ('Br', [Br0[1], Br1[1], V(1.75, 0, 2.6), Br2[1]][:3])], [(0, 1, 2, 0, 1), (0, 1, 1, 2, 2), (0, 2, 1, 0, 2), (0, 3, 1, 0, 2), (1, 4, 1, 0, 2), (1, 5, 1, 0, 2), (6, 7, 1, 0, 1), (0, 6, 1, 2, 2), (1, 7, 1, 2, 2)])
    m.P[7] = [Br0[1], Br1[1], V(1.35, 0, 2.15)]
    def f(t): s = ez(t, 1.2, 3) + ez(t, 3.4, 5.2); m.put(s, (0, 0, -.7), Quaternion((0, 0, 1), .35 + .25 * math.sin(t * .5)) @ Quaternion((1, 0, 0), .12), 1.15); look((0, 0, .3), 16.5, -90, 14)
    return f

def alcohols():                                   # ethanol + [O]: two H leave as water, C=O stays
    c1, c2, o = V(-1.9, 0, -.5), V(-.2, 0, .45), V(1.45, 0, -.45); ox0, ox1 = V(6.2, 0, 2.6), V(2.6, 0, 2.2); ow = V(4.6, 0, 2.3)
    A = [('C', [c1]), ('C', [c2, c2, c2 + V(0, 0, 0)]), ('O', [o, o, V(1.25, 0, -.4)]), ('H', [c1 + V(-1, 0, .5)]), ('H', [c1 + V(0, -.95, -.6)]), ('H', [c1 + V(0, .95, -.6)]), ('H', [c2 + V(0, .95, .65), c2 + V(0, .95, .65), c2 + V(-.1, 0, 1.18)]), ('H', [c2 + V(0, -.95, .65), c2 + V(.2, -.7, .85), ow + V(-.86, 0, -.62)]), ('H', [o + V(.95, 0, .45), o + V(1.0, 0, .7), ow + V(.86, 0, -.62)]), ('O', [ox0, ox1, ow])]
    m = React(A, [(0, 1, 1, 0, 2), (1, 2, 1, 0, 1), (1, 2, 2, 2, 2), (0, 3, 1, 0, 2), (0, 4, 1, 0, 2), (0, 5, 1, 0, 2), (1, 6, 1, 0, 2), (1, 7, 1, 0, 1), (2, 8, 1, 0, 1), (9, 7, 1, 2, 2), (9, 8, 1, 2, 2)])
    def f(t): s = ez(t, 2, 3.8) + ez(t, 4.2, 6.4); m.put(s, (-1, 0, -.8), Quaternion((0, 0, 1), .16 * math.sin(t * .6)), 1.15); look((0, 0, .2), 18, -90, 10)
    return f

def carbonyl():                                   # an aldehyde gives electrons to Ag+, silver covers the glass
    glass = box('DCEBFA', (.35, 5, 8)); glass.location = (5.6, 0, 0); c, o = V(-3.9, 0, 0), V(-3.0, 0, 1.45); me = V(-5.4, 0, -.55)
    m = React([('C', [me]), ('C', [c]), ('O', [o]), ('H', [c + V(1.05, 0, -.62), c + V(1.05, 0, -.62), V(-1.2, 0, -2.3)]), ('H', [me + V(-.95, 0, .5)]), ('H', [me + V(0, -.95, -.6)]), ('H', [me + V(0, .95, -.6)]), ('O', [V(-1.5, 0, -5.5), V(-1.6, 0, -3), c + V(1.15, 0, -.85)]), ], [(0, 1, 1, 0, 2), (1, 2, 2, 0, 2), (1, 3, 1, 0, 1), (0, 4, 1, 0, 2), (0, 5, 1, 0, 2), (0, 6, 1, 0, 2), (1, 7, 1, 2, 2), (7, 3, 1, 2, 2)]); m.P[3][2] = c + V(2.0, 0, -.45)
    Ag = [(ball(LB, .56), V(-.5 + (i % 4) * 1.2, (i % 2) * .4, -3.3 + (i * 5 % 13) * .56), V(5.0, (i % 2 - .5) * .9, -3 + i * .5), rnd.uniform(0, 6)) for i in range(13)]; tint = [paint(o_, LB) for o_, *_ in Ag]; E = [ball(G, .2) for _ in Ag]
    def f(t):
        m.put(ez(t, 1.6, 3) + ez(t, 3, 4.6), wob(t, 1) * .06, Quaternion((0, 0, 1), .1 * math.sin(t * .7)))
        for i, ((o_, p, g, a), c_, e_) in enumerate(zip(Ag, tint, E)):
            t0 = 2.2 + i * .42; q = p + wob(t, a) * .22; k = ez(t, t0 + .7, t0 + 2); u = ez(t, t0, t0 + .7); e_.location = V(-3, -.6, .3).lerp(q, u); show(e_, .2 * (u > .01) * (u < .99)); o_.location = q.lerp(g, k); c_(LB, 'B9C2CF', u if u < 1 else 1); show(o_, .52 + .06 * k)
        look((.2, 0, 0), 20.5, -90 + 6 * math.sin(t * .4), 8)
    return f

def esters():                                     # acid + alcohol -> ester + water
    a1, a2 = V(-5.2, 0, -.5), V(-3.7, 0, .35); oD = V(-3.7, 0, 1.75); oH = V(-2.4, 0, -.4); hA = V(-1.6, 0, .2); oB, hB, cB = V(1.9, 0, -.4), V(1.0, 0, .2), V(3.3, 0, .4); ow = V(2.9, 0, 2.8); d = V(1.15, 0, 0)
    n2 = V(-1.05, 0, -.45)
    A = [('C', [a1, a1 + d, a1 + d * 1.9]), ('C', [a2, a2 + d, a2 + d * 1.9]), ('O', [oD, oD + d, oD + d * 1.9]), ('O', [oH, oH + d, ow]), ('H', [hA, hA + d * .9 + V(0, 0, .3), ow + V(-.8, 0, -.6)]), ('O', [oB, oB - d, V(-.25, 0, -.45)]), ('H', [hB, hB - d * .5 + V(.2, 0, .5), ow + V(.8, 0, -.6)]), ('C', [cB, cB - d, V(1.15, 0, .4)])]
    A += [('H', [a1 + k, a1 + d + k, a1 + d * 1.9 + k]) for k in (V(-.95, 0, .5), V(0, -.95, -.6), V(0, .95, -.6))]; A += [('H', [cB + k, cB - d + k, V(1.15, 0, .4) + k]) for k in (V(.95, 0, -.5), V(0, -.95, .6), V(0, .95, .6))]
    m = React(A, [(0, 1, 1, 0, 2), (1, 2, 2, 0, 2), (1, 3, 1, 0, 1), (3, 4, 1, 0, 2), (5, 6, 1, 0, 1), (5, 7, 1, 0, 2), (1, 5, 1, 2, 2), (3, 6, 1, 2, 2)] + [(0, 8 + i, 1, 0, 2) for i in range(3)] + [(7, 11 + i, 1, 0, 2) for i in range(3)])
    def f(t): m.put(ez(t, 1.4, 3) + ez(t, 3.4, 5.8), (.4, 0, -.7), Quaternion((0, 0, 1), .1 * math.sin(t * .6)), 1.12); look((0, 0, .4), 20, -90, 10)
    return f

def amines():                                     # two amino acids -> peptide bond + water
    def glyc(x): n, ca, c = V(x - 1.7, 0, -.35), V(x - .25, 0, .4), V(x + 1.2, 0, -.35); return dict(N=n, CA=ca, C=c, O=c + V(0, 0, -1.4), OH=c + V(1.25, 0, .65), H1=n + V(-.7, -.55, .45), H2=n + V(-.75, .5, -.4), HA=ca + V(0, -.92, .6), HB=ca + V(0, .92, .6), HO=c + V(2.05, 0, .15))
    a, b = glyc(-3.6), glyc(3.4); ow = V(.1, 0, 3.0); d = 1.15; A, bonds = [], []; name = {}
    for s, (g, sh) in enumerate(((a, 1), (b, -1))):
        for k, p in g.items():
            q = p + V(sh * .55, 0, 0); r_ = p + V(sh * d, 0, 0); far = r_
            if (s, k) == (0, 'OH'): far = ow
            if (s, k) == (0, 'HO'): far = ow + V(.8, 0, -.6)
            if (s, k) == (1, 'H1'): far = ow + V(-.8, 0, -.6)
            if (s, k) == (1, 'H2'): far = b['N'] + V(-d, 0, 0) + V(0, 0, -1.02)
            name[s, k] = len(A); A.append(({'N': 'N', 'CA': 'C', 'C': 'C', 'O': 'O', 'OH': 'O'}.get(k, 'H'), [p, q, far]))
    for s in (0, 1):
        for i, j, n in (('N', 'CA', 1), ('CA', 'C', 1), ('C', 'O', 2), ('N', 'H1', 1), ('N', 'H2', 1), ('CA', 'HA', 1), ('CA', 'HB', 1), ('C', 'OH', 1), ('OH', 'HO', 1)): bonds.append((name[s, i], name[s, j], n, 0, 1 if (s, i, j) in ((0, 'C', 'OH'), (1, 'N', 'H1')) else 2))
    bonds += [(name[0, 'C'], name[1, 'N'], 1, 2, 2), (name[0, 'OH'], name[1, 'H1'], 1, 2, 2)]; m = React(A, bonds); m2 = m
    gap = (b['N'] - V(d, 0, 0)) - (a['C'] + V(d, 0, 0)); fix = V(gap.x - 1.45, 0, 0) / 2      # the two parts meet at a bond's length
    for (s, k), i in name.items():
        if not ((s, k) in ((0, 'OH'), (0, 'HO'), (1, 'H1'))): m.P[i][2] = m.P[i][2] + fix * (1 if s == 0 else -1)
    def f(t): m.put(ez(t, 1.4, 3) + ez(t, 3.4, 5.8), (0, 0, -.7), Quaternion((0, 0, 1), .08 * math.sin(t * .6)), 1.02); look((0, 0, .3), 21, -90, 10)
    return f
