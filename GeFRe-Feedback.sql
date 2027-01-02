-- GeFRe v51: new, private feedback tables. Run in Supabase SQL Editor once.
-- Existing materials, profiles, categories and auth are not modified.
begin;
create table public.gefre_feedback (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 lesson_key text not null check (length(lesson_key) between 1 and 180),
 lesson_title text not null check (length(btrim(lesson_title)) between 1 and 300),
 lesson_path text not null check (length(lesson_path)<=600),
 rating smallint not null check (rating between 1 and 5),
 message text not null default '' check (length(message)<=3000),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique(user_id,lesson_key)
);
create index gefre_feedback_updated on public.gefre_feedback(updated_at desc,id);
create index gefre_feedback_lesson on public.gefre_feedback(lesson_key,rating);
create table public.gefre_feedback_replies (
 feedback_id uuid primary key references public.gefre_feedback(id) on delete cascade,
 reply text not null check(length(btrim(reply)) between 1 and 3000),
 updated_at timestamptz not null default now()
);
alter table public.gefre_feedback enable row level security;
alter table public.gefre_feedback_replies enable row level security;
revoke all on public.gefre_feedback,public.gefre_feedback_replies from public,anon,authenticated;
grant select on public.gefre_feedback,public.gefre_feedback_replies to authenticated;
grant insert(user_id,lesson_key,lesson_title,lesson_path,rating,message) on public.gefre_feedback to authenticated;
grant update(lesson_title,lesson_path,rating,message) on public.gefre_feedback to authenticated;
grant insert(feedback_id,reply),update(feedback_id,reply) on public.gefre_feedback_replies to authenticated;
create function public.gefre_feedback_admin() returns boolean
 language sql stable security invoker set search_path='' as $$
 select auth.uid() is not null and ((auth.jwt()->'app_metadata'->>'role'='admin') is true
 or exists(select 1 from public.profiles where id=auth.uid() and role='admin'));
$$;
revoke all on function public.gefre_feedback_admin() from public,anon,authenticated;
grant execute on function public.gefre_feedback_admin() to authenticated;
create policy feedback_read on public.gefre_feedback for select to authenticated
 using(user_id=(select auth.uid()) or (select public.gefre_feedback_admin()));
create policy feedback_insert on public.gefre_feedback for insert to authenticated
 with check(user_id=(select auth.uid()));
create policy feedback_update on public.gefre_feedback for update to authenticated
 using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
create policy reply_read on public.gefre_feedback_replies for select to authenticated
 using(exists(select 1 from public.gefre_feedback f where f.id=feedback_id));
create policy reply_insert on public.gefre_feedback_replies for insert to authenticated
 with check((select public.gefre_feedback_admin()));
create policy reply_update on public.gefre_feedback_replies for update to authenticated
 using((select public.gefre_feedback_admin())) with check((select public.gefre_feedback_admin()));
create function public.gefre_feedback_stamp() returns trigger
 language plpgsql security invoker set search_path='' as $$
 begin new.updated_at=pg_catalog.now(); return new; end;
$$;
revoke all on function public.gefre_feedback_stamp() from public,anon,authenticated;
create trigger feedback_stamp before update on public.gefre_feedback
 for each row execute function public.gefre_feedback_stamp();
create trigger reply_stamp before update on public.gefre_feedback_replies
 for each row execute function public.gefre_feedback_stamp();
create function public.gefre_submit_feedback(p_key text,p_title text,p_path text,p_rating smallint,p_message text)
 returns uuid language plpgsql security invoker set search_path='' as $$
 declare result uuid;
 begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  insert into public.gefre_feedback(user_id,lesson_key,lesson_title,lesson_path,rating,message)
   values(auth.uid(),p_key,p_title,p_path,p_rating,p_message)
   on conflict(user_id,lesson_key) do update set lesson_title=excluded.lesson_title,
    lesson_path=excluded.lesson_path,rating=excluded.rating,message=excluded.message
   returning id into result;
  return result;
 end;
$$;
revoke all on function public.gefre_submit_feedback(text,text,text,smallint,text) from public,anon,authenticated;
grant execute on function public.gefre_submit_feedback(text,text,text,smallint,text) to authenticated;
create function public.gefre_feedback_summary()
 returns table(lesson_key text,lesson_title text,total bigint,average numeric,low bigint)
 language sql stable security invoker set search_path='' as $$
 select f.lesson_key,max(f.lesson_title),count(*),round(avg(f.rating),2),count(*) filter(where f.rating<=2)
 from public.gefre_feedback f where (select public.gefre_feedback_admin())
 group by f.lesson_key order by avg(f.rating),count(*) desc,f.lesson_key;
$$;
revoke all on function public.gefre_feedback_summary() from public,anon,authenticated;
grant execute on function public.gefre_feedback_summary() to authenticated;
notify pgrst,'reload schema';
commit;
select 'GeFRe feedback ready' as status;
