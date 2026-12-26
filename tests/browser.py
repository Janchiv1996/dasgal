# python3 tests/browser.py [picture folder or -] [topic,topic or none]     only these lessons and problem kinds; without it all of them
# Opens every screen on a computer and a phone size, plays a lesson and practice, breaks one file on purpose.
import http.server, json, re, os, sys, threading, functools
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] != '-' else None
ONLY = [t for t in sys.argv[2].split(',') if t != 'none'] if len(sys.argv) > 2 else None
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
Quiet.extensions_map = {**Quiet.extensions_map, '.js': 'text/javascript'}
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/index.html'
bad = []
def check(ok, what):
    if not ok: bad.append(what)

CONFIG = open(ROOT + '/js/core/config.js', encoding='utf8').read(); check('GUEST = { all: false' in CONFIG, 'config.js: the site is open without signing in')
def new(b, w, hgt, **k):
    c = b.new_context(viewport={'width': w, 'height': hgt}, has_touch=w < 700, **k); p = c.new_page(); p.set_default_timeout(6000)
    p.on('console', lambda m: bad.append(f'{p.url}: {m.text}') if m.type == 'error' and not getattr(p, 'ok_to_fail', 0) and 'fonts.g' not in m.location.get('url', '') else None)
    p.route('**/js/core/config.js', lambda r: r.fulfill(content_type='text/javascript', body=CONFIG.replace('all: false', 'all: true')))      # these tests run without an account, so everything is opened. The gate has its own test below
    p.on('pageerror', lambda e: bad.append(f'{p.url}: {e}')); return p
def open_(p, hash_, wait='main > *'):
    p.goto('about:blank'); p.goto(URL + '#' + hash_); p.wait_for_selector(wait); p.wait_for_timeout(250)
# words on words, a name on a circle, a circle on a circle
COVER = r'''()=>{const out=[];const T=[...document.querySelectorAll('main *')].filter(e=>e.childNodes.length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&!e.closest('svg,[inert],.dock,.confetti,.figcaption')&&getComputedStyle(e).visibility!=='hidden');
const box=e=>{const r=document.createRange();r.selectNodeContents(e);return [...r.getClientRects()].filter(q=>q.width>2)};const B=T.map(e=>[e,box(e)]);
for(let i=0;i<B.length;i++)for(let j=0;j<i;j++){const[a,ra]=B[i],[b,rb]=B[j];if(a.contains(b)||b.contains(a))continue;for(const p of ra)for(const q of rb){const w=Math.min(p.right,q.right)-Math.max(p.left,q.left),h=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(w>3&&h>6){out.push(a.textContent.trim().slice(0,25)+' × '+b.textContent.trim().slice(0,25));break}}}
const D=[...document.querySelectorAll('.road .open .stop')].map(e=>[e,...['.disc','.name'].map(s=>e.querySelector(s).getBoundingClientRect())]);const hit=(p,q)=>Math.min(p.right,q.right)-Math.max(p.left,q.left)>2&&Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top)>2;
D.forEach(([e,d,n],i)=>{if(hit(d,n))out.push('name on own circle: '+e.textContent.slice(0,20));D.slice(0,i).forEach(([f,d2,n2])=>{if(hit(d,d2)||hit(d,n2)||hit(n,d2)||hit(n,n2))out.push('stops: '+e.textContent.slice(0,20)+' × '+f.textContent.slice(0,20))})});return [...new Set(out)].slice(0,8)}'''
def shot(p, name, full=True):
    if OUT: p.wait_for_timeout(500); p.screenshot(path=f'{OUT}/{name}.png', full_page=full)
def fits(p, where):
    w = p.evaluate('[document.documentElement.scrollWidth, innerWidth]'); out = w[0] > w[1] and p.evaluate("[...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 5).map(e => e.tagName + '.' + (e.className.baseVal ?? e.className))"); check(not out, f'{where}: page is wider than the screen {w}: {out}')
    small = p.evaluate('''[...document.querySelectorAll('main button, main a, nav a')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.height < 40 || r.width < (e.closest('.movie-bar') ? 5 : e.closest('.film-bar') ? 24 : 40)); }).map(e => e.textContent.trim().slice(0, 20))''')
    check(not small, f'{where}: too small to tap: {small}')
    cut = p.evaluate('''[...document.querySelectorAll('main *')].filter(e => e.children.length === 0 && e.textContent.trim() && !e.closest('svg, pre, .track') && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline').map(e => e.textContent.trim().slice(0, 30))''')
    check(not cut, f'{where}: text does not fit: {cut}')
    over = p.evaluate(COVER); check(not over, f'{where}: things cover each other: {over}')
    raw = p.evaluate(r'''document.querySelector('main').innerText.match(/_\(|\)_|\*\*|\[[rb]:|undefined|NaN(?![O₃])|\{[^{}]*\|/)?.[0]'''); check(not raw, f'{where}: markup or broken text on the page: {raw}')

def answer(p, right, mistake=None):       # the page never says which is right, so ask the app's own code
    i, text = p.evaluate('''async ([right, mistake]) => { const code = document.querySelector('.foot code').textContent.split('-');
      const { build } = await import('/js/brain/problem.js'), { loadTopic } = await import('/content/topics.js');
      const q = build(await loadTopic(code[0]), code[1], +code[2]), i = q.options.findIndex(o => o.right === right && (!mistake || o.mistake === mistake)); return [i, q.entry && q.options[i].text]; }''', [right, mistake])
    check(p.locator('.check.off').count() == 1, 'the button is ready before there is an answer')
    if text: write(p, text)
    else: p.locator('.choice').nth(i).click()
    check(p.locator('.check.off').count() == 0, f'the button does not wake up: {text}'); p.locator('.check').click(); p.wait_for_selector('.dock.up'); check(p.locator('.dock.' + ('ok' if right else 'no')).count() == 1, f'{p.url}: {text} is judged wrongly')

def write(p, text):           # types an answer the way a student does
    boxes = p.locator('.typed .num')
    if ', ' in text:
        for k, t in enumerate(text.split(', ')): boxes.nth(k).fill(t)
        return
    m = re.match(r'([+−-]?)([\d.]+)(?: · 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?', text.replace('\u00a0', ' '))
    if m[1] in ('−', '-'): p.locator('.typed .sign').click()
    boxes.nth(0).fill(m[2].replace('.', ','))
    if m[3]: boxes.nth(1).fill(m[3].translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹', '-0123456789')))

def part(p, where, name):        # one idea: film and text, then its problems, each answered until it is right
    if p.locator('.part[data-now=film]').count():
        check(p.locator('.part .movie').count() == 1 and p.locator('.part .idea-say p').count() > 0, where + ': no film or no text'); shot(p, name + '-part')
        if p.locator('.say .skip').count() == 0: return False
        p.locator('.say .btn:not(.second)').click(); p.wait_for_timeout(80)
    for n in range(8):
        fits(p, f'{where} problem {n + 1}'); check(p.locator('.part[data-now=task]').count() == 1, where + ': no problem after the film')
        if n == 0: shot(p, name + '-task')
        for i in range(4):
            if p.locator('.say.ok').count(): break
            p.locator('.choice').nth(i).click()
        if p.locator('.say .skip').count() == 0: return True
        p.locator('.say .btn:not(.second)').click(); p.wait_for_timeout(80)
    check(False, where + ': the problems do not end')
def lecture(p, where, name): # every page of the lecture with all its words, the film loads
    pages = p.locator('.lecture .film-bar button')
    for i in range(pages.count()):
        pages.nth(i).click(); p.locator('.film-main').click(); p.evaluate("document.querySelectorAll('.lecture-words > *').forEach(x => x.classList.add('on'))"); p.wait_for_timeout(420)
        fits(p, f'{where} page {i + 1}'); shot(p, f'{name}-lecture-{i + 1}', False)
        if p.locator('.lecture video').count(): p.wait_for_function("(v => v.readyState > 1 || v.error)(document.querySelector('.lecture video'))", timeout=20000); check(p.evaluate("(v => !v.error && v.videoWidth > 0)(document.querySelector('.lecture video'))"), f'{where} page {i + 1}: the film does not open')
    check(p.locator('.lecture').get_attribute('data-kind') == 'sum', where + ': no points at the end')

def lesson(p, name, tag):    # plays the whole lesson with the answers from content/<name>/lesson.js
    way = p.evaluate("""async name => (await (await import('/content/topics.js')).loadTopic(name)).lesson.map(s => {
      if (s.type !== 'explore') return { type: s.type, right: s.right };
      const found = {}, walk = (x, k) => { const d = s.sliders[k]; if (!d) { if (s.hit(x)) found[s.same(x)] ??= s.sliders.map(d => x[d.key]); return; }
        for (let i = 0; d.min + i * d.step <= d.max + 1e-9; i++) walk({ ...x, [d.key]: +(d.min + i * d.step).toFixed(6) }, k + 1); };
      walk({}, 0); return { type: s.type, hits: Object.values(found).slice(0, s.need) }; })""", name)
    open_(p, 'lesson-' + name)
    for n, s in enumerate(way, 1):
        where = f'{tag} lesson {name} {n}'; fits(p, where)
        if n == 3: p.locator('.say .btn:not(.second)').click(); check(p.locator('.segments .on').count() == 2, where + ': step can be skipped')
        if s['type'] == 'predict':
            p.locator('.pick').nth(1 - s['right']).click(); check(p.locator('.say .drop.m-sad').count() == 1, where + ': the drop is not sad'); shot(p, f'{tag}-{name}-2')
            p.locator('.pick').nth(s['right']).click()
        elif s['type'] == 'explore':
            for v in s['hits']:
                for i, x in enumerate(v): p.locator('.slider input').nth(i).evaluate('(e, v) => { e.value = v; e.dispatchEvent(new Event("input")); e.dispatchEvent(new Event("change")); }', x)
        elif s['type'] == 'molecule':
            check(p.evaluate("[...document.querySelectorAll('.molecule canvas')].every(c => c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(x => x))"), where + ': the molecule is not drawn'); p.locator('.choice').nth(s['right']).click()
        elif s['type'] == 'lecture': lecture(p, where, f'{tag}-{name}')
        elif s['type'] == 'long': check(p.locator('.long-film .movie').count() == 1, where + ': no long film')
        elif s['type'] == 'part': told = part(p, where, f'{tag}-{name}-{n}')
        elif s['type'] == 'link': p.locator('.choice').nth(s['right']).click()
        else:
            for i in range(4):
                if p.locator('.say.ok').count(): break
                p.locator('.choice').nth(i).click()
        check(s['type'] in ('lecture', 'long') or (s['type'] == 'part' and not told) or p.locator('.say.ok').count() == 1, where + ': right answer not accepted'); check(p.locator('.say .skip').count() == (s['type'] in ('lecture', 'long')), where + ': the skip button'); fits(p, where + ' answered'); shot(p, f'{tag}-{name}-{n}' + ('b' if n == 2 else ''))
        p.locator('.say .skip' if s['type'] in ('lecture', 'long') else '.say .btn:not(.second)').click(); p.wait_for_timeout(120)
    p.wait_for_selector('.practice'); check(p.url.endswith('#practice-' + name), f'{name}: lesson does not end in practice')

def topics(p): return ONLY if ONLY is not None else p.evaluate("import('/content/topics.js').then(m => m.readyIn('chem').concat(m.readyIn('bio')).map(t => t.id || t))")
def kinds(p):                # one right and one wrong answer for every kind of problem
    open_(p, 'login')
    for t in topics(p):
        for k in p.evaluate("async t => Object.keys((await (await import('/content/topics.js')).loadTopic(t)).problems)", t):
            open_(p, f'practice-{t}-{k}-11'); fits(p, f'{t}-{k}'); answer(p, False); fits(p, f'{t}-{k} wrong'); p.locator('.why-button').click(); p.wait_for_timeout(80); fits(p, f'{t}-{k} why')
            open_(p, f'practice-{t}-{k}-12'); answer(p, True)
            if p.locator('.party').count(): p.locator('.party .btn').last.click()

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for tag, w, hgt in (('pc', 1280, 800), ('phone', 390, 844)):
        p = new(b, w, hgt)
        for s in 'home chem bio review mistakes clips stickers login debug'.split(): open_(p, s); fits(p, f'{tag} {s}'); shot(p, f'{tag}-{s}-new')
        open_(p, 'home'); check(p.locator('.home > *').count() == 7, tag + ': a home section is missing'); check(p.locator('.subject').count() == 2, tag + ': subject cards')
        for t in topics(p): lesson(p, t, tag)
        open_(p, 'practice-conc'); fits(p, tag + ' practice'); shot(p, tag + '-practice')
        p.locator('.check').click(); check(p.locator('.dock p').inner_text() != '', 'no hint when nothing is chosen')
        answer(p, False); check(p.locator('.dock.no .drop.m-sad').count() == 1, 'no sad drop after a wrong answer'); fits(p, tag + ' wrong'); shot(p, tag + '-wrong'); check(p.locator('.film').count() == 0, 'the solution comes before it is asked for'); p.locator('.why-button').click(); p.wait_for_selector('.film'); fits(p, tag + ' why'); shot(p, tag + '-why')
        p.locator('.dock .btn:not(.second)').click(); answer(p, True); fits(p, tag + ' right'); shot(p, tag + '-right')
        open_(p, 'fix-conc-cm3'); fits(p, tag + ' fix'); answer(p, False, 'cm3'); p.locator('.why-button').click(); shot(p, tag + '-clip')
        open_(p, 'mistakes'); check(p.locator('.mistake').count() > 0, 'a wrong answer is not in the notebook'); fits(p, tag + ' notebook'); shot(p, tag + '-mistakes'); open_(p, 'fix-conc-cm3'); answer(p, True)
        for _ in range(2): p.locator('.dock .btn:not(.second)').click(); answer(p, True)
        p.wait_for_selector('dialog.party'); shot(p, tag + '-fixed', False); p.locator('.party .btn').click(); p.wait_for_selector('.list'); check(p.url.endswith('#mistakes'), 'a cleared mistake does not lead back')
        open_(p, 'practice-conc')
        for _ in range(20):
            answer(p, True); p.wait_for_timeout(60)
            if p.locator('.party .element').count(): break
            if p.locator('.party').count(): p.locator('.party .btn').last.click()
            p.locator('.dock .btn:not(.second)').click()
        check(p.locator('.party .element').count() == 1, 'no element for a finished topic'); fits(p, tag + ' party'); shot(p, tag + '-party', False)
        p.locator('.party .btn').last.click(); open_(p, 'stickers'); check(p.locator('.element.got').count() == 1, 'element is not in the album'); shot(p, tag + '-stickers')
        open_(p, 'home'); fits(p, tag + ' home'); shot(p, tag + '-home')
        open_(p, 'chem'); check(p.locator('.stop.done').count() == 1, 'a finished topic is not marked on the road'); shot(p, tag + '-chem')
        q = new(b, w, hgt); open_(q, 'lesson-moles'); q.locator('.say .skip').click(); q.wait_for_selector('.lecture'); q.locator('.say .skip').click(); q.locator('.pick').nth(0).click(); q.locator('.pick').nth(1).click(); q.locator('.say .btn:not(.second)').click(); q.wait_for_timeout(150)      # leave a lesson at step 3, come back from the home page
        open_(q, 'home'); check('lesson-moles' in q.locator('.hero .btn').first.get_attribute('href'), 'the home page does not lead back to the lesson'); q.locator('.hero .btn').first.click(); q.wait_for_selector('.segments'); q.wait_for_timeout(200); check(q.locator('.part .movie').count() > 0, 'the lesson does not open where it was left')
        open_(p, 'practice-conc-prepare-4821'); one = p.locator('.ask').inner_text(); open_(p, 'practice-conc-prepare-4821'); check(one == p.locator('.ask').inner_text(), 'the same code gives another problem')
        open_(p, 'login'); p.locator('.login .row .btn').click(); p.wait_for_timeout(200); fits(p, tag + ' join'); p.locator('form .btn').click(); p.wait_for_timeout(300); check(p.locator('.problem').inner_text() != '', 'empty form is accepted'); shot(p, tag + '-join')

    # the unit check: closed until the topics are finished, eight right of ten gives the scientist
    for tag, w, hgt in (('pc', 1280, 800), ('phone', 390, 844)):
        p = new(b, w, hgt); open_(p, 'check-organs'); check(p.locator('.empty').count() == 1 and p.locator('.choice').count() == 0, 'the unit check is open too early')
        p.evaluate("""async () => { const { empty } = await import('/js/brain/progress.js'), { UNITS } = await import('/content/topics.js'), s = empty(); for (const t of UNITS.find(u => u.id === 'organs').topics) s.stickers[t] = 1; localStorage.setItem('dasgal:guest', JSON.stringify(s)); }""")
        for good in (7, 9):
            open_(p, 'check-organs')
            for i in range(10):
                answer(p, i < good); fits(p, tag + ' unit check')
                if i == 1: shot(p, tag + '-check')
                p.locator('.dock .btn:not(.second)').click()
            if good > 7: p.wait_for_selector('dialog.party'); check(p.locator('.party .sticker').count() == 1, 'no scientist after the unit check'); shot(p, tag + '-unit', False); p.locator('.party .btn').click()
            check(p.locator('.end' + ('.ok' if good > 7 else '.no')).count() == 1, f'{good} right answers: wrong result of the unit check'); fits(p, tag + ' unit check end'); shot(p, f'{tag}-check-{good}')
        open_(p, 'stickers'); check(p.locator('.slot.got').count() >= 1, 'the scientist is not in the album'); open_(p, 'bio'); fits(p, tag + ' bio'); shot(p, tag + '-bio-done')
    p = new(b, 390, 844); kinds(p)
    # the drop: eyes follow the pointer, it speaks when clicked, splashes after many quick clicks
    p = new(b, 1280, 800); open_(p, 'home'); d = p.locator('.hero .drop'); r = d.bounding_box()
    p.mouse.move(r['x'] - 300, r['y'] + 60); p.wait_for_timeout(200); left = d.evaluate("e => e.style.getPropertyValue('--lx')")
    p.mouse.move(r['x'] + r['width'] + 150, r['y'] + 60); p.wait_for_timeout(200); right = d.evaluate("e => e.style.getPropertyValue('--lx')")
    check(float(left[:-2]) < -4 and float(right[:-2]) > 4, f'the eyes of the drop do not follow the pointer: {left} {right}')
    p.mouse.move(r['x'] + r['width'] * .6, r['y'] + r['height'] * .6); p.wait_for_timeout(300); check(d.get_attribute('data-face') == 'happy', 'the drop does not notice the pointer')
    p.mouse.down(); p.mouse.up(); p.wait_for_timeout(250); check(p.locator('.hero .bubble').count() == 1 and d.get_attribute('data-face') == 'laugh', 'the drop does not answer a click'); shot(p, 'drop-click', False)
    for _ in range(5): p.mouse.down(); p.mouse.up(); p.wait_for_timeout(60)
    check(d.get_attribute('data-face') == 'dizzy', 'the drop does not get dizzy'); shot(p, 'drop-dizzy', False)
    p.wait_for_timeout(900)
    for _ in range(8): p.mouse.down(); p.mouse.up(); p.wait_for_timeout(40)
    p.wait_for_timeout(350); check(p.locator('.bit').count() > 5, 'the drop does not splash'); p.screenshot(path=f'{OUT}/drop-splash.png') if OUT else None
    p.wait_for_timeout(1500); check(p.locator('.bit').count() == 0 and d.locator('.body').count() == 1, 'the drop does not come back')

    # the lecture goes on by itself, stops on a click, ends with a word from the drop
    p = new(b, 1280, 800); open_(p, 'lesson-empirical'); p.wait_for_selector('.lecture[data-kind=clip]', timeout=12000); p.wait_for_function("document.querySelectorAll('.lecture-words .on').length > 1", timeout=20000); p.locator('.film-main').click(); check(p.evaluate("document.querySelector('.lecture video').paused"), 'the lecture does not pause')
    # the film plays when the student asks why, stops when a clip starts, and ends with the right answer
    p = new(b, 1280, 800); open_(p, 'practice-reacting-mass-5'); answer(p, False, 'nomass'); p.locator('.why-button').click(); p.wait_for_timeout(500); check(p.locator('.film.playing').count() == 1, 'the film does not start'); check(p.locator('.node.flag').count() == 1, 'the film does not mark where the student stopped')
    p.locator('.film-main').click(); check(p.locator('.film.playing').count() == 0, 'the film cannot be paused'); p.locator('.film-bar button').last.click(); p.wait_for_timeout(1500); check('144 г' in p.locator('.film-words').inner_text().replace('\u00a0', ' '), 'the film does not end with the right answer')
    open_(p, 'clips'); play = p.locator('.clip .film-button'); run = "[...document.querySelectorAll('video')].map(v => !v.paused)"
    play.nth(0).click(); p.wait_for_timeout(300); play.nth(1).click(); p.wait_for_timeout(300); check(p.evaluate(run)[:2] == [False, True], f'two clips play at once: {p.evaluate(run)}')
    open_(p, 'practice-moles-longatoms-3'); p.locator('.dock .second').first.click(); check(p.locator('.hints li').count() == 1, 'no hint in a long problem')
    p.locator('.gear').click(); p.locator('.toggle').nth(3).click(); p.locator('.settings .close').click(); check(not p.locator('.name .en').is_visible(), 'English words cannot be switched off'); open_(p, 'home'); check(p.evaluate("document.documentElement.classList.contains('no-en')"), 'settings are forgotten')
    open_(p, 'practice-atom-neutrons-7'); p.keyboard.press('2'); check(p.locator('.choice.on').count() == 1, 'keys 1-4 do not choose'); p.keyboard.press('Enter'); check(p.locator('.dock.up').count() == 1, 'Enter does not check'); p.keyboard.press('Enter'); p.wait_for_timeout(200); check(p.locator('.dock.up').count() == 0, 'Enter does not go on')

    # stuck: skip after two wrong answers of a kind, give up after three in a row, the lecture opens over the problem
    for tag, w, hgt in (('pc', 1280, 800), ('phone', 390, 844), ('big', 3413, 1694)):
        p = new(b, w, hgt); open_(p, 'practice-conc-prepare-11'); check(p.locator('.dock .skip').count() == 1, 'no skip before the answer'); names = lambda: p.locator('.dock .btn').all_inner_texts(); on = lambda: (p.locator('.dock .btn:not(.second)').click(), p.wait_for_timeout(750))
        answer(p, False); check('Алгасах' in names(), 'no skip after a mistake'); on(); check(p.locator('.foot code').inner_text().startswith('conc-prepare'), 'after a mistake comes another kind of problem')
        answer(p, False); check('Алгасах' in names() and 'Бууж өгөх' not in names(), f'after two mistakes: {names()}'); on(); fits(p, tag + ' skip'); answer(p, False); check('Бууж өгөх' in names(), f'after three mistakes: {names()}'); fits(p, tag + ' give up'); shot(p, tag + '-stuck')
        p.get_by_text('Бууж өгөх').click(); check(p.locator('.give-up .drop.m-cry').count() == 1, 'the drop does not cry'); shot(p, tag + '-give-up', False); p.get_by_text('Хичээл үзэх').click(); check(p.locator('.lecture-window .lecture.playing').count() == 1, 'giving up does not lead to the lecture')
        box = p.locator('.lecture-window').bounding_box(); check(box['x'] >= 0 and box['y'] >= 0 and box['x'] + box['width'] <= w and box['y'] + box['height'] <= hgt, f'{tag}: the lecture window does not fit the screen {box}'); shot(p, tag + '-lecture-window', False)
        p.locator('.lecture-window .close').click(); p.wait_for_timeout(750); check(p.locator('.dock.idle').count() == 1 and names() == ['Алгасах', 'Шалгах'], f'after giving up: no easy problem {names()}')
        old = p.locator('.foot code').inner_text(); p.get_by_text('Алгасах').click(); p.wait_for_timeout(750); check(old.split('-')[1] != p.locator('.foot code').inner_text().split('-')[1], 'skip gives the same kind of problem')
        code = p.locator('.foot code').inner_text(); p.locator('.to-lecture').click(); p.keyboard.press('Escape'); p.wait_for_timeout(200); check(p.locator('dialog').count() == 0 and code == p.locator('.foot code').inner_text(), 'the lecture button loses the problem')
        # the formula button: the page of this kind of problem in a window, the example is never the same question; not in the unit check
        open_(p, 'practice-cells-longnernst-3'); q = p.locator('.ask h1').inner_text(); p.locator('.formula-button').click(); p.wait_for_timeout(300); check('Nernst' in p.locator('.learn-window .idea h2').inner_text(), 'the formula button opens another page'); check(p.locator('.learn-window .example-ask').inner_text() != q, 'the example gives the answer away'); check(p.locator('.learn-window .letters > div').count() == 5, 'letters are missing')
        box = p.locator('.learn-window').bounding_box(); check(box['x'] >= 0 and box['x'] + box['width'] <= w and box['y'] + box['height'] <= hgt, f'{tag}: the formula window does not fit the screen {box}'); shot(p, tag + '-formula', False); p.locator('.learn-window .close').click(); p.wait_for_timeout(200); check(p.locator('dialog').count() == 0 and p.locator('.dock.idle').count() == 1, 'the formula window does not close'); answer(p, False); p.locator('.why-button').click(); check(p.locator('.why .letters').count() == 1, 'no letters under the solution')
        # the film with subtitles plays by itself, its words light up a part, and it can fill the screen
        open_(p, 'film-mole'); p.wait_for_function("document.querySelector('.movie .show [data-p].lit')", timeout=9000); p.wait_for_timeout(1200); check(p.locator('.movie.playing').count() == 1 and not p.locator('.movie-time').inner_text().startswith('0:00'), tag + ': the long film does not play'); fits(p, tag + ' film'); shot(p, tag + '-film', False)
        p.locator('.movie-wide').click(); p.wait_for_timeout(700); box = p.locator('.movie').bounding_box(); check(abs(box['width'] - w) < 3 and abs(box['height'] - hgt) < 3 and abs(box['x']) < 2 and abs(box['y']) < 2, f'{tag}: the film does not fill the screen {box}'); shot(p, tag + '-film-full', False); p.keyboard.press('Escape'); p.wait_for_timeout(200); check(p.locator('.movie.full').count() == 0, tag + ': the film stays on the whole screen')
        p.locator('.movie-bar button').last.click(); p.wait_for_timeout(400); check(p.locator('.movie-sub').inner_text() != '', tag + ': no words at the last part'); p.locator('.movie-main').click(); check(p.locator('.movie.playing').count() == 0, tag + ': the film does not stop')
        # a lesson: back to an earlier step and forward again, skip in a step that needs the right answer
        open_(p, 'lesson-empirical'); go = lambda how='.btn:not(.second)': (p.locator('.say ' + how).click(), p.wait_for_timeout(750)); go('.skip'); check(p.locator('.say .skip').count() == 1, 'no skip in a step'); [p.locator('.pick').nth(i).click() for i in (0, 1)]; go(); check(p.locator('.part .movie').count() == 1, 'step 3 is not open'); check(p.locator('.segments button:enabled').count() == 3, 'steps that are not reached yet can be opened')
        p.locator('.back').click(); p.wait_for_timeout(750); check(p.locator('.pick').count() == 2 and p.locator('.say .btn.off').count() == 0, 'the back button does not lead to a finished step'); p.locator('.segments button').nth(0).click(); p.wait_for_timeout(750); check(p.locator('.lesson > * .lecture').count() == 1, 'the row of steps does not lead to the lecture')
        p.locator('.segments button').nth(2).click(); p.wait_for_timeout(750); check(p.locator('.part .movie').count() == 1, 'the row of steps does not lead forward'); fits(p, tag + ' lesson steps'); shot(p, tag + '-steps')
        go('.skip'); check(p.locator('.segments .on').count() == 3, 'skip does not lead to the next step')
        # 100 points: a window with the way to the next topic, a star; the green button leads out
        p.evaluate("async () => { const { empty } = await import('/js/brain/progress.js'), s = empty(); s.topics.conc = { score: 97, tries: 20, right: 19, done: true, step: 0, due: 0, at: 1 }; s.stickers.conc = 1; localStorage.setItem('dasgal:guest', JSON.stringify(s)); }")
        open_(p, 'practice-conc'); answer(p, True); p.wait_for_selector('.party'); check('100' in p.locator('.party h2').inner_text() and p.locator('.party .btn').count() == 2, 'nothing happens at 100 points'); p.locator('.party .second').click(); fits(p, tag + ' 100 points'); check(p.locator('.score .star').count() == 1, 'no star at 100 points')
        p.locator('.dock .btn:not(.second)').click(); p.wait_for_selector('.lesson'); check(not p.url.endswith('conc'), 'after 100 points the green button stays in the topic'); open_(p, 'chem'); check(p.locator('.tick.star').count() == 1, 'no star on the road')
    # the drop carries the pages; with less motion they change at once; every sound can be played
    p = new(b, 1280, 800); p.goto(URL); p.wait_for_selector('.start .hopper'); check(p.locator('.start .name').bounding_box()['width'] > 1000, 'the first screen is small'); p.wait_for_selector('.sweep'); p.wait_for_selector('main > *'); p.wait_for_timeout(700)
    p.evaluate("location.hash = 'chem'"); p.wait_for_selector('.sweep .drop'); p.wait_for_selector('.road'); p.evaluate("location.hash = 'bio'; setTimeout(() => location.hash = 'clips', 40)"); p.wait_for_timeout(1300); check(p.locator('.sweep').count() == 0 and p.locator('.unit-tabs').count() == 1, 'two quick page changes end on the wrong page')
    p.evaluate("location.hash = 'lesson-empirical'"); p.wait_for_selector('.lecture'); p.wait_for_timeout(600); check(p.locator('.lecture.playing').count() == 1, 'the lecture does not start after the wave'); p.evaluate("location.hash = 'practice-moles-frommass-1'"); p.wait_for_selector('.practice'); p.wait_for_timeout(600); check(p.locator('.typed .num:focus').count() == 1, 'the number box is not ready for typing after the wave')
    long = p.evaluate("async () => { const { SETS } = await import('/content/sounds.js'), c = new OfflineAudioContext(1, 44100, 44100), out = {}; for (const f of new Set(Object.values(SETS).flatMap(s => Object.values(s).filter(Array.isArray).map(x => x[0])))) out[f] = (await c.decodeAudioData(await (await fetch('assets/sounds/' + f)).arrayBuffer())).duration; return out; }"); check(len(long) > 25 and all(0.005 < x < 5 for x in long.values()), f'a sound file does not open: {long}')
    open_(p, 'voice-warm-9'); fits(p, 'voice'); p.keyboard.press('KeyP'); p.wait_for_timeout(5200); check(p.evaluate("[...document.querySelectorAll('.lit')].map(x => x.dataset.p).join()") == 'iron', 'the recording page does not light the named part'); open_(p, 'voice-short'); fits(p, 'voice');
    open_(p, 'sounds'); fits(p, 'sounds'); p.locator('.sound-set .pick-topic').first.click(); p.wait_for_timeout(200); check(p.evaluate("import('/js/core/log.js').then(m => m.getEvents().filter(e => e.what === 'no sound').length)") == 0, 'a sound does not play'); p.locator('.sound-set .btn').first.click(); p.wait_for_timeout(1000); check(p.locator('.sound-set.now h2').inner_text() == 'Switch', 'the sound set cannot be changed')
    c = b.new_context(viewport={'width': 1280, 'height': 800}, reduced_motion='reduce'); p = c.new_page(); open_(p, 'home'); p.evaluate("location.hash = 'chem'"); p.wait_for_timeout(250); check(p.locator('.road').count() == 1 and p.locator('.sweep').count() == 0, 'less motion: pages still fly')

    # the roadmap at many window sizes, his own (3413 x 1694) first: every unit opened
    for w, hgt in ((3413, 1694), (1920, 950), (1024, 768), (820, 1100), (360, 740)):
        p = new(b, w, hgt); open_(p, 'chem'); fits(p, f'roadmap {w} unit 1')
        for k in range(1, p.locator('.unit-head').count()): p.locator('.unit-head').nth(k).click(); p.wait_for_timeout(420); fits(p, f'roadmap {w} unit {k + 1}')

    for w, hgt in ((3413, 1694), (1920, 950), (820, 1100)):         # the lecture: the whole film is seen at every size
        p = new(b, w, hgt); open_(p, 'lesson-limiting'); lecture(p, f'lecture {w}', f'lecture-{w}'); p.locator('.film-bar button').nth(1).click(); p.wait_for_timeout(500)
        cut = p.evaluate("(() => { const v = document.querySelector('.lecture video').getBoundingClientRect(), b = document.querySelector('.lecture-pic').getBoundingClientRect(); return [Math.abs(v.width / v.height - 1.6) < 0.03, v.left >= b.left - 2 && v.right <= b.right + 2 && v.bottom <= b.bottom + 2]; })()"); check(all(cut), f'lecture {w}: the film is cut off {cut}')

    # one broken file: only its part fails, and the error goes to the server by itself, with the file to open. Nothing real is sent from here
    crash = lambda r: r.fulfill(content_type='text/javascript', body="export const x = 1;\nexport default () => nothingHere.x;\nexport const render = () => nothingHere.x;")
    def telling(p, up=True):        # errors are sent, to a stand-in for the server
        got = []; net = {'up': up}; p.ok_to_fail = 1
        p.route('**/js/core/config.js', lambda r: r.fulfill(content_type='text/javascript', body=CONFIG.replace('all: false', 'all: true').replace('send: !!SERVER', 'send: true || !!SERVER')))
        p.route('**/rest/v1/rpc/dg_report_error', lambda r: (got.append(r.request.post_data_json['p']), r.fulfill(status=204)) if net['up'] else r.abort()); return got, net
    p = new(b, 1280, 800); got, _ = telling(p); p.route('**/js/home/why.js', crash)
    open_(p, 'home'); check(p.locator('.home > *').count() == 6, 'a broken section takes others with it'); p.wait_for_timeout(300)
    check(len(got) == 1 and got[0]['kind'] == 'error' and 'js/home/why.js:2' in got[0]['files'] and 'nothingHere' in got[0]['message'], f'the error of a section is not stored: {got}')
    p = new(b, 1280, 800); got, net = telling(p, False); p.route('**/js/screens/clips.js', crash)
    open_(p, 'clips'); check(p.locator('.broken').count() == 1, 'a broken file shows no message'); shot(p, 'pc-broken', False); p.wait_for_timeout(300); check(not got, 'sent without internet')
    net['up'] = True; p.evaluate("dispatchEvent(new Event('online'))"); p.wait_for_timeout(300); check(len(got) == 1 and 'js/screens/clips.js:3' in got[0]['files'] and got[0]['place'] == '#clips' and got[0]['version'] in CONFIG, f'an error does not wait for the internet: {got}')
    for _ in range(3): p.evaluate("location.hash = 'home'"); p.wait_for_selector('.home'); p.evaluate("location.hash = 'clips'"); p.wait_for_selector('.broken'); p.wait_for_timeout(100)
    check(len(got) == 1, f'the same error is sent again and again: {len(got)}'); check(p.evaluate("localStorage.getItem('dasgal:errors')") is None, 'a sent error stays on the device')
    p.evaluate("location.hash = 'practice-conc-prepare-11'"); p.wait_for_selector('.practice .foot'); p.locator('.foot button').click(); p.locator('.report .btn:not(.second)').click(); check(len(got) == 1, 'an empty note is sent'); p.locator('#report-text').fill('Хариу буруу'); shot(p, 'pc-report', False); p.locator('.report .btn:not(.second)').click(); p.wait_for_timeout(300)
    check(len(got) == 2 and got[1]['kind'] == 'note' and got[1]['note'] == 'Хариу буруу' and got[1]['place'] == '#practice-conc-prepare-11', f'the words of a student are not stored: {got[1:]}'); p.keyboard.press('Escape')
    p.evaluate("document.body.append(Object.assign(new Image(), { src: 'assets/none.png' }))"); p.wait_for_timeout(500); check(len(got) == 3 and got[2]['kind'] == 'file' and got[2]['message'].endswith('assets/none.png'), f'a missing picture is not stored: {got[2:]}')
    open_(p, 'lesson-conc'); check(p.locator('.lecture').count() == 1, 'other screens fail too')
    # storage blocked: still works
    p = new(b, 1280, 800); p.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } })"); open_(p, 'practice-conc'); answer(p, True)

    # accounts, with a pretend server: join with the class code, progress goes up, another device gets it back
    db = {'state': None, 'answers': [], 'down': False}
    def server(r):
        u, m = r.request.url, r.request.method; body = json.loads(r.request.post_data or 'null')
        send = lambda x, s=200: r.fulfill(status=s, content_type='application/json', body=json.dumps(x), headers={'access-control-allow-origin': '*', 'access-control-allow-headers': '*'})
        if m == 'OPTIONS': return send({})
        if db['down']: return r.abort()
        if 'dasgal-account' in u: return send({'ok': True}) if body['code'] == 'AAA2222' else send({'error': 'code'}, 403)
        if '/token' in u: return send({'error': 'x'}, 400) if body.get('password') == 'wrong-one' else send({'access_token': 't', 'refresh_token': 'r', 'expires_in': 3600, 'user': {'id': 'u1', 'email': 'a@x.mn'}})
        if 'dg_progress' in u and m == 'GET': return send([{'state': db['state']}] if db['state'] else [])
        if 'dg_progress' in u: db['state'] = body['state']; return send(None, 201)
        if 'dg_answers' in u: db['answers'] += body; return send(None, 201)
        send({'class': '10-1', 'goal': 500, 'solved': 41, 'student': True, 'teacher': False, 'closed': [], 'tasks': []})
    def online(w=390, hgt=844, extra=True):       # extra: concentration is open to a visitor too, so the tests of an account can start with a visitor's work
        p = new(b, w, hgt); p.ok_to_fail = 1; p.route('https://pretend.server/**', server)
        cfg = re.sub(r'(?m)^export const SERVER = .*$', "export const SERVER = { url: 'https://pretend.server', key: 'k' };", CONFIG).replace("topics: ['states', 'enzyme']", "topics: ['states', 'enzyme', 'conc']" if extra else "topics: ['states', 'enzyme']")
        p.route('**/js/core/config.js', lambda r: r.fulfill(content_type='text/javascript', body=cfg)); return p
    def sign(p, **v):
        for k, x in v.items(): p.fill('#login-' + k, x)
        p.locator('form .btn').click()
    p = online(); open_(p, 'home'); check(p.locator('.status a[href="#login"]').count() == 1, 'a guest is not invited to sign in'); open_(p, 'practice-conc'); answer(p, True); check(db['state'] is None, 'a guest is sent to the server')
    open_(p, 'login'); p.locator('.login .row .btn').click()
    sign(p, name='Анар', email='a@x.mn', password='12345678', code='NOPE'); p.wait_for_function("document.querySelector('.problem').textContent"); check('Код' in p.locator('.problem').inner_text(), 'wrong class code: no message')
    sign(p, code='AAA2222'); p.wait_for_url('**#home'); p.wait_for_timeout(500)
    check((db['state'] or {}).get('topics', {}).get('conc', {}).get('tries') == 1, 'guest work is not kept in the new account')
    check('41' in p.locator('.goal').inner_text(), 'the class goal is not from the server')
    db['down'] = True; open_(p, 'practice-conc'); answer(p, True); p.wait_for_timeout(1900); check(p.locator('.broken').count() == 0 and not db['answers'], 'no internet breaks practice')
    db['down'] = False; open_(p, 'home'); p.wait_for_timeout(600); check(len(db['answers']) == 1 and db['state']['topics']['conc']['tries'] == 2, 'work done without internet is lost')
    q = online(); open_(q, 'login'); sign(q, email='a@x.mn', password='wrong-one'); q.wait_for_function("document.querySelector('.problem').textContent"); sign(q, password='12345678'); q.wait_for_url('**#home'); q.wait_for_timeout(500)
    check(q.evaluate("import('/js/data/store.js').then(m => m.store.state.topics.conc.tries)") == 2, 'another device does not get the progress'); shot(q, 'phone-account')
    open_(q, 'login'); q.locator('.login > .btn').click(); q.wait_for_url('**#home'); check(q.evaluate("import('/js/data/store.js').then(m => Object.keys(m.store.state.topics).length)") == 0, 'progress stays on the screen after signing out')
    # the gate: a visitor sees the home page, the roads and two topics; the rest is behind the sign-in page, and opens right after it
    for tag, w, hgt in (('pc', 1280, 800), ('phone', 390, 844), ('big', 3413, 1694)):
        p = online(w, hgt, False); open_(p, 'home'); check(p.locator('.join-band .btn').count() == 2, 'the home page does not invite a visitor'); fits(p, tag + ' visitor home'); shot(p, tag + '-visitor-home')
        open_(p, 'chem'); check(p.locator('.unit.open .stop:not(.exam):not(.closed)').count() == 1 and p.locator('.unit.open .shut-mark').count() == p.locator('.unit.open .stop:not(.exam)').count() - 1, 'padlocks on the road of a visitor'); fits(p, tag + ' visitor road'); shot(p, tag + '-visitor-road')
        open_(p, 'lesson-states'); check(p.locator('.lecture').count() == 1, 'the open topic is closed'); open_(p, 'practice-enzyme'); check(p.locator('.practice').count() == 1, 'the open topic is closed in practice')
        for page in ('lesson-moles', 'practice-moles', 'fix-conc-cm3', 'check-matter', 'review', 'mistakes', 'stickers', 'clips'): open_(p, page); check(p.locator('.login form').count() == 1 and p.locator('main .lesson, main .practice, main .clips').count() == 0, f'{page} opens without signing in')
        open_(p, 'lesson-moles'); fits(p, tag + ' gate'); shot(p, tag + '-gate'); p.locator('.login .row .btn').click(); p.wait_for_timeout(300); check(p.locator('input[name=code]').count() == 1, 'the gate has no way to join'); fits(p, tag + ' gate join'); shot(p, tag + '-gate-join')
        p.locator('.login .quiet').first.click(); p.wait_for_timeout(300); sign(p, email='a@x.mn', password='12345678'); p.wait_for_selector('.lesson'); check(p.url.endswith('#lesson-moles'), 'after signing in the wanted page does not open')
        open_(p, 'home'); check(p.locator('.join-band').count() == 0, 'a student with an account is still invited'); open_(p, 'login-join'); check(p.locator('.login form').count() == 0, 'a student with an account sees the form')
    b.close()
print('\n'.join(dict.fromkeys(bad)) or 'all fine'); sys.exit(bool(bad))
