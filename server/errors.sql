-- Errors of the site, stored by themselves. Run after schema.sql.
-- The site calls dg_report_error; nobody can read the table through the site. The same error is one row with a count.
-- To see what is open:   select id, kind, times, cardinality(people) as people, versions, place, message, files, note, last_at from private.dg_errors where state = 'new' order by last_at desc;
-- When it is fixed:      update private.dg_errors set state = 'fixed', answer = 'what was wrong', fixed_in = '0.12.1' where id = 1;
create table private.dg_errors (
  id bigint generated always as identity primary key,
  print text not null,                                             -- the same for the same error
  kind text not null check (kind in ('error', 'file', 'slow', 'note')),   -- broken code, a file that did not load, a page that did not open, a student wrote something
  message text not null, files text not null,                      -- which files to open
  place text not null, steps text not null, device text not null, note text not null,   -- of the latest one
  versions text[] not null, people uuid[] not null default '{}',   -- accounts that met it, empty without an account
  times int not null default 1,
  first_at timestamptz not null default now(), last_at timestamptz not null default now(),
  state text not null default 'new' check (state in ('new', 'fixed', 'ignored')), answer text, fixed_in text
);
create index dg_errors_print on private.dg_errors (print);
create index dg_errors_first on private.dg_errors (first_at);
alter table private.dg_errors enable row level security;
revoke all on private.dg_errors from public, anon, authenticated;

-- p: { kind, message, files, place, steps, device, note, version, times }. Everything is cut to size; at most 100 new rows an hour
create function public.dg_report_error(p jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare
  k text := p->>'kind'; v text := left(coalesce(p->>'version', '?'), 20); who uuid := auth.uid(); hit bigint;
  msg text := left(coalesce(p->>'message', ''), 300); f text := left(coalesce(p->>'files', ''), 300); pl text := left(coalesce(p->>'place', ''), 120);
  st text := left(coalesce(p->>'steps', ''), 900); dev text := left(coalesce(p->>'device', ''), 220); nt text := left(coalesce(p->>'note', ''), 600);
  n int := case when p->>'times' ~ '^[0-9]{1,3}$' then greatest(1, (p->>'times')::int) else 1 end;
  pr text;
begin
  if k is null or k not in ('error', 'file', 'slow', 'note') or octet_length(p::text) > 9000 then return; end if;
  pr := md5(case when k = 'note' then concat_ws('|', k, pl, nt, who) else concat_ws('|', k, msg, f) end);
  -- a fixed error that comes from a version before the fix is not a new one
  select id into hit from private.dg_errors where print = pr and (state <> 'fixed' or v = any(versions)) order by (state = 'new') desc, id desc limit 1 for update;
  if hit is not null then
    update private.dg_errors set times = times + n, last_at = now(), place = pl, steps = st, device = dev,
      people = case when who is null or who = any(people) or cardinality(people) >= 200 then people else people || who end,
      versions = case when v = any(versions) or cardinality(versions) >= 30 then versions else versions || v end
    where id = hit;
    return;
  end if;
  if (select count(*) from private.dg_errors where first_at > now() - interval '1 hour') >= 100 then return; end if;
  insert into private.dg_errors (print, kind, message, files, place, steps, device, note, versions, people, times)
  values (pr, k, msg, f, pl, st, dev, nt, array[v], case when who is null then '{}'::uuid[] else array[who] end, n);
end $$;
revoke all on function public.dg_report_error(jsonb) from public;
grant execute on function public.dg_report_error(jsonb) to anon, authenticated;
