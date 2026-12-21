-- One-time migration for a TEST project. Requires public.profiles(id,role)
-- with owner SELECT and no client role updates. Nothing here changes existing grants.
begin;
create table public.academy_progress (
 owner uuid primary key references auth.users(id) on delete cascade,
 rev bigint not null check (rev>0),
 payload jsonb not null check(jsonb_typeof(payload)='object' and octet_length(payload::text)<=4000000)
);
create table public.academy_lessons (
 id uuid primary key default gen_random_uuid(),
 owner uuid not null references auth.users(id),
 stage text not null default 'pending' check(stage in ('pending','published','rejected')),
 body jsonb not null check(jsonb_typeof(body)='object' and octet_length(body::text)<=8000000),
 created_at timestamptz default now()
);
create table public.academy_reports (
 id uuid primary key default gen_random_uuid(),
 owner uuid not null references auth.users(id) on delete cascade,
 slide text not null check(length(slide)<=256),
 note text not null check(length(note) between 1 and 800),
 created_at timestamptz default now()
);
alter table public.academy_progress enable row level security;
alter table public.academy_lessons enable row level security;
alter table public.academy_reports enable row level security;
revoke all on public.academy_progress, public.academy_lessons, public.academy_reports from public,anon,authenticated;
grant select, insert, update(rev,payload) on public.academy_progress to authenticated;
grant select(id,body,stage,created_at) on public.academy_lessons to anon;
grant select,insert(owner,body),update(stage) on public.academy_lessons to authenticated;
grant select,insert(owner,slide,note) on public.academy_reports to authenticated;
create policy own_progress on public.academy_progress for all to authenticated
 using (owner=(select auth.uid())) with check (owner=(select auth.uid()));
create policy read_catalog on public.academy_lessons for select to anon,authenticated using(stage='published');
create policy read_queue on public.academy_lessons for select to authenticated using (
 owner=(select auth.uid()) or exists(select 1 from public.profiles where id=(select auth.uid()) and role='admin'));
create policy submit on public.academy_lessons for insert to authenticated with check (
 owner=(select auth.uid()) and stage='pending' and exists(select 1 from public.profiles where id=(select auth.uid()) and role in ('teacher','admin')));
create policy review on public.academy_lessons for update to authenticated using (
 stage='pending' and exists(select 1 from public.profiles where id=(select auth.uid()) and role='admin'))
 with check(stage in ('published','rejected') and exists(select 1 from public.profiles where id=(select auth.uid()) and role='admin'));
create policy submit_report on public.academy_reports for insert to authenticated with check(owner=(select auth.uid()));
create policy read_reports on public.academy_reports for select to authenticated using (
 exists(select 1 from public.profiles where id=(select auth.uid()) and role='admin'));
commit;
