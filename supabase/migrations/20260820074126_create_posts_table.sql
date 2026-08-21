create table posts (
  id uuid not null primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  content text not null
);

GRANT SELECT ON public.posts TO anon;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.posts TO authenticated;

alter table posts enable row level security;

create policy "누구나 포스트 열람 가능" on posts for select using(true);
create policy "본인만 포스트 생성 가능" on posts for insert with check((select auth.uid()) = user_id);
create policy "본인 포스트만 수정 가능" on posts for update using((select auth.uid()) = user_id) with check((select auth.uid()) = user_id);
create policy "본인 포스트만 삭제 가능" on posts for delete using((select auth.uid()) = user_id);
