-- Freshers v2.9: DEGESH drops, the DEGESH TikTok live link and billboard ads.
-- Everyone can read what's active; only the admin account can add, change or delete.
-- Run once in Supabase > SQL Editor.

create or replace function public.is_freshers_admin() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'sodeeq.gbadegesin@gmail.com'
$$;

create table if not exists public.degesh_drops (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price_pence int not null default 5000,
  colour text not null default '#1a38d9',
  piping text not null default '#ffffff',
  cat text not null default 'track',
  line text not null default 'DEGESH',
  image_url text,
  product_url text,
  tagline text,
  release_at timestamptz not null default now(),
  stock int,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.game_ads (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  headline text not null,
  sub text,
  image_url text,
  link_url text,
  colour text not null default '#121214',
  starts_at timestamptz,
  ends_at timestamptz,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.degesh_drops enable row level security;
alter table public.game_ads enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists "read active drops" on public.degesh_drops;
create policy "read active drops" on public.degesh_drops for select to anon, authenticated using (active or public.is_freshers_admin());
drop policy if exists "admin drops" on public.degesh_drops;
create policy "admin drops" on public.degesh_drops for all to authenticated using (public.is_freshers_admin()) with check (public.is_freshers_admin());

drop policy if exists "read active ads" on public.game_ads;
create policy "read active ads" on public.game_ads for select to anon, authenticated using (active or public.is_freshers_admin());
drop policy if exists "admin ads" on public.game_ads;
create policy "admin ads" on public.game_ads for all to authenticated using (public.is_freshers_admin()) with check (public.is_freshers_admin());

drop policy if exists "read settings" on public.site_settings;
create policy "read settings" on public.site_settings for select to anon, authenticated using (true);
drop policy if exists "admin settings" on public.site_settings;
create policy "admin settings" on public.site_settings for all to authenticated using (public.is_freshers_admin()) with check (public.is_freshers_admin());

grant select on public.degesh_drops, public.game_ads, public.site_settings to anon, authenticated;
grant insert, update, delete on public.degesh_drops, public.game_ads, public.site_settings to authenticated;

insert into public.site_settings (key, value) values ('live', '{"on": false, "url": null, "title": "DEGESH is LIVE on TikTok"}') on conflict (key) do nothing;

-- Public bucket for drop photos and ad images (anyone can view, only the admin can upload).
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
drop policy if exists "media admin insert" on storage.objects;
create policy "media admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_freshers_admin());
drop policy if exists "media admin update" on storage.objects;
create policy "media admin update" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_freshers_admin());
drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_freshers_admin());
