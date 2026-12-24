# The 3D clips of the lessons. Needs: pip install bpy (Blender as a module), ffmpeg.
#   python3 tools/clips.py states still 1,4,7      pictures at these seconds in ./out/states/
#   python3 tools/clips.py states film             all frames, then assets/clips/states.mp4 and .jpg
#   python3 tools/clips.py list                    every film and the file it is in
# The films: one function each in tools/film/*.py; what they are built of: tools/film/stage.py
# Captions are not in the film: they are in content/clips/, so words can change without filming again.
import sys, os, re, glob, subprocess
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here + '/film')
FILES = {n.rstrip('_'): f for f in sorted(glob.glob(here + '/film/*.py')) for m in re.findall(r'^SECONDS = dict\((.*?)\)', open(f).read(), re.S | re.M) for n in re.findall(r'(\w+)=', m)}
if sys.argv[1] == 'list': [print(f'{n:14}{os.path.basename(f)}') for n, f in FILES.items()]; sys.exit()
name, what = sys.argv[1], sys.argv[2]; py = name + '_' if name == 'yield' else name      # yield is a word of Python itself
film = __import__(os.path.basename(FILES[name])[:-3]); from stage import bpy, FPS; f = getattr(film, py)(); out = os.path.join('out', name); os.makedirs(out, exist_ok=True)
def sky():                                        # the background: light blue below, almost white above
    from PIL import Image
    lin = lambda h: [(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))]; srgb = lambda x: round(255 * (12.92 * x if x <= .0031308 else 1.055 * x ** (1 / 2.4) - .055))
    low, top = lin('BFE6FF'), lin('F4FBFF'); im = Image.new('RGB', (1, 450)); [im.putpixel((0, 449 - y), tuple(srgb(a + (b - a) * y / 449) for a, b in zip(low, top))) for y in range(450)]; im.resize((720, 450)).save(out + '/sky.png')
def shoot(t, path): f(t); bpy.context.scene.render.filepath = os.path.abspath(path); bpy.ops.render.render(write_still=True)
sky()
if what == 'still':
    from PIL import Image
    for t in sys.argv[3].split(','): shoot(float(t), f'{out}/s{t}.png'); Image.alpha_composite(Image.open(out + '/sky.png').convert('RGBA'), Image.open(f'{out}/s{t}.png').convert('RGBA')).convert('RGB').save(f'{out}/s{t}.png')
else:
    n = film.SECONDS[py] * FPS
    for i in range(n):
        if not os.path.exists(f'{out}/{i:04d}.png'): shoot(i / FPS, f'{out}/{i:04d}.png')
    there = here + '/../assets/clips'; mid = int(getattr(film, 'POSTER', {}).get(py, film.SECONDS[py] / 2) * FPS)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-i', f'{out}/sky.png', '-framerate', str(FPS), '-i', f'{out}/%04d.png', '-filter_complex', '[0][1]overlay=shortest=1:format=gbrp,format=yuv420p', '-c:v', 'libx264', '-crf', '25', '-preset', 'slow', '-movflags', '+faststart', f'{there}/{name}.mp4'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{out}/sky.png', '-i', f'{out}/{mid:04d}.png', '-filter_complex', 'overlay=format=gbrp', '-frames:v', '1', '-q:v', '4', f'{there}/{name}.jpg'], check=True)
