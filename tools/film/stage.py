# What every film in this folder is made of: colours, shapes, light, camera, molecules. `from stage import *` gives all of it.
# A film = one function: it builds the things and gives back f(t), which places them at second t. SECONDS says how long it is.
# Red: H, positive ions. Blue: O, negative ions. Dark: C. Light blue: N. Green: electrons, new bonds. Camera: x right, z up.
import bpy, math, random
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
e, c = sc.render, sc.cycles; e.engine = 'CYCLES'; c.samples = 4; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_quality = 'FAST'; c.denoising_prefilter = 'NONE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
c.max_bounces = 2; c.transparent_max_bounces = 6; c.device = 'CPU'; e.use_persistent_data = True; e.resolution_x, e.resolution_y = W, H; sc.view_settings.view_transform = 'Standard'; e.image_settings.file_format = 'PNG'; e.image_settings.compression = 15
e.threads_mode = 'FIXED'; e.threads = 1      # two films at a time, one core each, is the fastest
rnd = random.Random(4)

# ---------------------------------------------------------------- molecules, boxes, colour changes
SYM = dict(H=(R, .4), C=(DARK, .62), O=(B, .6), N=(LB, .6), Cl=('14A34A', .72), Br=('B4532A', .74), S=(YEL, .72))
def V(*a): return Vector(a)
def cone(h, r1, r2, depth): return _mesh(f'cone{r1}{r2}{depth}', lambda: bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=r1, radius2=r2, depth=depth), h, 1, False)
def paint(o, h):                                  # a colour of its own that may change: put(a, b, k)
    o.data = o.data.copy(); m = mat(h).copy(); o.data.materials[0] = m; b = m.node_tree.nodes['Principled BSDF']
    def put(a, c, k): x = [p * (1 - k) + q * k for p, q in zip(lin(a), lin(c))]; b.inputs['Base Color'].default_value = x; b.inputs['Emission Color'].default_value = x
    return put
def frame(cx, w, d, h, z0=0, r=.06, col=GREY):    # an open box made of twelve rods
    X, Y, Z = (cx - w / 2, cx + w / 2), (-d / 2, d / 2), (z0, z0 + h)
    for y in Y:
        for z in Z: span(rod(col), (X[0], y, z), (X[1], y, z), r)
        for x in X: span(rod(col), (x, y, Z[0]), (x, y, Z[1]), r)
    for x in X:
        for z in Z: span(rod(col), (x, Y[0], z), (x, Y[1], z), r)
    for x in X:
        for y in Y:
            for z in Z: ball(col, r).location = (x, y, z)
def tank(cx, w, h, z0=0, col=LB, r=.1):           # a vessel seen from the front, water behind the particles. level(z) moves the surface
    water = box(col, (w - .1, .1, 1), 1, .001); L, Q = cx - w / 2, cx + w / 2
    for a, b in (((L, 0, z0 + h), (L, 0, z0)), ((L, 0, z0), (Q, 0, z0)), ((Q, 0, z0), (Q, 0, z0 + h))): span(rod(DARK), a, b, r)
    for x in (L, Q):
        for z in (z0, z0 + h): ball(DARK, r).location = (x, 0, z)
    def level(z): water.scale = (1, 1, max(z - z0, .01)); water.location = (cx, 1.3, (z + z0) / 2)
    level(z0 + h * .8); return level
def fold(x, lo, hi): L = hi - lo; y = (x - lo) % (2 * L); return lo + (y if y < L else 2 * L - y)
def wob(t, a, s=1): return V(math.sin(t * 1.9 * s + a), math.sin(t * 1.6 * s + 2 * a), math.cos(t * 1.7 * s + 3 * a))
class React:
    """Atoms that move from picture to picture. atoms: [(symbol, [place in picture 0, 1, ...])], bonds: [(i, j, order, first picture, last picture)]"""
    def __init__(me, atoms, bonds, thick=.13):
        me.P = [[V(*p) for p in ps] for _, ps in atoms]; me.o = [ball(*SYM[s]) if isinstance(s, str) else ball(*s) for s, _ in atoms]
        old = {(b[0], b[1]): b for b in bonds if b[3] == 0}; new = lambda b: b[3] > 0 and b[2] > old.get((b[0], b[1]), (0, 0, 0))[2]; two = lambda b: any((c[0], c[1]) == (b[0], b[1]) and c is not b for c in bonds)
        me.near = [.5 if two(b) else .25 for b in bonds]; me.r = [SYM[s][1] if isinstance(s, str) else s[1] for s, _ in atoms]; me.b = [(b, [rod(G if new(b) else DARK if b[2] > 1 or SYM['C'] == SYM.get(atoms[b[0]][0]) == SYM.get(atoms[b[1]][0]) else GREY) for _ in range(b[2])]) for b in bonds]; me.th = thick
    def put(me, s, at=(0, 0, 0), q=Quaternion(), size=1, new=True):
        i = min(int(s), max(map(len, me.P)) - 1); k = s - i; at = V(*at); W_ = []
        for o, P, r in zip(me.o, me.P, me.r): a, b = P[min(i, len(P) - 1)], P[min(i + 1, len(P) - 1)]; p = at + q @ (a.lerp(b, k) * size); o.location = p; show(o, r * size); W_.append(p)
        for ((a, b, n, lo, hi), rods), near in zip(me.b, me.near):
            on = lo - near <= s < hi + near; d = (W_[b] - W_[a]); side = d.cross(V(0, 1, 0)); side = side.normalized() if side.length > 1e-3 else V(1, 0, 0)
            for j, o in enumerate(rods): e = side * ((j - (n - 1) / 2) * .3 * size); o.hide_render = not on; span(o, W_[a] + e, W_[b] + e, me.th * size)
        return W_
def water3(p=(0, 0, 0), up=False, s=1.0):         # places of O, H, H
    p = V(*p); z = 1 if up else -1; return [p, p + V(.78, 0, .6 * z) * s, p + V(-.78, 0, .6 * z) * s]
def zig(n, step=1.32, h=.42):                     # carbon chain: places of C, and of the H atoms of each C
    C = [V((i - (n - 1) / 2) * step, 0, h * (1 if i % 2 else -1)) for i in range(n)]; H = []
    for i, c in enumerate(C):
        z = 1 if i % 2 else -1; H.append([c + V(0, y, .62 * z) for y in (-.88, .88)])
        if i == 0: H[-1].append(c + V(-1.02, 0, .35 * -z))
        if i == n - 1: H[-1].append(c + V(1.02, 0, .35 * -z))
    return C, H
