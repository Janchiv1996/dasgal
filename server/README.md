# Server

Supabase project `shine-mongol-dasgal` (twoyuuyoxitmdefoqwmv, Tokyo, free plan), students only. Switched on 24 Dec 2026.
Teachers' projects (shine-mongol-onoo) are separate; never mix them.

- Tables and rules: schema.sql, tried on a local database by `python3 tests/server.py`. A change is a new migration on the project and the same change in schema.sql.
- Teachers, assignments, closed units, the numbers of the teacher page: teacher.sql (after schema.sql), tried by the same test.
- Errors of the site: errors.sql (after schema.sql). They come by themselves; how to read and close them is written at its top.
- Making accounts, new passwords: account.ts, deployed as the edge function `dasgal-account` with JWT check off.
- The app's side: js/core/config.js (address, public key), js/data/online.js.
- A free database sleeps after a week without use: .github/workflows/awake.yml asks it something twice a week.

In the SQL editor of the project:

- Class codes: `select id, code, code_open from dg_classes;`   Close a class: `update dg_classes set code_open = false where id = '10-1';`
- New teacher: `select private.dg_new_teacher_code('{9-1,10-1}');` gives a code, good once, for 30 days. The person signs in on the site, opens `#teacher` and types it. Each class has one teacher: the last code wins.
- New class: `insert into dg_classes (id, code, goal) values ('12-1', 'ABC2345', 500);`   Goal: `update dg_classes set goal = 800 where id = '10-1';`
- Forgotten password: `select private.dg_new_reset('student@mail');` gives a code for 2 days.
- Who did what this week: `select s.class, s.name, count(a.id) answers, count(a.id) filter (where a.correct) correct from dg_students s left join dg_answers a on a.student = s.id and a.at > now() - interval '7 days' group by 1, 2 order by 1, 2;`

Never write class codes, names or emails in this repository: it is public.
