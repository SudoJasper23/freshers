-- Freshers v4.6: player reports (chat). Signed-in players can file a report; only the admin can read them.
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter uuid references auth.users on delete set null,
  reported_name text not null check (char_length(reported_name) <= 40),
  message text check (char_length(message) <= 200),
  reason text not null check (reason in ('bullying', 'sexual', 'hate', 'spam', 'personal_info', 'other')),
  status text not null default 'open',
  created_at timestamptz not null default now()
);
alter table public.reports enable row level security;
drop policy if exists "file report" on public.reports;
create policy "file report" on public.reports for insert to authenticated with check (reporter = auth.uid());
drop policy if exists "admin reads reports" on public.reports;
create policy "admin reads reports" on public.reports for select to authenticated using (public.is_freshers_admin());
drop policy if exists "admin updates reports" on public.reports;
create policy "admin updates reports" on public.reports for update to authenticated using (public.is_freshers_admin());
grant insert on public.reports to authenticated;
grant select, update on public.reports to authenticated;
notify pgrst, 'reload schema';
