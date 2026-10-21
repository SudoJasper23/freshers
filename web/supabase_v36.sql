-- Freshers v3.6: uni applications. What each player applied for, plus optional real-life info.
-- Players can only write their own row; only the admin can read them (for the Players tab in admin).
create table if not exists public.player_info (
  id uuid primary key references auth.users on delete cascade,
  username text,
  uni text, course text, country text, grades text, decision text,
  stage text, real_uni text, updates_ok boolean default false,
  updated_at timestamptz default now()
);
alter table public.player_info enable row level security;
drop policy if exists "own info insert" on public.player_info;
drop policy if exists "own info update" on public.player_info;
drop policy if exists "admin reads info" on public.player_info;
create policy "own info insert" on public.player_info for insert to authenticated with check (auth.uid() = id);
create policy "own info update" on public.player_info for update to authenticated using (auth.uid() = id);
create policy "admin reads info" on public.player_info for select to authenticated using (auth.uid() = id or public.is_freshers_admin());
grant insert, update, select on public.player_info to authenticated;
notify pgrst, 'reload schema';
