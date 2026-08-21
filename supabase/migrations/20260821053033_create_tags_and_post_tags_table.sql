create table tags (
  id uuid not null primary key default gen_random_uuid(),
  name text not null
);

create table post_tags (
  post_id uuid not null references public.posts(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key(post_id,tag_id)
);

GRANT SELECT ON public.tags TO anon,authenticated;

alter table public.tags enable row level security;

create policy "누구나 태그 열람 가능"
on public.tags
for select
to anon, authenticated
using(true);

GRANT SELECT,INSERT,DELETE ON public.post_tags TO authenticated;

alter table public.post_tags enable row level security;

create policy "로그인 사용자 태그 연결 생성 가능"
on public.post_tags
for insert
to authenticated
with check(
  exists(
    select 1
    from public.posts
    where posts.id = post_tags.post_id
    and posts.user_id = (select auth.uid())
  )
);

create policy "본인 포스트의 태그 연결 삭제 가능"
on public.post_tags
for delete
to authenticated
using(
  exists(
    select 1
    from public.posts
    where posts.id = post_tags.post_id
    and posts.user_id = (select auth.uid())
  )
);

create policy "로그인 사용자 태그 연결 열람 가능"
on public.post_tags
for select
to authenticated
using(true);

insert into public.tags(name)
values 
  ('Next.js'),
  ('Supabase'),
  ('TypeScript'),
  ('RLS');