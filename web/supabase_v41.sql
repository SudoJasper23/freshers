-- Freshers v4.7: Uni League anti-cheat. Run once in Supabase > SQL Editor (after v40).
-- Players post their own score, so anyone could post 100000 straight from the browser console.
-- This trigger clamps scores to what's reachable by playing: a first post can be at most 1500, and
-- after that a score can rise by at most 600 points per hour of real time since the last post
-- (plus 100 of slack). Scores can always go down. Genuine players catch up as time passes; a faked
-- jump is quietly cut back instead of rejected, so the game never sees an error.
create or replace function public.uni_league_clamp() returns trigger
language plpgsql as $$
declare
  hrs numeric;
  cap int;
begin
  new.updated_at := now();                      -- the server sets the time, not the browser
  if tg_op = 'INSERT' then
    -- The game upserts. For a player who already has a row, the insert becomes an update, and the
    -- UPDATE branch below clamps it, so only clamp true first posts here.
    if not exists (select 1 from public.uni_league where user_id = new.user_id) then
      new.score := least(new.score, 1500);
    end if;
  else
    new.user_id := old.user_id;                 -- a row can't be moved to another player
    hrs := greatest(extract(epoch from (now() - old.updated_at)) / 3600.0, 0);
    cap := old.score + 100 + floor(600 * hrs)::int;
    if new.score > cap then new.score := cap; end if;
  end if;
  return new;
end; $$;

drop trigger if exists uni_league_clamp on public.uni_league;
create trigger uni_league_clamp before insert or update on public.uni_league
  for each row execute function public.uni_league_clamp();

-- Clean up anything already faked: no one can have legitimately reached more than 20000.
update public.uni_league set score = 20000 where score > 20000;

notify pgrst, 'reload schema';
