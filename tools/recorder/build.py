# python3 tools/recorder/build.py <folder>     the recorder and every file of the site it uses, ready to publish as one page
import os, re, shutil, sys
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); out = sys.argv[1]; shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
seen = set()
def take(path):                                   # path from the root of the site
    if path in seen: return
    seen.add(path); text = open(os.path.join(ROOT, path), encoding='utf8').read()
    own = path.startswith('tools/recorder/'); to = os.path.basename(path) if own else path
    for m in re.findall(r"""(?:from|import\()\s*'(\.[^']+)'""", text): take(os.path.normpath(os.path.join(os.path.dirname(path), m)))
    if own: text = text.replace("'../../", "'./")
    os.makedirs(os.path.dirname(os.path.join(out, to)) or out, exist_ok=True); open(os.path.join(out, to), 'w', encoding='utf8').write(text)
take('tools/recorder/app.js')
for f in ['tools/recorder/index.html', 'css/base.css', 'css/voice.css']: os.makedirs(os.path.join(out, 'css'), exist_ok=True); shutil.copy(os.path.join(ROOT, f), os.path.join(out, 'index.html' if f.endswith('html') else f))
shutil.copytree(os.path.join(ROOT, 'assets/show'), os.path.join(out, 'assets/show'))
print(sum(len(f) for _, _, f in os.walk(out)), 'files')
