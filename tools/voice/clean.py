# From what he recorded to clean speech.  python3 clean.py <takes.json> <sound.json> <out>     the two files saved by db_list
#   out/raw/<line>_<try>.wav      as recorded, only the speech
#   out/clean/<line>_<try>.mp3    cleaned in Audacity (audacity.py): without hum, hiss and rumble, even and a little warmer, every line equally loud
#   out/report.json               for each: seconds, loudness, how noisy it was, what to record again
import base64, json, os, re, subprocess, sys, numpy as np
def docs(path):                      # one JSON object a line, or a list, with other text around it
    text, out = open(path, encoding='utf8').read(), []; dec = json.JSONDecoder(); i = 0
    while (i := text.find('{', i)) >= 0:
        try: o, n = dec.raw_decode(text, i)
        except ValueError: i += 1; continue
        i = n
        def walk(x):
            if isinstance(x, dict):
                if 'data' in x and isinstance(x['data'], dict) and ('id' in x or 'path' in x): out.append(x['data'])
                else: [walk(v) for v in x.values()]
            elif isinstance(x, list): [walk(v) for v in x]
        walk(o)
    return out
SR = 48000
def read(path, extra=()): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', path, *extra, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
def write(path, x): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', *(['-b:a', '128k'] if path.endswith('mp3') else []), path], input=x.astype(np.float32).tobytes(), check=True)
def rms(x, n=960): m = len(x) // n; return np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1) + 1e-12)
db = lambda v: 20 * np.log10(max(v, 1e-6))
def clean(x):                         # the same work without Audacity, used when Audacity does not start
    import noisereduce as nr, pyloudnorm as pl
    from scipy.signal import butter, sosfiltfilt
    x = sosfiltfilt(butter(4, 75, 'hp', fs=SR, output='sos'), x)                   # rumble, wind on the microphone
    e = rms(x); quiet = np.sort(e)[:max(3, len(e) // 8)].mean(); hush = np.repeat(e < quiet * 1.8, 960); noise = x[:len(hush)][hush]
    if len(noise) > SR * .15: x = nr.reduce_noise(y=x, sr=SR, y_noise=noise, stationary=True, prop_decrease=.82, n_fft=2048, time_mask_smooth_ms=80)      # hiss and hum, not all of it: a dead silence sounds false
    chain = 'equalizer=f=180:t=q:w=0.9:g=1.5,equalizer=f=350:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=0.9:g=2,deesser=i=0.25,acompressor=threshold=-24dB:ratio=2.6:attack=8:release=140:makeup=2'
    y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', chain, '-ar', str(SR), '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).copy()
    m = pl.Meter(SR, block_size=min(.4, len(y) / SR * .9)); y = pl.normalize.loudness(y, m.integrated_loudness(y), -17.0); top = np.abs(y).max()
    if top > .89: y = np.tanh(y / top * 1.6) / np.tanh(1.6) * .89 if top > 1.4 else y * .89 / top
    n = int(SR * .012); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); return y
if __name__ == '__main__':
    takes, sound, out, lines = docs(sys.argv[1]), docs(sys.argv[2]), sys.argv[3], []; [os.makedirs(f'{out}/{d}', exist_ok=True) for d in ('raw', 'clean', 'in')]; report = []
    for t in sorted(takes, key=lambda t: (t['id'], t['n'])):
        k = f"{t['id']}_{t['n']}"; parts = sorted((s for s in sound if s.get('of') == k), key=lambda s: s['part'])
        if len(parts) != t['parts']: report.append(dict(id=k, problem=f"{len(parts)} of {t['parts']} parts arrived")); continue
        src = f"{out}/in/{k}.bin"; open(src, 'wb').write(base64.b64decode(''.join(s['data'] for s in parts)))
        x = read(src); a, b = int(max(0, t['from'] - .05) * SR), int((t['to'] + .05) * SR); room = np.concatenate([x[int(.15 * SR):a], x[b:]]); x = x[a:b]; write(f'{out}/raw/{k}.wav', x)
        e = rms(x); floor = db(np.sort(rms(room))[len(room) // 1920] if len(room) > 9600 else np.sort(e)[len(e) // 20]); speech = db(np.percentile(e, 85)); lines.append((k, x, room))
        r = dict(id=k, say=t['text'], seconds=round(len(x) / SR, 2), speech_db=round(float(speech), 1), room_db=round(float(floor), 1), above_room=round(float(speech - floor), 1), clipped=int((np.abs(x) > .985).sum()))
        r['again'] = 'too loud, it crackles' if r['clipped'] > 40 else 'too noisy or too far from the microphone' if r['above_room'] < 18 else ''; report.append(r)
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    try: import audacity; done = audacity.run(lines); print('cleaned in Audacity')
    except Exception as e: print('Audacity did not work, cleaned without it:', e); done = {k: clean(x) for k, x, _ in lines}
    for k, y in done.items(): write(f'{out}/clean/{k}.mp3', y)
    json.dump(report, open(out + '/report.json', 'w'), ensure_ascii=False, indent=1); [print(r) for r in report]
