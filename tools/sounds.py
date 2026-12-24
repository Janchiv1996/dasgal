# Makes assets/sounds/ from two free sound packs and writes the sad tune of the "give up" window.
#   python3 tools/sounds.py <folder with the packs>      needs ffmpeg, numpy
# Packs, both CC0 (free for any use): Interface Sounds by Kenney (github.com/Calinou/kenney-interface-sounds),
# SFX Kit by Wyzowl (npm @fastmotion/sfx). Which sound is used where: content/sounds.js
import glob, os, subprocess, sys
import numpy as np
SR, OUT = 44100, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'sounds')
USE = '''click_002 click_003 click-button-firm click-toggle-on-medium click-toggle-off-medium data-tick click-toggle-medium click-toggle-on-firm click-latch-firm mechanical-switch-light
pop-small-in pop-small-out pop-small-bubble pop-medium-bubble pop-medium-in pop-medium-out whoosh-medium-soft whoosh-medium-medium whoosh-fast-soft swish-soft
notification-success-fanfare notification-success-soft notification-success-bubble notification-failure-knock notification-failure-minor notification-failure-wobble sting-playful-long sting-playful-short sting-warm-short'''.split()

def read(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
def write(name, d):                       # short ones as wav (mp3 adds silence in front, a click would come late), long ones as mp3
    d = d / abs(d).max() * 0.9; loud = np.where(abs(d) > 0.0015)[0]; d = d[max(0, loud[0] - 20):loud[-1] + 200]
    n = min(150, len(d)); d[-n:] *= np.linspace(1, 0, n); short = len(d) < SR * 0.16; f = os.path.join(OUT, name + ('.wav' if short else '.mp3'))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-fflags', '+bitexact'] + ([] if short else ['-b:a', '80k']) + [f], input=d.astype(np.float32).tobytes(), check=True)
    return os.path.basename(f), len(d) / SR

def sad():                                # four falling marimba notes over soft minor chords, then a tear drops
    d = np.zeros(int(SR * 4.2))
    def add(at, x): i = int(at * SR); x = x[:len(d) - i]; d[i:i + len(x)] += x
    def bar(f, long=1.1, v=0.5): t = np.arange(int(SR * long)) / SR; return v * (np.sin(6.2832 * f * t) * np.exp(-t * 4.2) + 0.16 * np.sin(6.2832 * 4 * f * t) * np.exp(-t * 16)) * np.minimum(1, t / 0.005)
    def pad(f, long, v=0.10): t = np.arange(int(SR * long)) / SR; env = np.minimum(1, t / 0.35) * np.minimum(1, (long - t) / 0.7); return v * env * sum(np.sin(6.2832 * f * k * t * w) for k, w in ((1, 1), (1, 1.004), (1, 0.996))) / 3 * (1 + 0.12 * np.sin(6.2832 * 4.6 * t))
    for at, f, long in ((0, 659.26, 1.1), (0.46, 587.33, 1.1), (0.92, 523.25, 1.2), (1.56, 440.0, 2.2)): add(at, bar(f, long)); add(at, bar(f / 2, long, 0.22))
    for at, notes, long in ((0, (164.81, 196.0, 246.94), 1.3), (1.0, (174.61, 220.0, 261.63), 1.0), (1.56, (110.0, 164.81, 220.0, 261.63), 2.5)):
        for f in notes: add(at, pad(f, long))
    t = np.arange(int(SR * 0.09)) / SR; add(2.75, 0.22 * np.sin(6.2832 * (900 * t + 4200 * t * t)) * np.exp(-t * 45) * np.minimum(1, t / 0.002))
    return d

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); all_ = {os.path.basename(f).rsplit('.', 1)[0]: f for f in glob.glob(sys.argv[1] + '/**/*.*', recursive=True) if f.endswith(('.wav', '.flac', '.mp3', '.ogg'))}
    for n in USE: print(*write(n.replace('_', '-'), read(all_[n])))
    print(*write('give-up', sad()))
