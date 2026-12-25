# Audacity cleans the lines, without a person at the screen.  run([(name, speech, room), ...]) -> {name: cleaned speech}     float32, 48 kHz
# Needs: apt-get install -y -t noble-backports audacity openbox xdotool xvfb.  All lines go through one project, so the noise sample is taken once.
#   1 Noise Reduction (12 dB, sensitivity 6, smoothing 3)  2 High-pass 80 Hz  3 Filter Curve: a little warmer and clearer  4 Compressor  5 Loudness Normalization of every line  6 Limiter
import glob, os, re, shutil, subprocess, time, numpy as np
SR, LUFS, CFG = 48000, -17, os.path.expanduser('~/.config/audacity/audacity.cfg'); ENV = {**os.environ, 'DISPLAY': ':78'}
x = lambda *a: subprocess.run(['xdotool', *map(str, a)], capture_output=True, text=True, env=ENV).stdout
def start():
    subprocess.run(['pkill', '-x', 'audacity']); time.sleep(1); shutil.rmtree('/tmp/audacity-root', ignore_errors=True); [os.remove(p) for p in glob.glob('/tmp/audacity_script_pipe*')]
    os.makedirs(os.path.dirname(CFG), exist_ok=True); have = open(CFG).read() if os.path.exists(CFG) else ''
    for c in (['Xvfb', ':78', '-screen', '0', '1280x800x24'], ['openbox']): subprocess.Popen(c, env=ENV, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)
    if 'mod-script-pipe=' not in have or 'mod-script-pipe=4' in have:       # the first time: Audacity finds its modules, then the scripting one is switched on
        subprocess.Popen(['audacity'], env=ENV, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(14); subprocess.run(['pkill', '-x', 'audacity']); time.sleep(2); have = open(CFG).read().replace('mod-script-pipe=4', 'mod-script-pipe=1')
    have = re.sub(r'\n\[(ActiveProjects|Effects/NoiseReduction)\][^\[]*', '\n', have); open(CFG, 'w').write(have.rstrip() + '\n[Effects/NoiseReduction]\nSensitivity=6\nGain=12\nAttackTime=0.02\nReleaseTime=0.1\nFreqSmoothing=3\nOldSensitivity=0\nReductionChoice=0\nWindowTypes=2\n')
    shutil.rmtree('/tmp/audacity-root', ignore_errors=True); [os.remove(p) for p in glob.glob('/tmp/audacity_script_pipe*')]      # nothing to recover, or it asks
    subprocess.Popen(['audacity'], env=ENV, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    for _ in range(60):
        if glob.glob('/tmp/audacity_script_pipe.from*') and x('search', '--onlyvisible', '--name', '^Audacity$').split(): break
        time.sleep(.5)
    else: raise RuntimeError('Audacity did not start')
    time.sleep(3)
    for w in x('search', '--onlyvisible', '--name', 'Welcome').split():       # its own OK button: closing the window from outside breaks Audacity
        x('windowactivate', '--sync', w); g = dict(re.findall(r'(\w+)=(\d+)', x('getwindowgeometry', '--shell', w))); X, Y, W, H = (int(g[k]) for k in ('X', 'Y', 'WIDTH', 'HEIGHT'))
        x('mousemove', X + 17, Y + H - 22, 'click', 1); time.sleep(.3); x('mousemove', X + W - 48, Y + H - 22, 'click', 1); time.sleep(1)
class Pipe:
    def __init__(me): me.to = open(glob.glob('/tmp/audacity_script_pipe.to*')[0], 'w'); me.back = open(glob.glob('/tmp/audacity_script_pipe.from*')[0])
    def __call__(me, line):
        me.to.write(line + '\n'); me.to.flush(); out = ''
        while (s := me.back.readline()) != '\n' or not out: out += s
        if 'finished: OK' not in out: raise RuntimeError(f'Audacity: {line[:90]} -> {out.strip()[-160:]}')
        return out
def sample():                                  # the button «Get Noise Profile», which a script cannot press
    time.sleep(1); w = [i for i in x('search', '--onlyvisible', '--name', '.+').split() if x('getwindowname', i).strip().strip('*') in ('all', 'Audacity')][0]; x('windowactivate', '--sync', w); time.sleep(.3); x('key', 'alt+c'); time.sleep(.8)
    x('key', *['Down'] * 6); time.sleep(.3); x('key', 'Right'); time.sleep(.4); x('key', 'Down', 'Down', 'Down'); time.sleep(.3); x('key', 'Return')
    for _ in range(20):
        time.sleep(.3); d = x('search', '--onlyvisible', '--name', '^Noise Reduction$').split()
        if d: break
    else: subprocess.run(['import', '-window', 'root', '/tmp/audacity-stuck.png'], env=ENV); raise RuntimeError('Noise Reduction did not open: /tmp/audacity-stuck.png')
    time.sleep(.5); x('windowactivate', '--sync', d[0]); time.sleep(.3); x('key', 'space'); time.sleep(1.5)            # the button is the one in focus
    if x('search', '--onlyvisible', '--name', '^Noise Reduction$').split(): raise RuntimeError('the noise sample was not taken')
def run(lines, wav=lambda p, y: None):
    from clean import read, write
    room = np.concatenate([r for _, _, r in lines])[:SR * 8]; gap = np.zeros(SR // 2, np.float32); parts, at, where = [room, gap], len(room) + len(gap), {}
    for name, s, _ in lines: where[name] = (at, at + len(s)); parts += [s, gap]; at += len(s) + len(gap)
    os.makedirs('/tmp/audacity-work', exist_ok=True); write('/tmp/audacity-work/all.wav', np.concatenate(parts)); start(); do = Pipe()
    try:
        do('Import2: Filename="/tmp/audacity-work/all.wav"'); do(f'SelectTime: Start=0.02 End={len(room) / SR - .02:.3f} RelativeTo=ProjectStart'); sample()
        do('SelectAll:'); do('NoiseReduction:'); do('SelectAll:'); do('High-passFilter: FREQUENCY=80 ROLLOFF=dB24')
        do('SelectAll:'); do('FilterCurve: f0=60 v0=0 f1=110 v1=1 f2=190 v2=1.5 f3=280 v3=0 f4=380 v4=-1.5 f5=560 v5=0 f6=1800 v6=0.5 f7=3300 v7=2 f8=5200 v8=0.5 f9=8000 v9=0 FilterLength=8191')
        pick = lambda a, b: do(f'SelectTime: Start={a / SR:.5f} End={b / SR:.5f} RelativeTo=ProjectStart'); level = f'LoudnessNormalization: LUFSLevel={LUFS} NormalizeTo=0 DualMono=1 StereoIndependent=0'
        for a, b in where.values(): pick(a, b); do(level)
        do('SelectAll:'); do('Compressor: thresholdDb=-22 makeupGainDb=0 kneeWidthDb=8 compressionRatio=2.5 lookaheadMs=2 attackMs=8 releaseMs=140')
        for a, b in where.values(): pick(a, b); do(level)
        do('SelectAll:'); do('Limiter: thresholdDb=-1.5 makeupTargetDb=-1.5 kneeWidthDb=2 lookaheadMs=2 releaseMs=30'); do('SelectAll:'); do('Export2: Filename="/tmp/audacity-work/done.wav" NumChannels=1')
    finally: subprocess.run(['pkill', '-x', 'audacity'])
    y = read('/tmp/audacity-work/done.wav'); out = {}
    for name, (a, b) in where.items(): z = y[a:b].copy(); n = int(SR * .012); z[:n] *= np.linspace(0, 1, n); z[-n:] *= np.linspace(1, 0, n); out[name] = z
    return out
