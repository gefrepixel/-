-- Apply once to the existing GeFRe project after profiles has been installed.
-- No change to auth, profiles or existing data. Rerunning stops at CREATE TABLE.
begin;
create table public.gefre_trig_text (
 id smallint primary key check (id=1),
 revision integer not null default 0 check(revision>=0),
 content jsonb not null default '{}'::jsonb
   check(jsonb_typeof(content)='object' and octet_length(content::text)<=1000000)
);
insert into public.gefre_trig_text(id) values (1);
alter table public.gefre_trig_text enable row level security;
revoke all on public.gefre_trig_text from public, anon, authenticated;
grant select on public.gefre_trig_text to anon, authenticated;
grant update(content) on public.gefre_trig_text to authenticated;
create policy trig_read on public.gefre_trig_text for select to anon,authenticated using (true);
create policy trig_admin on public.gefre_trig_text for update to authenticated
 using (exists(select 1 from public.profiles where id=(select auth.uid()) and role='admin'))
 with check (exists(select 1 from public.profiles where id=(select auth.uid()) and role='admin'));
create function public.gefre_trig_check() returns trigger
 language plpgsql security invoker set search_path='' as $fn$
begin
 if exists (
   select 1 from jsonb_each(new.content) as pair(k,v)
   where k !~ '^([1-9]|[1-3][0-9]|4[0-3])[.](title|p[0-9]{1,2})$'
    or jsonb_typeof(v)<>'string' or length(v #>> '{}')>8000
    or (k like '%.title' and (v #>> '{}') !~ '[^[:space:]]')
 ) then raise exception 'Invalid trig text'; end if;
 new.revision:=old.revision+1;
 return new;
end $fn$;
revoke all on function public.gefre_trig_check() from public,anon,authenticated;
create trigger gefre_trig_validate before update on public.gefre_trig_text
 for each row execute function public.gefre_trig_check();
notify pgrst, 'reload schema';
commit;
select id, revision from public.gefre_trig_text;
