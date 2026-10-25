-- Freshers v4.3: Uni League. Each signed-in player posts one score for the uni they picked in the game;
-- everyone can read the league table (totals per uni) and the top players.
create table if not exists public.uni_league (
  user_id uuid primary key references auth.users on delete cascade,
  username text,
  uni text not null check (char_length(uni) <= 24),
  score int not null default 0 check (score between 0 and 100000),
  week text,
  updated_at timestamptz not null default now()
);
alter table public.uni_league enable row level security;
drop policy if exists "league read" on public.uni_league;
create policy "league read" on public.uni_league for select to anon, authenticated using (true);
drop policy if exists "league own insert" on public.uni_league;
create policy "league own insert" on public.uni_league for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "league own update" on public.uni_league;
create policy "league own update" on public.uni_league for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select on public.uni_league to anon, authenticated;
grant insert, update on public.uni_league to authenticated;

create or replace view public.uni_league_table with (security_invoker = true) as
  select uni, count(*)::int as players, sum(score)::int as points, round(avg(score))::int as avg_points
  from public.uni_league where updated_at > now() - interval '30 days'
  group by uni order by points desc;
grant select on public.uni_league_table to anon, authenticated;
notify pgrst, 'reload schema';
