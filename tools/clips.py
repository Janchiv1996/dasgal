# The 3D clips of the lessons. Needs: pip install bpy (Blender as a module), ffmpeg.
#   python3 tools/clips.py states still 1,4,7      three pictures (seconds) in ./out/states/
#   python3 tools/clips.py states film             all frames, then assets/clips/states.mp4 and .jpg
# One clip = one function below: it builds the things and gives back f(t), which places them at second t.
# Captions are not in the film: they are in content/clips.js, so words can change without rendering again.
import bpy, sys, math, os, random, subprocess
from mathutils import Vector, Quaternion
W, H, FPS = 720, 450, 15
R, B, G, LB, GREY, DARK, WHITE, YEL = 'FF2D3F', '1E7BFF', '14B045', '8CC1FF', '98A2B3', '344054', 'F4F7FB', 'FFC21A'

bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
def lin(h): return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))] + [1]
_m = {}
def mat(h, alpha=1):
    if (h, alpha) in _m: return _m[h, alpha]
    m = bpy.data.materials.new(h); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(h); b.inputs['Roughness'].default_value = .38
    b.inputs['Emission Color'].default_value = lin(h); b.inputs['Emission Strength'].default_value = .12
    b.inputs['Alpha'].default_value = alpha; m.cycles.emission_sampling = 'NONE'; _m[h, alpha] = m; return m
_d = {}
def _mesh(key, make, h, alpha, smooth=True):
    if (key, h, alpha) not in _d:
        make(); o = bpy.context.object
        if smooth: bpy.ops.object.shade_smooth()
        o.data.materials.append(mat(h, alpha)); _d[key, h, alpha] = o.data; bpy.data.objects.remove(o)
    o = bpy.data.objects.new(key, _d[key, h, alpha]); sc.collection.objects.link(o); o.rotation_mode = 'QUATERNION'; return o
def ball(h, r=1, alpha=1):
    o = _mesh('ball', lambda: bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=1), h, alpha); o.scale = (r,) * 3; return o
def rod(h=DARK, alpha=1): return _mesh('rod', lambda: bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=1, depth=1), h, alpha)
def ring(h, thick=.03, alpha=1): return _mesh(f'ring{thick}', lambda: bpy.ops.mesh.primitive_torus_add(major_segments=96, minor_segments=12, major_radius=1, minor_radius=thick), h, alpha)
def box(h, size, alpha=1, bevel=.08):
    def make():
        bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = size; bpy.ops.object.transform_apply(scale=True)
        m = o.modifiers.new('b', 'BEVEL'); m.width = bevel; m.segments = 3; bpy.ops.object.modifier_apply(modifier='b')
    return _mesh(f'box{size}', make, h, alpha, False)
def span(o, a, b, r=.16):                         # a rod from a to b
    a, b = Vector(a), Vector(b); d = b - a; o.location = (a + b) / 2; o.scale = (r, r, max(d.length, 1e-4)); o.rotation_quaternion = d.to_track_quat('Z', 'Y') if d.length > 1e-4 else Quaternion()
def show(o, s): o.hide_render = s < .02; o.scale = (max(s, 1e-3),) * 3
def ez(t, a, b): x = min(1, max(0, (t - a) / (b - a))); return x * x * x * (x * (6 * x - 15) + 10)
def mixv(a, b, k): return Vector(a).lerp(Vector(b), k)

cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 50
def look(at, d, az=-90, el=14):
    az, el, at = math.radians(az), math.radians(el), Vector(at); cam.location = at + Vector((math.cos(az) * math.cos(el), math.sin(az) * math.cos(el), math.sin(el))) * d
    cam.rotation_euler = (at - cam.location).to_track_quat('-Z', 'Y').to_euler()
def light(loc, e, size):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = size; o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
light((-18, -10, 20), 4300, 12); light((16, -20, 8), 2600, 10); light((4, 22, 10), 2600, 10)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nd, lk = w.node_tree.nodes, w.node_tree.links
bg, tc, sp, ra, lp, mr = nd['Background'], nd.new('ShaderNodeTexCoord'), nd.new('ShaderNodeSeparateXYZ'), nd.new('ShaderNodeValToRGB'), nd.new('ShaderNodeLightPath'), nd.new('ShaderNodeMapRange')
ra.color_ramp.elements[0].color = lin('BFE6FF'); ra.color_ramp.elements[1].color = lin('F4FBFF'); mr.inputs['To Min'].default_value = .5
lk.new(tc.outputs['Window'], sp.inputs[0]); lk.new(sp.outputs[1], ra.inputs[0]); lk.new(ra.outputs[0], bg.inputs[0]); lk.new(lp.outputs['Is Camera Ray'], mr.inputs['Value']); lk.new(mr.outputs[0], bg.inputs[1])
e, c = sc.render, sc.cycles; e.engine = 'CYCLES'; c.samples = 12; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_quality = 'FAST'; c.denoising_prefilter = 'NONE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
c.max_bounces = 3; c.transparent_max_bounces = 6; c.device = 'CPU'; e.use_persistent_data = True; e.resolution_x, e.resolution_y = W, H; sc.view_settings.view_transform = 'Standard'; e.image_settings.file_format = 'PNG'; e.image_settings.compression = 15
rnd = random.Random(4)

# ---------------------------------------------------------------- the clips: SECONDS[name] and a function

SECONDS = dict(states=10, atom=9, ionic=10, water=9, collide=10, shapes=12, cell=10, hit=9, polymer=10, osmosis=10, mirror=10, benzene=9)

def states():                                     # solid, liquid, gas in a box
    floor = box('BFD9F5', (9, 7, .3)); floor.location = (0, 0, -.15)
    for x in (-4.5, 4.5):
        for y in (-3.5, 3.5): span(rod(GREY), (x, y, 0), (x, y, 8), .06)
    for z in (8,):
        for y in (-3.5, 3.5): span(rod(GREY), (-4.5, y, z), (4.5, y, z), .06)
        for x in (-4.5, 4.5): span(rod(GREY), (x, -3.5, z), (x, 3.5, z), .06)
    P = []
    for i in range(5):
        for j in range(4):
            for k in range(2):
                gas = [rnd.uniform(-3.7, 3.7), rnd.uniform(-2.7, 2.7), rnd.uniform(.8, 7.2)]; v = [rnd.choice((-1, 1)) * rnd.uniform(2.2, 4.2) for _ in range(3)]
                P.append((ball(B, .72), Vector(((i - 2) * 1.5, (j - 1.5) * 1.5, .75 + k * 1.48)), [rnd.uniform(0, 6.28) for _ in range(6)], gas, v))
    def fold(x, lo, hi): L = hi - lo; y = (x - lo) % (2 * L); return lo + (y if y < L else 2 * L - y)
    def f(t):
        a, b = ez(t, 2.6, 4.4), ez(t, 6, 7.4)
        for o, s, ph, g, v in P:
            shake = Vector((math.sin(t * 17 + ph[0]), math.sin(t * 19 + ph[1]), math.sin(t * 18 + ph[2]))) * .07
            q = Vector((s.x * 1.12 + math.sin(t * 1.3 + ph[0]) * .8, s.y * 1.05 + math.sin(t * 1.1 + ph[1]) * .6, s.z + .12 + math.sin(t * 1.5 + ph[2]) * .28)); q.x = max(-3.7, min(3.7, q.x)); q.y = max(-2.7, min(2.7, q.y)); q.z = max(.72, q.z)
            u = max(0, t - 6); z = Vector((fold(g[0] + v[0] * u, -3.7, 3.7), fold(g[1] + v[1] * u, -2.7, 2.7), fold(g[2] + v[2] * u, .75, 7.2)))
            o.location = (s + shake).lerp(q, a).lerp(z, b)
        look((0, 0, 3.7), 25, -90 + 10 * math.sin(t * .3), 13)
    return f

def atom():                                       # carbon: from the nucleus to the electrons
    N = []; g = math.pi * (3 - math.sqrt(5))
    for i in range(12): y = 1 - 2 * (i + .5) / 12; r = math.sqrt(1 - y * y); N.append((ball(R if i % 2 else GREY, .52), Vector((math.cos(g * i) * r, math.sin(g * i) * r, y)) * .86))
    S = []
    for n, (rad, cnt, tilt) in enumerate([(4.2, 2, 14), (7, 4, -10)]):
        r = ring(B, .008); S.append((r, rad, tilt, [ball(B, .34) for _ in range(cnt)], n))
    def f(t):
        for o, p in N: q = Quaternion((0, .3, 1), t * .5); o.location = q @ p
        z = ez(t, 2.4, 5)
        for r, rad, tilt, E, n in S:
            q = Quaternion((1, .3, 0), math.radians(tilt + 58)); on = ez(t, 2.6 + n, 3.8 + n); show(r, rad * on); r.rotation_quaternion = q
            for i, o in enumerate(E): a = i / len(E) * 6.283 + t * (1.9 - .7 * n); show(o, .34 * on); o.location = q @ Vector((math.cos(a) * rad, math.sin(a) * rad, 0))
        look((0, 0, 0), 6.5 + 22.5 * z, -90 + 8 * math.sin(t * .4), 12)
    return f

def shells(h, name_r, rings, x):                  # helper: flat atom with electron rings
    core = ball(h, name_r); rs = [(ring(h, .02), rad, [ball(G, .2) for _ in range(n)]) for rad, n in rings]
    def put(cx, spin, keep=None, grow=1):
        core.location = (cx, 0, 0)
        for k, (r, rad, E) in enumerate(rs):
            last = k == len(rs) - 1; s = rad * (grow if last else 1); r.location = (cx, 0, 0); r.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2); show(r, s if not (last and keep == 0) else 0)
            for i, o in enumerate(E): a = i / len(E) * 6.283 + spin * (1 if k % 2 else -1); o.location = (cx + math.cos(a) * s, -.05, math.sin(a) * s)
    return put, rs

def ionic():                                      # Na gives one electron to Cl, the ions attract
    na, nr = shells(R, .75, [(1.3, 2), (2.1, 8), (2.95, 1)], 0); cl, cr = shells(B, .75, [(1.3, 2), (2.1, 8), (2.95, 7)], 0)
    e = nr[2][2][0]
    def f(t):
        go, pull = ez(t, 2.4, 4.6), ez(t, 6, 7.8); x = 4.1 - 1.35 * pull
        na(-x, t * .35, 1 if go < .5 else 0); cl(x, t * .35)
        a = t * .35 * -1; start = Vector((-x + math.cos(a) * 2.95, -.05, math.sin(a) * 2.95))
        for i, o in enumerate(cr[2][2]): b = (i + 1 - (1 - go) * .0) / 8 * 6.283 - t * .35 + math.pi; o.location = (x + math.cos(b) * 2.95, -.05, math.sin(b) * 2.95)
        b = -t * .35 + math.pi; end = Vector((x + math.cos(b) * 2.95, -.05, math.sin(b) * 2.95)); p = start.lerp(end, go); p.z += math.sin(go * math.pi) * 2.2; e.location = p; show(e, .2 + .16 * math.sin(go * math.pi))
        look((0, 0, 0), 23, -90, 8)
    return f

def water():                                      # 2 H2 + O2 -> 2 H2O: the same atoms, new bonds
    O = [ball(B, .95) for _ in range(2)]; Hs = [ball(R, .6) for _ in range(4)]; bond = [rod(DARK) for _ in range(7)]
    ang = math.radians(52)
    def f(t):
        near, part, new, away = ez(t, .6, 2.8), ez(t, 2.8, 4), ez(t, 3.8, 5.6), ez(t, 6, 8)
        o = [Vector((s * (.75 + 1.9 * part + .8 * away), 0, 0)) for s in (-1, 1)]
        for i in (0, 1):
            s = -1 if i == 0 else 1; h2 = Vector((s * (6.4 - 2.2 * near), 0, 2.0 * s * (1 - near)))
            for j in (0, 1):
                z = 1 if j else -1; start = h2 + Vector((0, 0, z * .55)); goal = o[i] + Vector((s * math.cos(ang) * 1.45, 0, z * math.sin(ang) * 1.45)); Hs[i * 2 + j].location = start.lerp(goal, new)
            O[i].location = o[i]
        for i in (0, 1): span(bond[i], Hs[i * 2].location, Hs[i * 2 + 1].location, .17 * (1 - new) + 1e-3); bond[i].hide_render = new > .75
        for i, y in enumerate((-.22, .22)): span(bond[2 + i], o[0] + Vector((0, 0, y)), o[1] + Vector((0, 0, y)), .14); bond[2 + i].hide_render = part > .15
        k = 0
        for i in (0, 1):
            for j in (0, 1):
                if k < 3 or True: b = bond[4 + k] if k < 3 else extra; span(b, o[i], Hs[i * 2 + j].location, .17); b.hide_render = new < .8
                k += 1
        look((0, 0, 0), 19, -90 + 10 * math.sin(t * .35), 14)
    extra = rod(DARK)
    return f

def collide():                                    # a slow hit bounces, a fast hit with the right side reacts
    A = [ball(R, .8), ball(R, .8)]; Bs = [ball(B, .8), ball(B, .8)]; b1, b2, n1, n2 = rod(), rod(), rod(G), rod(G); spark = ring(YEL, .05)
    def pair(c, a, d=.72): v = Vector((math.cos(a), 0, math.sin(a))) * d; return c - v, c + v
    def f(t):
        if t < 5:
            d = 1.75 + abs(t - 2.3) * 1.5; x = min(d, 5.5); L = pair(Vector((-x, 0, 0)), .5 + max(0, t - 2.3) * .5); Q = pair(Vector((x, 0, 0)), 1.2 - max(0, t - 2.3) * .5); new = 0
        else:
            u = t - 5; x = max(5.5 - 3.6 * u, .8) if u < 1.32 else .8; new = ez(u, 1.3, 1.9); out = ez(u, 1.9, 4) * 2
            L = pair(Vector((-x, 0, 0)), math.pi / 2); Q = pair(Vector((x, 0, 0)), math.pi / 2)
            for s, k in ((-1, 0), (1, 1)): L[k].z += s * out; Q[k].z += s * out
        for o, p in zip(A, L): o.location = p
        for o, p in zip(Bs, Q): o.location = p
        span(b1, *L, .2); span(b2, *Q, .2); b1.hide_render = b2.hide_render = new > .4
        span(n1, L[0], Q[0], .2); span(n2, L[1], Q[1], .2); n1.hide_render = n2.hide_render = new < .4
        k = max(ez(t, 6.2, 6.5) - ez(t, 6.6, 7.2), 0); show(spark, 1 + 2.6 * ez(t, 6.2, 7.2)); spark.hide_render = k < .03; spark.rotation_quaternion = Quaternion((1, 0, 0), math.pi / 2)
        look((0, 0, 0), 20, -90, 10)
    return f

def shapes():                                     # CH4, NH3, H2O: a bond becomes a lone pair, the angle shrinks
    core = {k: ball(h, 1) for k, h in (('C', DARK), ('N', LB), ('O', B))}; Hs = [ball(R, .62) for _ in range(4)]; rods = [rod(GREY) for _ in range(4)]; lone = [ball(G, .8, .75) for _ in range(2)]
    base = [Vector((0, 0, 1)), Vector((.943, 0, -.333)), Vector((-.471, .816, -.333)), Vector((-.471, -.816, -.333))]
    def f(t):
        a, b = ez(t, 3.6, 4.8), ez(t, 7.6, 8.8); q = Quaternion((0, 0, 1), t * .55 + .6)
        for k, o in core.items(): show(o, {'C': 1 - a, 'N': a * (1 - b), 'O': b}[k] * 1.02)
        ax = [base[0], base[1]]
        for i in range(4):
            v = base[i].copy(); gone = (a if i == 0 else b if i == 1 else 0)
            if i: v = (v - ax[0] * .045 * a).normalized()
            if i > 1: v = (v - ax[1] * .05 * b).normalized()
            p = q @ (v * 2.35); Hs[i].location = p; show(Hs[i], .62 * (1 - gone)); span(rods[i], (0, 0, 0), p, .15); rods[i].hide_render = gone > .5
            if i < 2: lone[i].location = q @ (v * 1.25); lone[i].hide_render = gone < .05; lone[i].scale = (.62 * gone + .01, .62 * gone + .01, 1.0 * gone + .01); lone[i].rotation_quaternion = (q @ v).to_track_quat('Z', 'Y')
        look((0, 0, .25), 15, -90, 10)
    return f

def cell():                                       # Zn gives electrons through the wire to Cu
    zn, cu = box(GREY, (.7, 2, 5)), box('C96A3B', (.7, 2, 5)); zn.location, cu.location = (-4, 0, 0), (4, 0, 0)
    for x, h in ((-4, 'CFE8FF'), (4, '4BA3FF')): b = box(h, (4.6, 4, 3.6), .35); b.location = (x, 0, -1.5)
    path = [Vector((-4, 0, 2.5)), Vector((-4, 0, 4.4)), Vector((4, 0, 4.4)), Vector((4, 0, 2.5))]
    for a, b in zip(path, path[1:]): span(rod(DARK), a, b, .11)
    for p in path[1:3]: ball(DARK, .11).location = p
    L = [(b - a).length for a, b in zip(path, path[1:])]; tot = sum(L)
    def on(s):
        s *= tot
        for a, b, l in zip(path, path[1:], L):
            if s <= l: return a.lerp(b, s / l)
            s -= l
        return path[-1]
    bridge = [rod('DDE6F0'), rod('DDE6F0'), rod('DDE6F0')]; q = [(-2.6, .9, -1), (-2.6, .9, 1.4), (2.6, .9, 1.4), (2.6, .9, -1)]
    for o, a, b in zip(bridge, q, q[1:]): span(o, a, b, .3)
    for p in q[1:3]: ball('DDE6F0', .3).location = p
    E = [ball(G, .27) for _ in range(9)]; Z = [ball(GREY, .33) for _ in range(5)]; C = [ball('C96A3B', .33) for _ in range(5)]
    def f(t):
        for i, o in enumerate(E): s = (t * .16 + i / 9) % 1; o.location = on(s) + Vector((0, -.14, 0)); show(o, .27 if t > 1.2 + i * .12 else 0)
        for i, o in enumerate(Z): k = ez(t, 2 + i * 1.3, 4 + i * 1.3); o.location = (-3.6 + 1.5 * k * (1 if i % 2 else .7), -1.1, .2 - i * .62 + .3 * math.sin(t + i)); show(o, .33 * min(1, k * 4))
        for i, o in enumerate(C): k = ez(t, 2 + i * 1.3, 4 + i * 1.3); o.location = (2.1 + 1.45 * k, -1.1, .2 - i * .62); show(o, .33)
        look((0, 0, .5), 22.5, -90 + 7 * math.sin(t * .4), 13)
    return f

def hit():                                        # the same blow on salt and on metal
    S, M = [], []; hammer = box(DARK, (1.2, 2.2, 2.2)); hammer2 = box(DARK, (1.2, 2.2, 2.2))
    for k in range(4):
        for i in range(4):
            S.append((ball(R if (i + k) % 2 else B, .5 if (i + k) % 2 else .72), i, k)); M.append((ball(GREY, .62), i, k))
    E = [(ball(G, .17), rnd.uniform(-2.4, 2.4), rnd.uniform(-2.4, 2.4), rnd.uniform(0, 6)) for _ in range(12)]
    def f(t):
        s = ez(t, 2.6, 3.1); apart = ez(t, 3.3, 5)
        for o, i, k in S: up = k >= 2; o.location = (-5.2 + (i - 1.5) * 1.35 + (1.35 * s if up else 0), 0, (k - 1.5) * 1.35 + (1.5 * apart if up else -.4 * apart))
        for o, i, k in M: up = k >= 2; o.location = (5.2 + (i - 1.5) * 1.35 + (1.35 * s if up else 0), 0, (k - 1.5) * 1.35)
        for o, x, z, p in E: o.location = (5.2 + x + .5 * math.sin(t * 2.3 + p), -.75, z + .5 * math.cos(t * 2 + p))
        push = 2.4 * ez(t, 1.6, 2.6) + 1.35 * s - 3.6 * ez(t, 3.4, 4.4)
        hammer.location = (-10.2 + push, 0, 1.4); hammer2.location = (.2 + push, 0, 1.4)
        look((0, 0, .3), 28, -90, 6)
    return f

def polymer():                                    # ethene opens its second bond and joins the chain
    n = 4; U = []
    for i in range(n): U.append(([ball(DARK, .62) for _ in range(2)], [ball(R, .4) for _ in range(4)], [rod(DARK) for _ in range(2)], [rod(GREY) for _ in range(4)], rod(G)))
    def f(t):
        prev = None
        for i, (Cs, Hs, dbl, hr, link) in enumerate(U):
            k = ez(t, 1.2 + i * 1.7, 2.7 + i * 1.7); x = (i - (n - 1) / 2) * 3.1
            c0 = Vector((x - .77, 0, -.42 * k)); c1 = Vector((x + .77, 0, .42 * k)); off = Vector(((i % 2 - .5) * 1.5, 0, (1.7 if i % 2 else -1.7) * (1 - k))) * (1 - k) + Vector((0, 0, (1.4 if i % 2 else -1.4) * (1 - k)))
            c0 += off; c1 += off; Cs[0].location, Cs[1].location = c0, c1
            span(dbl[0], c0 + Vector((0, 0, .15 * (1 - k))), c1 + Vector((0, 0, .15 * (1 - k))), .13); span(dbl[1], c0 - Vector((0, 0, .15)), c1 - Vector((0, 0, .15)), .13 * (1 - k) + 1e-3); dbl[1].hide_render = k > .7
            for j, (o, r) in enumerate(zip(Hs, hr)):
                c = c0 if j < 2 else c1; side = -1 if j < 2 else 1; y = 1 if j % 2 else -1
                flat = Vector((side * .55, 0, y * .95)); three = Vector((0, y * .88, side * .62)); o.location = c + flat.lerp(three, k); span(r, c, o.location, .1)
            if prev is not None: span(link, prev, c0, .13); link.hide_render = k < .93
            else: link.hide_render = True
            prev = c1
        look((0, 0, 0), 21, -90 + 16 * math.sin(t * .35), 15)
    return f

def osmosis():                                    # water passes the membrane, sugar does not
    M = []
    for j in range(-3, 4):
        for k in range(-3, 4):
            if (j + k) % 2 == 0: M.append(ball(G, .62)); M[-1].location = (0, j * .95, k * .95)
    big = [(ball(R, .62), Vector((2.1 + (i % 3) * 1.6 + rnd.uniform(-.2, .2), rnd.uniform(-1.4, 1.4), (i // 3 - 1) * 2 + rnd.uniform(-.3, .3))), rnd.uniform(0, 6)) for i in range(9)]
    W_ = []
    for i in range(34):
        y, z = rnd.choice([(-.95, 0), (.95, 0), (0, .95), (0, -.95), (0, 1.9 + .95), (.95, 1.9), (-.95, -1.9)]); cross = i < 13
        W_.append((ball(B, .3), Vector((rnd.uniform(-5.4, -1.4) if i < 24 else rnd.uniform(1.4, 5.4), rnd.uniform(-1.8, 1.8), rnd.uniform(-2.6, 2.6))), Vector((rnd.uniform(1.4, 5), rnd.uniform(-1.8, 1.8), rnd.uniform(-2.6, 2.6))), y, z, 1 + i * .55, cross, rnd.uniform(0, 6)))
    def f(t):
        for o, p, a in big: o.location = p + Vector((math.sin(t * .9 + a) * .3, 0, math.cos(t * .8 + a) * .3))
        for o, p, q, y, z, s, cross, a in W_:
            sh = Vector((math.sin(t * 2.1 + a), math.cos(t * 1.7 + a), math.sin(t * 1.9 + a))) * .22
            if cross: k, m = ez(t, s, s + .9), ez(t, s + .9, s + 1.9); g = Vector((0, y, z)); o.location = p.lerp(g, k).lerp(q, m) + sh * (1 - math.sin(min(1, k + m) * math.pi) * .6)
            else: o.location = p + sh
        look((0, 0, 0), 18.5, -90 + 9 * math.sin(t * .4), 10)
    return f

def mirror():                                     # two mirror-image molecules cannot be laid on each other
    dirs = [Vector((0, 0, 1)), Vector((.943, 0, -.333)), Vector((-.471, .816, -.333)), Vector((-.471, -.816, -.333))]; cols = [YEL, R, B, G]
    def mol(flip):
        c = ball(DARK, .8); at = [ball(h, .62) for h in cols]; rs = [rod(GREY) for _ in cols]
        def put(p, q):
            c.location = p
            for o, r, d in zip(at, rs, dirs): d = Vector((-d.x if flip else d.x, d.y, d.z)); x = p + q @ (d * 1.9); o.location = x; span(r, p, x, .14)
        return put
    a, b = mol(False), mol(True); glass = box(LB, (.1, 5, 5.6), .3)
    def f(t):
        go = ez(t, 3.2, 4.6); show(glass, 1 - ez(t, 2.8, 3.4)); q = Quaternion((0, 0, 1), .5 + .15 * math.sin(t)); q2 = Quaternion((0, 0, 1), -.5 - .15 * math.sin(t))
        turn = Quaternion((0, 0, 1), ez(t, 4.8, 8.6) * 6.283); a(Vector((-2.9, 0, -.2)), q); b(Vector((2.9, 0, -.2)), q2.slerp(q, go) if t < 4.8 else turn @ q)
        look((0, 0, 0), 17, -90, 12)
    return f

def benzene():                                    # six carbons, electrons spread over the whole ring
    P = [Vector((math.cos(i * math.pi / 3), math.sin(i * math.pi / 3), 0)) * 2.2 for i in range(6)]; Cs = [ball(DARK, .58) for _ in P]; Hs = [ball(R, .36) for _ in P]; s1 = [rod(DARK) for _ in P]; hr = [rod(GREY) for _ in P]; dbl = [rod(G) for _ in range(3)]
    cloud = [ring(B, .2, .35), ring(B, .2, .35)]; E = [ball(YEL, .2) for _ in range(6)]
    def f(t):
        q = Quaternion((1, 0, 0), math.radians(-52 + 6 * math.sin(t * .5))) @ Quaternion((0, 0, 1), t * .3); k = ez(t, 3, 4.6)
        for i, p in enumerate(P):
            n = P[(i + 1) % 6]; Cs[i].location = q @ p; Hs[i].location = q @ (p * 1.62); span(s1[i], q @ p, q @ n, .13); span(hr[i], q @ p, q @ (p * 1.62), .1)
            if i % 2 == 0: z = Vector((0, 0, .34)); span(dbl[i // 2], q @ (p + z), q @ (n + z), .11 * (1 - k) + 1e-3); dbl[i // 2].hide_render = k > .8
        for o, z in zip(cloud, (.8, -.8)): show(o, 1.95 * k); o.location = q @ Vector((0, 0, z)); o.rotation_quaternion = q
        for i, o in enumerate(E): a = i * 1.047 + t * 1.6; o.location = q @ Vector((math.cos(a) * 1.95, math.sin(a) * 1.95, .8 if i % 2 else -.8)); show(o, .24 * k)
        look((0, 0, 0), 15, -90, 8)
    return f

name, what = sys.argv[1], sys.argv[2]; f = globals()[name](); out = os.path.join('out', name); os.makedirs(out, exist_ok=True)
def frame(t, path): f(t); e.filepath = os.path.abspath(path); bpy.ops.render.render(write_still=True)
if what == 'still':
    for t in sys.argv[3].split(','): frame(float(t), f'{out}/s{t}.png')
else:
    n = SECONDS[name] * FPS
    for i in range(n):
        if not os.path.exists(f'{out}/{i:04d}.png'): frame(i / FPS, f'{out}/{i:04d}.png')
    there = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'clips')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{out}/%04d.png', '-vf', 'format=yuv420p', '-c:v', 'libx264', '-crf', '25', '-preset', 'slow', '-movflags', '+faststart', f'{there}/{name}.mp4'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{out}/{n // 2:04d}.png', '-q:v', '4', f'{there}/{name}.jpg'], check=True)
