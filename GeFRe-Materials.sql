-- GeFRe v47. Run ONCE in the existing Supabase SQL editor; does not modify old tables.
-- Authentication derives exclusively from the trusted profile / app_metadata.
begin;
create table public.gefre_materials (
 id text primary key check (id ~ '^[a-z0-9][a-z0-9._-]{0,95}$'),
 revision integer not null check (revision>0),
 body jsonb not null check (jsonb_typeof(body)='object' and body->>'id'=id and body->>'format'='gefre-material' and body->>'version'='1' and jsonb_typeof(body->'path')='array' and jsonb_typeof(body->'blocks')='array' and octet_length(body::text)<=6600000),
 updated_at timestamptz not null default now()
);
create table public.gefre_material_drafts (
 id text primary key check (id ~ '^[a-z0-9][a-z0-9._-]{0,95}$'),
 revision integer not null check (revision>0),
 body jsonb not null check (jsonb_typeof(body)='object' and body->>'id'=id and body->>'format'='gefre-material' and body->>'version'='1' and jsonb_typeof(body->'path')='array' and jsonb_typeof(body->'blocks')='array' and octet_length(body::text)<=6600000),
 updated_at timestamptz not null default now()
);
create table public.gefre_material_history (
 id text not null, revision integer not null, body jsonb not null,
 updated_at timestamptz not null,
 primary key(id,revision)
);
create sequence public.gefre_draft_revision_seq as integer;
revoke all on sequence public.gefre_draft_revision_seq from public,anon,authenticated;
grant usage on sequence public.gefre_draft_revision_seq to authenticated;
alter table public.gefre_materials enable row level security;
alter table public.gefre_material_drafts enable row level security;
alter table public.gefre_material_history enable row level security;
revoke all on public.gefre_materials, public.gefre_material_drafts, public.gefre_material_history from public,anon,authenticated;
grant select on public.gefre_materials to anon,authenticated;
grant insert,update on public.gefre_materials to authenticated;
grant select,insert,update,delete on public.gefre_material_drafts to authenticated;
grant select,insert on public.gefre_material_history to authenticated;
create function public.gefre_material_admin() returns boolean
 language sql stable security invoker set search_path='' as $$
 select auth.uid() is not null and (
   (auth.jwt()->'app_metadata'->>'role'='admin') is true or
   exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin')
 );
$$;
revoke all on function public.gefre_material_admin() from public,anon,authenticated;
grant execute on function public.gefre_material_admin() to authenticated;
create policy material_public_read on public.gefre_materials for select to anon,authenticated using(true);
create policy material_admin_insert on public.gefre_materials for insert to authenticated with check(public.gefre_material_admin());
create policy material_admin_update on public.gefre_materials for update to authenticated using(public.gefre_material_admin()) with check(public.gefre_material_admin());
create policy draft_admin on public.gefre_material_drafts for all to authenticated using(public.gefre_material_admin()) with check(public.gefre_material_admin());
create policy history_admin_read on public.gefre_material_history for select to authenticated using(public.gefre_material_admin());
create policy history_admin_insert on public.gefre_material_history for insert to authenticated with check(public.gefre_material_admin());
-- All writes use optimistic revision checks; no service key or security definer.
create function public.gefre_save_draft(p_body jsonb,p_expected integer) returns integer
 language plpgsql security invoker set search_path='' as $$
 declare key text:=p_body->>'id'; latest integer; rev integer;
 begin
   if not public.gefre_material_admin() then raise exception 'Admin required'; end if;
   if key is null or p_expected is null or p_expected<0 then raise exception 'Invalid material'; end if;
   perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(key,0));
   select revision into latest from public.gefre_material_drafts where id=key for update;
   if coalesce(latest,0)<>p_expected then raise exception 'Draft revision changed; reload the editor.'; end if;
   rev:=pg_catalog.nextval('public.gefre_draft_revision_seq'::regclass);
   insert into public.gefre_material_drafts(id,revision,body,updated_at) values(key,rev,p_body,now())
    on conflict(id) do update set revision=excluded.revision,body=excluded.body,updated_at=excluded.updated_at;
   return rev;
 end;
 $$;
create function public.gefre_publish_draft(p_id text,p_expected integer) returns integer
 language plpgsql security invoker set search_path='' as $$
 declare d public.gefre_material_drafts%rowtype; o public.gefre_materials%rowtype; rev integer;
 begin
   if not public.gefre_material_admin() then raise exception 'Admin required'; end if;
   if p_id is null or p_expected is null then raise exception 'Invalid material'; end if;
   perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_id,0));
   select * into d from public.gefre_material_drafts where id=p_id for update;
   if not found or d.revision<>p_expected then raise exception 'Draft revision changed; reload the editor.'; end if;
   select * into o from public.gefre_materials where id=p_id for update;
   if found then
     insert into public.gefre_material_history(id,revision,body,updated_at) values(o.id,o.revision,o.body,o.updated_at);
     rev:=o.revision+1;
   else rev:=1;
   end if;
   insert into public.gefre_materials(id,revision,body,updated_at) values(d.id,rev,d.body,now())
    on conflict(id) do update set revision=excluded.revision,body=excluded.body,updated_at=excluded.updated_at;
   delete from public.gefre_material_drafts where id=p_id;
   return rev;
 end;
 $$;
revoke all on function public.gefre_save_draft(jsonb,integer),public.gefre_publish_draft(text,integer) from public,anon,authenticated;
grant execute on function public.gefre_save_draft(jsonb,integer),public.gefre_publish_draft(text,integer) to authenticated;
notify pgrst,'reload schema';
commit;
select 'GeFRe materials ready' as status;
