-- Teachers: who sees which class, assignments, closed units, the numbers for the teacher page. Runs after schema.sql.
create table public.dg_teachers (
  id uuid primary key references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  created_at timestamptz not null default now()
);
-- a one-time code turns an account into a teacher of these classes
create table private.dg_teacher_codes (hash text primary key, classes text[] not null, until timestamptz not null);
-- units (content/road/) the teacher keeps closed for a class
alter table public.dg_classes add column closed text[] not null default '{}' check (array_to_string(closed, ',') ~ '^([a-z0-9]+(,[a-z0-9]+)*)?$' and cardinality(closed) <= 40);
-- an assignment: these topics to this score by this day.  lock: 'no', 'late' = other topics close when the day has passed, 'now' = they are closed until it is done
create table public.dg_tasks (
  id uuid primary key default gen_random_uuid(),
  class text not null references public.dg_classes on update cascade on delete cascade,
  topics text[] not null check (cardinality(topics) between 1 and 12 and array_to_string(topics, ',') ~ '^[a-z]+(,[a-z]+)*$'),
  target int not null default 80 check (target between 10 and 100),
  due timestamptz not null,
  lock text not null default 'late' check (lock in ('no', 'late', 'now')),
  students uuid[] check (students is null or cardinality(students) between 1 and 200),      -- null: the whole class
  made_at timestamptz not null default now()
);
create index dg_tasks_class on public.dg_tasks (class);

alter table public.dg_teachers enable row level security;
alter table public.dg_tasks enable row level security;
alter table private.dg_teacher_codes enable row level security;
revoke all on public.dg_teachers, public.dg_tasks from anon, authenticated;
grant select on public.dg_teachers to authenticated;
grant select, insert, update, delete on public.dg_tasks to authenticated;
grant all on public.dg_teachers, public.dg_tasks to service_role;

create function private.dg_owns(p_class text) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.dg_classes c join public.dg_teachers t on t.id = c.teacher where c.id = p_class and t.id = (select auth.uid())) $$;
revoke all on function private.dg_owns(text) from public; grant execute on function private.dg_owns(text) to authenticated;
create policy "own row" on public.dg_teachers for select to authenticated using (id = (select auth.uid()));
create policy "teacher of the class" on public.dg_tasks for all to authenticated using ((select private.dg_owns(class))) with check ((select private.dg_owns(class)));

-- for every signed in person: the class, its goal, the assignments and closed units, and whether this is a teacher
create function public.dg_my_class() returns json language sql stable security definer set search_path = '' as $$
  select json_build_object('teacher', exists (select 1 from public.dg_teachers t where t.id = u.id), 'student', me.id is not null, 'class', c.id, 'goal', c.goal, 'closed', coalesce(c.closed, '{}'),
    'solved', (select count(*) from public.dg_answers a join public.dg_students s on s.id = a.student
      where s.class = c.id and a.correct and a.at >= date_trunc('week', now() at time zone 'Asia/Ulaanbaatar') at time zone 'Asia/Ulaanbaatar'),
    'tasks', coalesce((select json_agg(json_build_object('id', t.id, 'topics', t.topics, 'target', t.target, 'due', t.due, 'lock', t.lock) order by t.due)
      from public.dg_tasks t where t.class = c.id and (t.students is null or me.id = any (t.students)) and t.due > now() - interval '90 days'), '[]'))
  from (select auth.uid() as id) u left join public.dg_students me on me.id = u.id left join public.dg_classes c on c.id = me.class $$;

create function public.dg_teacher_classes() returns json language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(json_build_object('id', c.id, 'code', c.code, 'open', c.code_open, 'goal', c.goal, 'closed', c.closed,
    'students', (select count(*) from public.dg_students s where s.class = c.id and not exists (select 1 from public.dg_teachers t where t.id = s.id))) order by length(c.id), c.id), '[]')
  from public.dg_classes c where private.dg_owns(c.id) $$;

-- everything the teacher page shows about one class. p_days: 7, 30 or 0 for all days
create function public.dg_teacher_data(p_class text, p_days int default 7) returns json language sql stable security definer set search_path = '' as $$
  with since as (select case when p_days > 0 then (date_trunc('day', now() at time zone 'Asia/Ulaanbaatar') - make_interval(days => p_days - 1)) at time zone 'Asia/Ulaanbaatar' else '-infinity'::timestamptz end as t0),
  kids as (select s.id, s.name from public.dg_students s where s.class = p_class and private.dg_owns(p_class) and not exists (select 1 from public.dg_teachers t where t.id = s.id)),
  ans as (select a.*, (a.at at time zone 'Asia/Ulaanbaatar')::date as day from public.dg_answers a join kids k on k.id = a.student, since where a.at >= since.t0)
  select json_build_object(
    'students', coalesce((select json_agg(json_build_object('id', k.id, 'name', k.name, 'topics', p.state->'topics', 'place', p.state->'place', 'lessons', p.state->'lessons', 'stickers', p.state->'stickers', 'mistakes', p.state->'mistakes',
        'solved', n.solved, 'correct', n.correct, 'days', n.days, 'last', greatest(l.at, p.updated_at)) order by k.name)
      from kids k left join public.dg_progress p on p.student = k.id
      left join lateral (select count(*) as solved, count(*) filter (where a.correct) as correct, count(distinct a.day) as days from ans a where a.student = k.id) n on true
      left join lateral (select max(a.at) as at from public.dg_answers a where a.student = k.id) l on true), '[]'),
    'days', coalesce((select json_agg(json_build_object('day', d.day, 'solved', d.solved, 'correct', d.correct, 'students', d.students) order by d.day)
      from (select a.day, count(*) as solved, count(*) filter (where a.correct) as correct, count(distinct a.student) as students from ans a group by a.day order by a.day desc limit 60) d), '[]'),
    'mistakes', coalesce((select json_agg(json_build_object('topic', m.topic, 'mistake', m.mistake, 'n', m.n, 'students', m.students))
      from (select a.topic, a.mistake, count(*) as n, count(distinct a.student) as students from ans a where a.mistake is not null group by a.topic, a.mistake order by count(distinct a.student) desc, count(*) desc limit 40) m), '[]'),
    'topics', coalesce((select json_agg(json_build_object('topic', q.topic, 'solved', q.solved, 'correct', q.correct, 'students', q.students))
      from (select a.topic, count(*) as solved, count(*) filter (where a.correct) as correct, count(distinct a.student) as students from ans a group by a.topic) q), '[]'),
    'tasks', coalesce((select json_agg(json_build_object('id', t.id, 'topics', t.topics, 'target', t.target, 'due', t.due, 'lock', t.lock, 'students', t.students) order by t.due desc)
      from public.dg_tasks t where t.class = p_class and private.dg_owns(p_class)), '[]')) $$;

create function public.dg_class_set(p_class text, p_goal int, p_closed text[], p_open boolean) returns boolean language sql security definer set search_path = '' as $$
  with done as (update public.dg_classes c set goal = p_goal, closed = p_closed, code_open = p_open where c.id = p_class and private.dg_owns(p_class) returning 1) select exists (select 1 from done) $$;

-- a code for a student who forgot the password, made by the student's own teacher
create function public.dg_teacher_reset(p_student uuid) returns text language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.dg_students s where s.id = p_student and private.dg_owns(s.class)) then raise exception 'not your student'; end if;
  return private.dg_new_reset((select u.email from auth.users u where u.id = p_student));
end $$;

-- in the SQL editor: select private.dg_new_teacher_code('{9-1,10-1}');   the person signs in, opens #teacher and types it. Good once, for 30 days
create function private.dg_new_teacher_code(p_classes text[]) returns text language plpgsql security definer set search_path = '' as $$
declare new_code text := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
begin insert into private.dg_teacher_codes values (private.dg_hash(new_code), p_classes, now() + interval '30 days'); return new_code; end $$;
create function public.dg_become_teacher(p_code text, p_name text) returns boolean language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); list text[];
begin
  if me is null then return false; end if;
  delete from private.dg_teacher_codes c where c.hash = private.dg_hash(p_code) and c.until > now() returning c.classes into list;
  if list is null then return false; end if;
  insert into public.dg_teachers (id, name) values (me, coalesce(nullif(trim(p_name), ''), 'Багш')) on conflict (id) do nothing;
  update public.dg_classes set teacher = me where id = any (list);
  return true;
end $$;

revoke all on function public.dg_my_class(), public.dg_teacher_classes(), public.dg_teacher_data(text, int), public.dg_class_set(text, int, text[], boolean), public.dg_teacher_reset(uuid), public.dg_become_teacher(text, text) from public, anon;
grant execute on function public.dg_my_class(), public.dg_teacher_classes(), public.dg_teacher_data(text, int), public.dg_class_set(text, int, text[], boolean), public.dg_teacher_reset(uuid), public.dg_become_teacher(text, text) to authenticated;
revoke all on function private.dg_new_teacher_code(text[]) from public, anon, authenticated;
