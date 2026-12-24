# python3 tests/teacher.py [picture folder]     the teacher page with a pretend class of 26, and assignments and locks on the student's side
import datetime, functools, http.server, json, os, random, re, sys, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = sys.argv[1] if len(sys.argv) > 1 else None; bad = []
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
Quiet.extensions_map = {**Quiet.extensions_map, '.js': 'text/javascript'}
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/index.html'
def check(ok, what):
    if not ok: bad.append(what)
R=random.Random(5); NOW=datetime.datetime.now(datetime.timezone.utc); iso=lambda d:(NOW+datetime.timedelta(days=d)).isoformat()
CH=['states','mixtures','atom','shells','groups','ionic','covalent','formulas','balance','moles','empirical','reacting','limiting','yield','gasvolume','conc','titration']
NAMES='Анар Ариунаа Батболд Билгүүн Болор Гэрэл Дөлгөөн Енхжин Золбоо Ивээл Мишээл Мөнхзул Намуун Номин Нарангэрэл Оюу Өнөр Сарнай Сүлд Тэмүүлэн Тэнгис Уянга Хулан Цэцэг Чингүүн Энэрэл'.split()
def kid(i,n):
    deep=R.randint(0,15) if i%9 else 0; T={}; S={}; L={}
    for t in CH[:deep]:
        sc=R.choice([84,92,100,81,88]); T[t]=dict(score=sc,tries=R.randint(14,40),right=20,done=True,step=0,due=0,at=1); S[t]=1; L[t]=1
        if sc==100: S['full:'+t]=1
    if i%9: t=CH[deep]; tr=R.randint(3,26); T[t]=dict(score=R.randint(5,74),tries=tr,right=int(tr*R.uniform(.3,.9)),done=False,step=0,due=0,at=1); L[t]=1
    sol=0 if i%9==0 or i%7==3 else R.randint(4,70)
    return dict(id=f'00000000-0000-0000-0000-0000000000{i:02d}',name=n+' '+'АБГДМ'[i%5]+'.',topics=T,place=dict(topic=CH[deep],step=None if i%4 else 1,at=1) if i%9 else None,lessons={k:1 for k in L if i%4 or k!=CH[deep]},stickers=S,mistakes={'moles-nomass':dict(n=3,fixed=0,at=1),'limiting-smaller':dict(n=2,fixed=1,at=1)} if i%3==0 else {},solved=sol,correct=int(sol*R.uniform(.35,.95)),days=R.randint(1,6) if sol else 0,last=iso(-R.randint(0,2)) if sol else (iso(-12) if i%9 else None))
KIDS=[kid(i,n) for i,n in enumerate(NAMES)]
TASKS=[dict(id='t1',topics=['moles','limiting'],target=80,due=iso(3),lock='late',students=None),dict(id='t2',topics=['balance'],target=80,due=iso(-2),lock='now',students=None)]
def server(classes=True, mine=None, tasks=None, log=None):
    def f(r):
        u,m=r.request.url,r.request.method; body=json.loads(r.request.post_data or 'null'); send=lambda x,s=200:r.fulfill(status=s,content_type='application/json',body=json.dumps(x),headers={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'})
        if m=='OPTIONS': return send({})
        if log is not None: log.append((m,u.split('/rest/v1/')[-1],body))
        if '/token' in u: return send({'access_token':'t','refresh_token':'r','expires_in':3600,'user':{'id':'u1','email':'bagsh@x.mn'}})
        if 'dg_my_class' in u: return send(mine or {'teacher':True,'student':True,'class':'10-1','goal':500,'solved':41,'closed':[],'tasks':[]})
        if 'dg_teacher_classes' in u: return send([dict(id=c,code='ABC23456',open=True,goal=500,closed=['organic'],students=26) for c in ('9-1','10-1','10-2','11-1','11-2')] if classes else [])
        if 'dg_teacher_data' in u:
            ds=[dict(day=(NOW+datetime.timedelta(hours=8)-datetime.timedelta(days=k)).strftime('%Y-%m-%d'),solved=R.randint(20,190),correct=15,students=R.randint(4,20)) for k in range((body['p_days'] or 45)-1,-1,-1) if k%5!=3]
            return send(dict(students=KIDS,days=ds,mistakes=[dict(topic=a,mistake=b,n=c,students=d) for a,b,c,d in (('moles','nomass',31,14),('limiting','smaller',22,12),('conc','cm3',19,9),('balance','index',12,8),('reacting','massratio',9,6),('empirical','ratio',7,4))],topics=[dict(topic=t,solved=60,correct=R.randint(20,55),students=9) for t in CH],tasks=TASKS if tasks is None else tasks))
        if 'dg_progress' in u and m=='GET': return send([])
        if 'dg_teacher_reset' in u: return send('AB12CD34EF')
        if 'dg_class_set' in u: return send(True)
        send(None,201)
    return f
def sign(b,w,h,**k):
    p=b.new_page(viewport={'width':w,'height':h}); p.set_default_timeout(8000); p.on('pageerror',lambda e:bad.append(f'{p.url[-50:]}: {e}')); p.on('console',lambda m:bad.append(f'{p.url[-50:]}: {m.text[:300]}') if m.type == 'error' and 'fonts' not in m.location.get('url', '') else None)
    p.route('https://pretend.server/**',server(**k)); cfg=re.sub(r'(?m)^export const SERVER = .*$',"export const SERVER = { url: 'https://pretend.server', key: 'k' };",open(ROOT+'/js/core/config.js').read())
    p.route('**/js/core/config.js',lambda r:r.fulfill(content_type='text/javascript',body=cfg)); p.goto(URL); p.wait_for_selector('main > *')
    p.evaluate("localStorage.setItem('dasgal:session', JSON.stringify({id:'u1',email:'bagsh@x.mn',token:'t',refresh:'r',until:Date.now()+3e6}))"); return p

def fits(p, where):
    w = p.evaluate('[document.documentElement.scrollWidth, innerWidth]'); check(w[0] <= w[1], f'{where}: page is wider than the screen {w}')
    small = p.evaluate("[...document.querySelectorAll('main button, main a, nav a')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.height < 40 || r.width < 40); }).map(e => e.textContent.trim().slice(0, 20))"); check(not small, f'{where}: too small to tap: {small}')
    raw = p.evaluate(r"document.querySelector('main').innerText.match(/undefined|NaN|\[object|null/)?.[0]"); check(not raw, f'{where}: broken text: {raw}')
def go(p, hash_, wait='main > *'): p.goto('about:blank'); p.goto(URL + '#' + hash_); p.wait_for_selector(wait); p.wait_for_timeout(300)
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for tag, w, h in (('pc', 1440, 900), ('phone', 390, 844), ('big', 3413, 1694)):
        log = []; p = sign(b, w, h, log=log)
        for t in ('look', 'kids', 'kids-00000000-0000-0000-0000-000000000006', 'topics', 'mistakes', 'tasks', 'set'):
            go(p, 'teacher-10-1-' + t, '.teacher-body > :not(.wait)'); fits(p, f'{tag} teacher {t}')
            if OUT: p.screenshot(path=f'{OUT}/{tag}-teacher-{t[:8]}.png', full_page=True)
        go(p, 'teacher', '.look'); check('/ 26' in p.locator('.tile').first.inner_text(), 'overview: number of students'); check(p.locator('.col').count() == 7, 'overview: seven days'); p.locator('.col').last.hover(); check(p.locator('.tip').is_visible(), 'the day chart shows no numbers')
        p.locator('.pills').nth(1).locator('button').nth(1).click(); p.wait_for_timeout(300); check(p.locator('.col').count() == 30, '30 days'); p.locator('.who button').first.click(); p.wait_for_selector('.kid'); p.get_by_text('Нууц үг сэргээх код').click(); p.wait_for_timeout(300); check('AB12CD34EF' in p.locator('.reset').inner_text(), 'no reset code')
        # an assignment: empty form is refused, then two topics for the students who have not finished them
        p.locator('.teacher-tabs button').nth(4).click(); p.wait_for_selector('.tasks'); check(p.locator('.task').count() == 2, 'list of assignments'); p.locator('.tasks > .btn').click(); p.locator('.task-form [type=submit]').click(); check(p.locator('.task-form .problem').inner_text() != '', 'an empty assignment is accepted')
        p.locator('.task-form summary').nth(2).click(); [p.locator(f'.task-form input[value={x}]').check() for x in ('moles', 'conc')]; p.locator('input[value=now]').check(); p.locator('input[value=some]').check(); p.locator('.kid-picks .pick-topic').click(); picked = p.locator('.kid-picks input:checked').count(); check(5 < picked < 27, f'picked students: {picked}'); fits(p, tag + ' form')
        p.locator('.task-form [type=submit]').click(); p.wait_for_timeout(500); sent = [x for m, u, x in log if m == 'POST' and u.startswith('dg_tasks')]; check(len(sent) == 1 and sent[0]['topics'] == ['moles', 'conc'] and sent[0]['lock'] == 'now' and len(sent[0]['students']) == picked and sent[0]['due'].endswith('+08:00'), f'the assignment sent: {sent}')
        p.locator('.task .remove').first.click(); check(not [1 for m, u, x in log if m == 'DELETE'], 'one click deletes an assignment'); p.locator('.task .remove').first.click(); p.wait_for_timeout(300); check([u for m, u, x in log if m == 'DELETE'] == ['dg_tasks?id=eq.t1'], 'the assignment is not deleted')
        p.locator('.teacher-tabs button').nth(5).click(); p.wait_for_selector('.class-set'); p.locator('.unit-switches .toggle').first.click(); p.locator('.class-set > .row .btn').click(); p.wait_for_timeout(300); check([x['p_closed'] for m, u, x in log if 'dg_class_set' in u] == [['organic', 'matter']], 'closed units are not saved')
        # a person without a teacher code, and one with it
        q = sign(b, w, h, classes=False, mine={'teacher': False, 'student': True, 'class': '10-1', 'goal': 500, 'solved': 1, 'closed': [], 'tasks': []}); go(q, 'teacher', 'form'); check(q.locator('.teacher').count() == 0 and q.locator('input[name=code]').count() == 1, 'a student gets into the teacher page'); fits(q, tag + ' code'); go(q, 'home'); check(q.locator('.for-teacher').count() == 0, 'a student sees the teacher button')
        # the student: a late assignment with a lock closes other topics, a closed unit is closed
        mine = {'teacher': False, 'student': True, 'class': '10-1', 'goal': 500, 'solved': 41, 'closed': ['organic'], 'tasks': TASKS}; q = sign(b, w, h, mine=mine); go(q, 'home'); check(q.locator('.homework article').count() == 2, 'assignments on the home page'); check('balance' in q.locator('.hero .btn').first.get_attribute('href'), 'the home page does not lead to the assignment'); fits(q, tag + ' homework')
        go(q, 'lesson-atom'); check(q.locator('.locked').count() == 1, 'a locked topic opens'); fits(q, tag + ' locked'); q.locator('.locked .btn').first.click(); q.wait_for_selector('.lesson'); check(q.url.endswith('lesson-balance'), 'the locked page does not lead to the assignment'); go(q, 'practice-moles'); check(q.locator('.practice').count() == 1, 'an assigned topic is locked'); go(q, 'chem'); check(q.locator('.shut-mark').count() == 3, f"locks on the road: {q.locator('.shut-mark').count()}"); fits(q, tag + ' road with locks')
        q = sign(b, w, h, mine={**mine, 'tasks': [TASKS[0]]}); go(q, 'lesson-atom'); check(q.locator('.lesson').count() == 1, 'an assignment that is not late locks'); go(q, 'lesson-naming'); check(q.locator('.locked').count() == 1, 'a closed unit opens')
    for w in (905, 1000, 1262, 1345):       # the menu with both numbers and the teacher button
        q = sign(b, w, 800); go(q, 'home'); q.evaluate("document.querySelectorAll('.item').forEach((e, i) => { if (i === 3 || i === 4) e.insertAdjacentHTML('beforeend', '<b class=count>12</b>'); })"); fits(q, f'menu {w}')
    b.close()
print('\n'.join(dict.fromkeys(bad)) or 'all fine'); sys.exit(bool(bad))
