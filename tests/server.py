# python3 tests/server.py      tries server/schema.sql on a throwaway local database (needs PostgreSQL)
import glob, os, shutil, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); BIN = sorted(glob.glob('/usr/lib/postgresql/*/bin'))[-1]
d = tempfile.mkdtemp(prefix='dgdb'); shutil.chown(d, 'postgres'); as_pg = lambda c: ['runuser', '-u', 'postgres', '--'] + c
run = lambda c, **k: subprocess.run(as_pg(c), capture_output=True, text=True, cwd='/tmp', **k)
def sql(text, who=None):
    pre = f"set role authenticated; set test.uid = '{who}';\n" if who else ''
    r = run([BIN + '/psql', '-h', d, '-X', '-qAt', '-v', 'ON_ERROR_STOP=1', 'postgres'], input=pre + text); return r.stdout.strip() if r.returncode == 0 else 'ERROR ' + r.stderr.strip()
A, B, C, T = [f'00000000-0000-0000-0000-00000000000{i}' for i in range(1, 5)]
bad = []
def same(got, want, what):
    if (want == 'ERROR' and got.startswith('ERROR')) or got == want: return
    bad.append(f'{what}: got {got!r}, wanted {want!r}')
try:
    run([BIN + '/initdb', '-D', d + '/data', '-A', 'trust'], check=True)
    run([BIN + '/pg_ctl', '-D', d + '/data', '-w', '-l', d + '/log', '-o', f"-k {d} -c listen_addresses=''", 'start'], check=True)
    same(sql('''create role anon; create role authenticated; create role service_role; create schema auth; grant usage on schema auth to public;
      create table auth.users (id uuid primary key, email text); create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;'''), '', 'stand-in for Supabase')
    same(sql(open(HERE + '/../server/schema.sql').read()), '', 'schema.sql')
    same(sql(f'''insert into auth.users values ('{A}','a@x.mn'),('{B}','b@x.mn'),('{C}','c@x.mn'),('{T}','t@x.mn');
      insert into dg_classes values ('10-1','{T}','AAA2222'),('11-1',null,'BBB3333');
      insert into dg_students (id,name,class) values ('{A}','A','10-1'),('{B}','B','10-1'),('{C}','C','11-1');'''), '', 'sample class')
    ans = lambda who, right, at='now()', m='null': f"insert into dg_answers values (gen_random_uuid(),'{who}','conc','prepare',7,{right},{m},{at});"
    same(sql(ans(A, 'true') + ans(A, 'true', "now() + interval '9 days'") + ans(A, 'false', m="'cm3'") + ans(A, 'true', "now() - interval '9 days'"), A), '', 'student saves answers')
    same(sql(ans(C, 'true'), C), '', 'other class saves answers')
    same(sql(ans(B, 'true'), A), 'ERROR', 'student writes answers as a classmate')
    save = lambda who, n: f"insert into dg_progress (student,state) values ('{who}','{{\"topics\":{{\"conc\":{{\"done\":true}}}},\"n\":{n}}}') on conflict (student) do update set state = excluded.state;"
    same(sql(save(A, 1) + save(A, 2) + "select state->>'n' from dg_progress;", A), '2', 'student saves progress twice')
    same(sql(save(B, 1), A), 'ERROR', 'student overwrites a classmate')
    same(sql('select count(*) from dg_progress; select count(*) from dg_answers; select count(*) from dg_students;', B), '0\n0\n1', 'student reads classmates')
    same(sql('select * from dg_classes;', A), 'ERROR', 'student reads class codes')
    same(sql(f"update dg_students set class = '11-1' where id = '{A}';", A), 'ERROR', 'student changes class')
    same(sql("select dg_class_goal();", B), '{"class" : "10-1", "goal" : 500, "solved" : 2}', 'class goal')
    same(sql("select name, solved, correct, done_topics, main_mistake from dg_class_report('10-1');", T), 'A|3|2|1|conc-cm3\nB|0|0|0|', 'teacher sees the class')
    same(sql("select count(*) from dg_class_report('10-1');", A) + sql("select count(*) from dg_class_report('11-1');", T), '00', 'report for the wrong person')
    same(sql("select private.dg_new_reset('a@x.mn');", A), 'ERROR', 'student makes a reset code')
    same(sql("select dg_use_reset('X','a@x.mn');", A), 'ERROR', 'student uses the reset function directly')
    code = sql("select private.dg_new_reset('A@x.mn');")
    same(sql(f"select dg_use_reset('{code}','b@x.mn');"), '', 'reset code of someone else')
    same(sql(f"select dg_use_reset('{code}','a@x.mn');"), A, 'reset code'); same(sql(f"select dg_use_reset('{code}','a@x.mn');"), '', 'reset code used twice')
    same(sql("set role anon; select count(*) from dg_students;"), 'ERROR', 'not signed in')
    same(sql(f"delete from auth.users where id = '{A}'; select count(*) from dg_answers where student = '{A}';"), '0', 'deleted account leaves nothing')
finally:
    run([BIN + '/pg_ctl', '-D', d + '/data', '-m', 'immediate', 'stop']); shutil.rmtree(d, ignore_errors=True)
print('\n'.join(bad) or 'all fine'); sys.exit(bool(bad))
