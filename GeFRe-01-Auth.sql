-- GeFRe Academy | only for a fresh Supabase project
-- Stop if a table of the same name exists. No existing tables are replaced.
begin;
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 role text not null default 'user' check (role in ('user','teacher','admin')),
 created_at timestamptz not null default now()
);
create table public.categories (
 name text primary key check (length(btrim(name)) between 1 and 40),
 created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
revoke all on public.profiles, public.categories from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.profiles to authenticated;
grant select on public.categories to anon, authenticated;
grant insert(name), delete on public.categories to authenticated;
create policy profile_owner_read on public.profiles for select to authenticated
 using (id=(select auth.uid()));
create policy category_read on public.categories for select to anon, authenticated using (true);
create policy category_admin_insert on public.categories for insert to authenticated
 with check (exists (select 1 from public.profiles where id=(select auth.uid()) and role='admin'));
create policy category_admin_delete on public.categories for delete to authenticated
 using (exists (select 1 from public.profiles where id=(select auth.uid()) and role='admin'));

create function public.gefre_new_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
 insert into public.profiles(id,role) values(new.id,'user') on conflict(id) do nothing;
 return new;
end;
$$;
revoke all on function public.gefre_new_profile() from public, anon, authenticated;
create trigger gefre_after_signup after insert on auth.users
 for each row execute function public.gefre_new_profile();
insert into public.profiles(id,role) select id,'user' from auth.users on conflict(id) do nothing;
commit;
select 'GeFRe Auth ready' as status, count(*) as profile_count from public.profiles;
