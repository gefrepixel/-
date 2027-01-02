-- Run once in the existing GeFRe Supabase project after GeFRe-Materials.sql.
begin;
create table if not exists public.gefre_catalogue (
 id integer primary key check (id=1),
 revision integer not null default 0,
 body jsonb not null default '{"version":1,"folders":[],"overrides":{}}'::jsonb,
 check (jsonb_typeof(body)='object' and body->>'version'='1' and jsonb_typeof(body->'folders')='array' and jsonb_typeof(body->'overrides')='object' and octet_length(body::text)<=524288)
);
insert into public.gefre_catalogue (id) values (1) on conflict do nothing;
alter table public.gefre_catalogue enable row level security;
revoke all on public.gefre_catalogue from anon,authenticated;
grant select on public.gefre_catalogue to anon,authenticated;
grant update on public.gefre_catalogue to authenticated;
drop policy if exists catalogue_read on public.gefre_catalogue;
create policy catalogue_read on public.gefre_catalogue for select to anon,authenticated using (true);
drop policy if exists catalogue_admin on public.gefre_catalogue;
create policy catalogue_admin on public.gefre_catalogue for update to authenticated using (public.gefre_material_admin()) with check(public.gefre_material_admin());
create or replace function public.gefre_save_catalogue(p_body jsonb,p_expected integer) returns integer
language plpgsql security invoker set search_path='' as $$
declare r integer;
begin
 if not public.gefre_material_admin() then raise exception 'Admin required'; end if;
 update public.gefre_catalogue set body=p_body,revision=revision+1 where id=1 and revision=p_expected returning revision into r;
 if r is null then raise exception 'Catalogue revision conflict'; end if;
 return r;
end $$;
revoke all on function public.gefre_save_catalogue(jsonb,integer) from public,anon;
grant execute on function public.gefre_save_catalogue(jsonb,integer) to authenticated;
notify pgrst,'reload schema';
commit;
select 'GEFRE catalogue v2.2 ready' as status;
