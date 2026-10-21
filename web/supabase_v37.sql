-- Freshers v3.7: real payments (Stripe Payment Links) for the in-game Store and the self-serve Ads Manager.
-- Payments are confirmed ONLY by the stripe-webhook Edge Function (service role). Players and brands can never
-- mark anything as paid themselves.

-- ---------- what's for sale (prices + Stripe Payment Link per product; the admin edits these) ----------
create table if not exists public.store_products (
  id text primary key,
  kind text not null check (kind in ('item', 'ad')),
  name text not null,
  blurb text,
  price_pence int not null check (price_pence > 0),
  payment_link text,                 -- https://buy.stripe.com/... (from your Stripe dashboard)
  grant_data jsonb not null default '{}'::jsonb,  -- items: { "cash": 25000, "outfit": "supporter", "flag": "supporter" }
  days int,                          -- ads: how long the ad runs
  sort int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.store_products enable row level security;
drop policy if exists "read products" on public.store_products;
create policy "read products" on public.store_products for select to anon, authenticated using (active or public.is_freshers_admin());
drop policy if exists "admin products" on public.store_products;
create policy "admin products" on public.store_products for all to authenticated using (public.is_freshers_admin()) with check (public.is_freshers_admin());
grant select on public.store_products to anon, authenticated;
grant insert, update, delete on public.store_products to authenticated;

insert into public.store_products (id, kind, name, blurb, price_pence, grant_data, days, sort) values
  ('cash_small', 'item', '£250 in-game cash', 'Top up your bank balance in the game.', 99, '{"cash": 25000}', null, 1),
  ('cash_big', 'item', '£1,500 in-game cash', 'A proper top-up. Rent sorted for weeks.', 399, '{"cash": 150000}', null, 2),
  ('supporter', 'item', 'Supporter Pack', 'Exclusive DEGESH Gold tracksuit, a gold name tag, a Supporter badge and £500 in-game cash. Supports the game.', 499, '{"cash": 50000, "outfit": "supporter", "flag": "supporter"}', null, 3),
  ('ad_week', 'ad', 'Billboards for 7 days', 'Your ad rotates on every billboard in the game for a week.', 1500, '{}', 7, 10),
  ('ad_month', 'ad', 'Billboards for 30 days', 'A month on every billboard, best value.', 4500, '{}', 30, 11)
on conflict (id) do nothing;

-- ---------- confirmed payments (written by the webhook only) ----------
create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete set null,
  product_id text,
  kind text,
  ref_id text,
  amount_pence int,
  currency text,
  email text,
  stripe_session text unique,
  status text not null default 'paid',
  claimed boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.purchases enable row level security;
drop policy if exists "read own purchases" on public.purchases;
create policy "read own purchases" on public.purchases for select to authenticated using (user_id = auth.uid() or public.is_freshers_admin());
grant select on public.purchases to authenticated;

-- The game calls this to collect paid items it hasn't given you yet (each purchase is handed out once).
create or replace function public.claim_purchases() returns setof public.purchases
language plpgsql security definer set search_path = public as $$
begin
  return query update public.purchases set claimed = true
    where user_id = auth.uid() and kind = 'item' and status = 'paid' and not claimed
    returning *;
end; $$;
revoke all on function public.claim_purchases() from public;
grant execute on function public.claim_purchases() to authenticated;

-- ---------- self-serve ads: brands create an ad, pay, the admin approves it ----------
alter table public.game_ads add column if not exists owner uuid references auth.users on delete set null;
alter table public.game_ads add column if not exists status text not null default 'live';  -- awaiting_payment | in_review | live | rejected | ended
alter table public.game_ads add column if not exists package text;
alter table public.game_ads add column if not exists paid_at timestamptz;
alter table public.game_ads add column if not exists contact_email text;
alter table public.game_ads add column if not exists review_note text;

drop policy if exists "brand creates ad" on public.game_ads;
create policy "brand creates ad" on public.game_ads for insert to authenticated
  with check (owner = auth.uid() and active = false and status = 'awaiting_payment' and paid_at is null);
drop policy if exists "brand reads own ads" on public.game_ads;
create policy "brand reads own ads" on public.game_ads for select to authenticated using (owner = auth.uid());
drop policy if exists "brand deletes unpaid ad" on public.game_ads;
create policy "brand deletes unpaid ad" on public.game_ads for delete to authenticated using (owner = auth.uid() and status = 'awaiting_payment');

-- brands can upload their ad image into media/brand-ads/<their user id>/
drop policy if exists "brand ad images" on storage.objects;
create policy "brand ad images" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = 'brand-ads' and (storage.foldername(name))[2] = auth.uid()::text);

notify pgrst, 'reload schema';
