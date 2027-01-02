-- GeFRe 1.10 — run in Supabase SQL Editor ONCE, after GeFRe-Materials.sql.
-- Keeps all existing content and history; deletion occurs only when an admin requests it.
begin;
grant delete on public.gefre_materials to authenticated;
drop policy if exists material_admin_delete on public.gefre_materials;
create policy material_admin_delete on public.gefre_materials
 for delete to authenticated using(public.gefre_material_admin());

create or replace function public.gefre_delete_published(p_id text,p_expected integer)
returns void language plpgsql security invoker set search_path='' as $$
declare old public.gefre_materials%rowtype;
begin
 if not public.gefre_material_admin() then raise exception 'Admin required'; end if;
 if p_id is null or p_expected is null or p_expected<1 then raise exception 'Invalid revision'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_id,0));
 select * into old from public.gefre_materials where id=p_id for update;
 if not found or old.revision<>p_expected then raise exception 'Published revision changed; refresh the list.'; end if;
 insert into public.gefre_material_history(id,revision,body,updated_at)
 values(old.id,old.revision,old.body,old.updated_at);
 delete from public.gefre_materials where id=p_id and revision=p_expected;
end;
$$;
revoke all on function public.gefre_delete_published(text,integer) from public,anon,authenticated;
grant execute on function public.gefre_delete_published(text,integer) to authenticated;

-- Archive metadata only; the body is fetched on demand through existing admin-only RLS.
create or replace function public.gefre_list_deleted_materials()
returns table(id text,revision integer,title text,number text,updated_at timestamptz)
language plpgsql stable security invoker set search_path='' as $$
begin
 if not public.gefre_material_admin() then raise exception 'Admin required'; end if;
 return query
 select distinct on (h.id) h.id,h.revision,h.body->>'title',h.body->>'number',h.updated_at
 from public.gefre_material_history h
 where not exists(select 1 from public.gefre_materials m where m.id=h.id)
 order by h.id,h.revision desc;
end;
$$;
revoke all on function public.gefre_list_deleted_materials() from public,anon,authenticated;
grant execute on function public.gefre_list_deleted_materials() to authenticated;

-- Preserve increasing publication revision numbers even after a deleted item returns.
create or replace function public.gefre_publish_draft(p_id text,p_expected integer) returns integer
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
 end if;
 select coalesce(max(h.revision),0)+1 into rev from public.gefre_material_history h where h.id=p_id;
 insert into public.gefre_materials(id,revision,body,updated_at) values(d.id,rev,d.body,now())
 on conflict(id) do update set revision=excluded.revision,body=excluded.body,updated_at=excluded.updated_at;
 delete from public.gefre_material_drafts where id=p_id;
 return rev;
end;
$$;
revoke all on function public.gefre_publish_draft(text,integer) from public,anon,authenticated;
grant execute on function public.gefre_publish_draft(text,integer) to authenticated;
notify pgrst,'reload schema';
commit;
select 'GeFRe material management ready' as status;
