-- Freshers v4.7: security hardening. Run once in Supabase > SQL Editor (after v29-v39).
-- 1. Username sign-in can no longer be used to guess passwords without limit.
-- 2. Admin access is tied to an account id, not to an email claim.
-- 3. The public `media` bucket only accepts images up to 5 MB.
-- 4. Brand-submitted ads have length and format limits.

-- ---------- 1. rate-limited username sign-in ----------
-- login_email() checks a password directly, so it skipped Supabase Auth's sign-in rate limits.
-- Now: 5 wrong passwords for a username in 15 minutes locks username sign-in for that name for 15 minutes.
-- (Signing in with the email address still works, through Supabase Auth's own limits.)
create table if not exists public.login_attempts (
  username text not null,
  at timestamptz not null default now()
);
create index if not exists login_attempts_user_at on public.login_attempts (username, at);
alter table public.login_attempts enable row level security; -- no policies: only security-definer functions touch it
revoke all on public.login_attempts from anon, authenticated;

create or replace function public.login_email(uname text, pw text) returns text
language plpgsql security definer set search_path = public, extensions, auth as $$
declare
  u text := lower(coalesce(uname, ''));
  e text;
  fails int;
begin
  if u !~ '^[a-z0-9_]{3,16}$' or coalesce(pw, '') = '' then return null; end if;
  select count(*) into fails from public.login_attempts where username = u and at > now() - interval '15 minutes';
  if fails >= 5 then raise exception 'too_many_attempts' using errcode = 'P0001'; end if;

  select au.email into e from auth.users au join public.profiles p on p.id = au.id
   where p.username = u and au.encrypted_password <> ''
     and au.encrypted_password = extensions.crypt(pw, au.encrypted_password)
   limit 1;

  if e is null then
    insert into public.login_attempts (username) values (u);
  else
    delete from public.login_attempts where username = u;
  end if;
  delete from public.login_attempts where at < now() - interval '1 day';
  return e;
end; $$;
revoke all on function public.login_email(text, text) from public;
grant execute on function public.login_email(text, text) to anon, authenticated;

-- ---------- 2. admin by account id ----------
create table if not exists public.freshers_admins (
  user_id uuid primary key references auth.users on delete cascade
);
alter table public.freshers_admins enable row level security;
revoke all on public.freshers_admins from anon, authenticated;

-- Carry over the current admin account (same one the old email check allowed), only if its email is confirmed.
insert into public.freshers_admins (user_id)
  select id from auth.users where email = 'sodeeq.gbadegesin@gmail.com' and email_confirmed_at is not null
on conflict do nothing;

create or replace function public.is_freshers_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.freshers_admins where user_id = auth.uid())
$$;
-- To add another admin later:  insert into public.freshers_admins (user_id) values ('<their auth user id>');

-- ---------- 3. media bucket: images only, 5 MB max (no SVG, which can carry scripts) ----------
update storage.buckets
   set file_size_limit = 5242880,
       allowed_mime_types = array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
 where id = 'media';

-- ---------- 4. limits on ad fields (brands write these themselves) ----------
-- NOT VALID: existing rows are left alone; new and edited rows must pass.
alter table public.game_ads drop constraint if exists game_ads_limits;
alter table public.game_ads add constraint game_ads_limits check (
  char_length(brand) between 1 and 60
  and char_length(headline) between 1 and 120
  and (sub is null or char_length(sub) <= 200)
  and (link_url is null or (link_url ~ '^https://' and char_length(link_url) <= 500))
  and (image_url is null or (image_url ~ '^https://' and char_length(image_url) <= 500))
  and colour ~ '^#[0-9a-fA-F]{6}$'
) not valid;

notify pgrst, 'reload schema';
