-- Дасгал: accounts, progress, answers, class goal. All names start with dg_ so they can live beside the points app.
-- Test on a local database first: python3 tests/server.py
create schema if not exists private;

create table public.dg_classes (
  id text primary key check (id ~ '^[0-9A-Za-z-]{1,20}$'),        -- '10-1'
  teacher uuid references auth.users on delete set null,          -- only this teacher sees the class
  code text not null unique check (code ~ '^[A-Z0-9]{6,12}$'),    -- students join with it
  code_open boolean not null default true,                         -- false: nobody new can join
  goal int not null default 500 check (goal between 1 and 100000)
);
create table public.dg_students (
  id uuid primary key references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  class text not null references public.dg_classes on update cascade,
  created_at timestamptz not null default now()
);
create index dg_students_class on public.dg_students (class);
create index dg_classes_teacher on public.dg_classes (teacher);
-- the whole progress of a student as one document (js/brain/progress.js describes it)
create table public.dg_progress (
  student uuid primary key references public.dg_students on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) < 200000),
  updated_at timestamptz not null default now()
);
-- every answer, for the class goal and for the teacher
create table public.dg_answers (
  id uuid primary key,
  student uuid not null references public.dg_students on delete cascade,
  topic text not null check (topic ~ '^[a-z]{1,30}$'),
  kind text not null check (kind ~ '^[a-z0-9]{1,30}$'),
  seed int not null,
  correct boolean not null,
  mistake text check (mistake ~ '^[a-z0-9]{1,30}$'),
  at timestamptz not null default now()
);
create index dg_answers_student_at on public.dg_answers (student, at);
create table private.dg_resets (hash text primary key, student uuid not null references public.dg_students on delete cascade, until timestamptz not null);
create index dg_resets_student on private.dg_resets (student);

-- a wrong clock on a student's device must not count for the future
create function private.dg_clock() returns trigger language plpgsql set search_path = '' as
$$ begin new.at := least(new.at, now()); return new; end $$;
create trigger dg_answers_clock before insert on public.dg_answers for each row execute function private.dg_clock();
create function private.dg_touch() returns trigger language plpgsql set search_path = '' as
$$ begin new.updated_at := now(); return new; end $$;
create trigger dg_progress_touch before insert or update on public.dg_progress for each row execute function private.dg_touch();

-- who may do what
alter table public.dg_classes enable row level security;
alter table public.dg_students enable row level security;
alter table public.dg_progress enable row level security;
alter table public.dg_answers enable row level security;
alter table private.dg_resets enable row level security;
revoke all on public.dg_classes, public.dg_students, public.dg_progress, public.dg_answers from anon, authenticated;
grant select on public.dg_students, public.dg_answers to authenticated;
grant select, insert, update on public.dg_progress to authenticated;
grant insert on public.dg_answers to authenticated;
grant all on public.dg_classes, public.dg_students, public.dg_progress, public.dg_answers to service_role;

create function private.dg_teaches(p_student uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.dg_students s join public.dg_classes c on c.id = s.class where s.id = p_student and c.teacher = (select auth.uid())) $$;
grant usage on schema private to authenticated;
revoke all on function private.dg_teaches(uuid) from public;
grant execute on function private.dg_teaches(uuid) to authenticated;

create policy "student or teacher reads" on public.dg_students for select to authenticated using (id = (select auth.uid()) or private.dg_teaches(id));
create policy "student or teacher reads" on public.dg_progress for select to authenticated using (student = (select auth.uid()) or private.dg_teaches(student));
create policy "student adds" on public.dg_progress for insert to authenticated with check (student = (select auth.uid()));
create policy "student changes" on public.dg_progress for update to authenticated using (student = (select auth.uid())) with check (student = (select auth.uid()));
create policy "student or teacher reads" on public.dg_answers for select to authenticated using (student = (select auth.uid()) or private.dg_teaches(student));
create policy "student adds" on public.dg_answers for insert to authenticated with check (student = (select auth.uid()));

-- the class goal: right answers since Monday, for the student's own class. Only a total, never who did how much.
create function public.dg_class_goal() returns json language sql stable security definer set search_path = '' as $$
  select json_build_object('class', c.id, 'goal', c.goal, 'solved', (
    select count(*) from public.dg_answers a join public.dg_students s on s.id = a.student
    where s.class = c.id and a.correct and a.at >= date_trunc('week', now() at time zone 'Asia/Ulaanbaatar') at time zone 'Asia/Ulaanbaatar'))
  from public.dg_classes c join public.dg_students me on me.class = c.id where me.id = (select auth.uid()) $$;

-- for the teacher: one row per student of a class
create function public.dg_class_report(p_class text, p_since timestamptz default now() - interval '7 days')
returns table (name text, solved bigint, correct bigint, done_topics bigint, main_mistake text, last_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select s.name, count(a.id), count(a.id) filter (where a.correct),
    (select count(*) from public.dg_progress p, jsonb_each(coalesce(p.state->'topics', '{}')) t where p.student = s.id and (t.value->>'done') = 'true'),
    mode() within group (order by a.topic || '-' || a.mistake) filter (where a.mistake is not null), max(a.at)
  from public.dg_students s join public.dg_classes c on c.id = s.class left join public.dg_answers a on a.student = s.id and a.at >= p_since
  where s.class = p_class and c.teacher = (select auth.uid()) group by s.id, s.name order by s.name $$;
revoke all on function public.dg_class_goal(), public.dg_class_report(text, timestamptz) from public, anon;
grant execute on function public.dg_class_goal(), public.dg_class_report(text, timestamptz) to authenticated;

-- a one-time code for a forgotten password, good for 2 days. Run in the SQL editor: select private.dg_new_reset('student@mail');
create function private.dg_hash(p_code text) returns text language sql immutable set search_path = '' as
$$ select encode(sha256(convert_to('dasgal:' || upper(regexp_replace(p_code, '[^A-Za-z0-9]', '', 'g')), 'UTF8')), 'hex') $$;
create function private.dg_new_reset(p_email text) returns text language plpgsql security definer set search_path = '' as $$
declare who uuid; new_code text := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10));
begin
  select s.id into who from public.dg_students s join auth.users u on u.id = s.id where lower(u.email) = lower(trim(p_email));
  if who is null then raise exception 'no student with this email'; end if;
  delete from private.dg_resets where student = who;
  insert into private.dg_resets values (private.dg_hash(new_code), who, now() + interval '2 days');
  return new_code;
end $$;
-- used only by server/account.ts: takes the code away and says whose it was
create function public.dg_use_reset(p_code text, p_email text) returns uuid language sql security definer set search_path = '' as $$
  delete from private.dg_resets r using auth.users u where r.hash = private.dg_hash(p_code) and r.until > now() and u.id = r.student and lower(u.email) = lower(p_email) returning r.student $$;
revoke all on function private.dg_hash(text), private.dg_new_reset(text), public.dg_use_reset(text, text) from public, anon, authenticated;
grant execute on function public.dg_use_reset(text, text) to service_role;
