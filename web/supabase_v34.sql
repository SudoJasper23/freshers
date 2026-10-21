-- Freshers v3.3: usernames. Every player picks a unique username at sign-up.
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_]{3,16}$'),
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
drop policy if exists "read profiles" on public.profiles;
drop policy if exists "own profile insert" on public.profiles;
drop policy if exists "own profile update" on public.profiles;
create policy "read profiles" on public.profiles for select to anon, authenticated using (true);
create policy "own profile insert" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "own profile update" on public.profiles for update to authenticated using (auth.uid() = id);
grant select on public.profiles to anon, authenticated;
grant insert, update on public.profiles to authenticated;

-- v3.4: sign up with email, sign in later with your username.
-- Returns the account email for a username ONLY when the password is right (so emails can't be looked up).
create or replace function public.login_email(uname text, pw text) returns text
language sql security definer set search_path = public, extensions, auth as $$
  select u.email from auth.users u join public.profiles p on p.id = u.id
  where p.username = lower(uname) and u.encrypted_password = extensions.crypt(pw, u.encrypted_password)
  limit 1;
$$;
revoke all on function public.login_email(text, text) from public;
grant execute on function public.login_email(text, text) to anon, authenticated;
