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
    # errors of the site: the same one is counted, nobody can read them, a fixed one comes back only from a newer version
    same(sql(open(HERE + '/../server/errors.sql').read()), '', 'errors.sql')
    err = lambda v, m='x is undefined', k='error', note='': f"select dg_report_error('{{\"kind\":\"{k}\",\"message\":\"{m}\",\"files\":\"js/a.js:1\",\"place\":\"#practice-conc\",\"version\":\"{v}\",\"note\":\"{note}\"}}');"
    same(sql('set role anon;' + err('1')), '', 'an error without an account'); same(sql(err('1') + err('2'), A), '', 'a student meets the same error'); same(sql(err('2', 'other') + err('2', k='bad') + err('2', '', 'note', 'help'), B), '', 'other errors')
    rows = "select kind, times, cardinality(people), array_to_string(versions, ','), state from private.dg_errors order by id;"
    same(sql(rows), 'error|3|1|1,2|new\nerror|1|1|2|new\nnote|1|1|2|new', 'errors are counted')
    same(sql(rows, A), 'ERROR', 'a student reads the errors'); same(sql('set role anon;' + rows), 'ERROR', 'anybody reads the errors')
    sql("update private.dg_errors set state = 'fixed', fixed_in = '3' where id = 1;"); sql(err('2'), A); same(sql("select times, state from private.dg_errors where print = (select print from private.dg_errors where id = 1);"), '4|fixed', 'an old version after the fix'); sql(err('3'), A); same(sql("select state from private.dg_errors order by id desc limit 1;"), 'new', 'the error is back')
    sql("select dg_report_error(jsonb_build_object('kind', 'error', 'message', 'm' || i)) from generate_series(1, 300) i;", A); same(sql('select count(*) from private.dg_errors;'), '100', 'a flood of errors')
    code = sql("select private.dg_new_reset('A@x.mn');")
    same(sql(f"select dg_use_reset('{code}','b@x.mn');"), '', 'reset code of someone else')
    same(sql(f"select dg_use_reset('{code}','a@x.mn');"), A, 'reset code'); same(sql(f"select dg_use_reset('{code}','a@x.mn');"), '', 'reset code used twice')
    same(sql("set role anon; select count(*) from dg_students;"), 'ERROR', 'not signed in')
    # teachers: a one-time code, only the own class, assignments, closed units
    same(sql(open(HERE + '/../server/teacher.sql').read()), '', 'teacher.sql')
    same(sql("select private.dg_new_teacher_code('{10-1}');", A), 'ERROR', 'student makes a teacher code')
    tc = sql("select private.dg_new_teacher_code('{10-1}');"); same(sql("select dg_become_teacher('WRONG','T');", T), 'f', 'wrong teacher code')
    same(sql("select dg_teacher_classes();", T), '[]', 'not a teacher yet'); same(sql(f"select dg_become_teacher('{tc.lower()}','Багш Т');", T), 't', 'teacher code'); same(sql(f"select dg_become_teacher('{tc}','B');", B), 'f', 'teacher code used twice')
    same(sql("select c->>'id', c->>'students' from json_array_elements(dg_teacher_classes()) c;", T), '10-1|2', 'the classes of the teacher'); same(sql("select dg_teacher_classes();", A), '[]', 'student asks for classes')
    look = lambda path, who, cls='10-1', days=7: sql(f"select dg_teacher_data('{cls}', {days}){path};", who)
    same(look("->'students'->0->>'solved'", T) + look("->'students'->0->>'correct'", T) + look("->'students'->0->'topics'->'conc'->>'done'", T), '32true', 'numbers of a student'); same(look("->'students'->0->>'solved'", T, days=0), '4', 'all days')
    same(look("->'mistakes'->0->>'mistake'", T) + look("->'mistakes'->0->>'students'", T), 'cm31', 'mistakes of the class')
    same(look("->>'students'", A) + look("->>'students'", T, '11-1') + look("->>'days'", A), '[][][]', 'the numbers for the wrong person')
    task = lambda cls, extra='': f"insert into dg_tasks (class, topics, target, due{', students' if extra else ''}) values ('{cls}', '{{moles,conc}}', 80, now() + interval '3 days'{extra});"
    same(sql(task('10-1'), T), '', 'teacher gives an assignment'); same(sql(task('10-1', f", '{{{B}}}'"), T), '', 'an assignment for one student'); same(sql(task('11-1'), T), 'ERROR', 'assignment for another class'); same(sql(task('10-1'), A), 'ERROR', 'student gives an assignment')
    count = lambda who: sql("select json_array_length(dg_my_class()->'tasks');", who)
    same(count(A) + count(B) + count(C), '120', 'who sees which assignment'); same(sql('select count(*) from dg_tasks;', A) + sql('select count(*) from dg_tasks;', T), '02', 'the assignment table')
    same(sql("insert into dg_tasks (class, topics, due) values ('10-1', '{\"a b\"}', now());", T), 'ERROR', 'a strange topic name')
    same(sql("select dg_class_set('10-1', 700, '{organic}', false);", T) + sql("select dg_class_set('10-1', 1, '{}', true);", A), 'tf', 'class settings'); same(sql("select dg_my_class()->>'goal', dg_my_class()->'closed'->>0, dg_my_class()->>'teacher';", A), '700|organic|false', 'the student sees goal and closed units')
    same(sql(f"select length(dg_teacher_reset('{A}'));", T), '10', 'reset code from the teacher'); same(sql(f"select dg_teacher_reset('{C}');", T), 'ERROR', 'reset code for another class'); same(sql(f"select dg_teacher_reset('{B}');", A), 'ERROR', 'reset code from a student')
    same(sql("select dg_my_class()->>'teacher', dg_my_class()->>'student', dg_my_class()->>'class';", T), 'true|false|', 'a teacher who is no student'); same(sql('select count(*) from dg_teachers;', A), '0', 'student looks at teachers')
    same(sql("set role anon; select dg_my_class();"), 'ERROR', 'not signed in: my class')
    same(sql(f"delete from auth.users where id = '{A}'; select count(*) from dg_answers where student = '{A}';"), '0', 'deleted account leaves nothing')
finally:
    run([BIN + '/pg_ctl', '-D', d + '/data', '-m', 'immediate', 'stop']); shutil.rmtree(d, ignore_errors=True)
print('\n'.join(bad) or 'all fine'); sys.exit(bool(bad))
