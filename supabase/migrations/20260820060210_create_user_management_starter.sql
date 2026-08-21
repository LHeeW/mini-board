create table profiles(
  id uuid not null primary key references auth.users(id) on delete cascade,
  bio text
);

GRANT SELECT ON public.profiles TO anon;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;

alter table profiles enable row level security;

create policy "누구나 프로필 열람 가능" on profiles for select using(true);
create policy "본인만 프로필 생성 가능" on profiles for insert with check((select auth.uid()) = id);
create policy "본인만 프로필 업데이트 가능" on profiles for update using((select auth.uid()) = id) with check ((select auth.uid()) = id);

create function public.handle_new_user()
returns trigger
set search_path = ''
as $$
begin
  insert into public.profiles (id,bio)
  values (new.id, new.raw_user_meta_data->>'bio');
  return new;
end;
$$ language plpgsql security definer;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();