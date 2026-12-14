-- Free recipe-book mailing list.
-- The website writes through two security-definer functions (no direct table access for the public),
-- and the coach can read the list. Unsubscribe links are signed with a secret that lives only in
-- app_private.secrets (name = 'link_secret', set separately, never committed) and in the server env
-- as MAIL_LINK_SECRET.

create extension if not exists pgcrypto with schema extensions;

create schema if not exists app_private;
revoke all on schema app_private from public, anon, authenticated;

create table if not exists app_private.secrets (
  name text primary key,
  value text not null
);
revoke all on table app_private.secrets from public, anon, authenticated;

create table if not exists public.recipe_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text not null default 'recipe-book',
  subscribed_at timestamptz not null default now(),
  unsubscribed_at timestamptz,
  last_sent_at timestamptz,
  requests integer not null default 1,
  constraint recipe_subscribers_email_lower check (email = lower(email)),
  constraint recipe_subscribers_email_len check (char_length(email) <= 254)
);
create unique index if not exists recipe_subscribers_email_key on public.recipe_subscribers (email);

alter table public.recipe_subscribers enable row level security;
revoke all on table public.recipe_subscribers from anon, authenticated;
grant select on public.recipe_subscribers to authenticated;

create policy "Coach reads recipe subscribers" on public.recipe_subscribers for select
  using ((select public.is_coach()));

-- Called by the website when someone asks for the recipe book. A repeat request just bumps the counter.
-- An address that already opted out stays opted out (they still get the book they asked for, but nothing more).
create or replace function public.recipe_signup(p_email text, p_source text default 'recipe-book')
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(p_email));
begin
  if v_email is null
     or char_length(v_email) > 254
     or v_email !~ '^[^\s@<>()\[\]\\,;:"]+@[^\s@<>()\[\]\\,;:"]+\.[^\s@<>()\[\]\\,;:"]{2,}$' then
    raise exception 'invalid email' using errcode = '22023';
  end if;

  insert into public.recipe_subscribers as s (email, source, last_sent_at)
  values (v_email, left(coalesce(nullif(btrim(p_source), ''), 'recipe-book'), 40), now())
  on conflict (email) do update
    set requests = s.requests + 1,
        last_sent_at = now();
end;
$$;

-- Called by the unsubscribe page. p_sig must be HMAC-SHA256(lower(email), link_secret) as hex.
-- Returns false for a bad signature; true otherwise (including for an address that was never on the list).
create or replace function public.recipe_unsubscribe(p_email text, p_sig text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(p_email));
  v_secret text;
  v_expected text;
begin
  select value into v_secret from app_private.secrets where name = 'link_secret';
  if v_secret is null or v_email is null or p_sig is null then
    return false;
  end if;

  v_expected := encode(extensions.hmac(v_email, v_secret, 'sha256'), 'hex');
  if lower(p_sig) is distinct from v_expected then
    return false;
  end if;

  update public.recipe_subscribers
     set unsubscribed_at = coalesce(unsubscribed_at, now())
   where email = v_email;
  return true;
end;
$$;

revoke all on function public.recipe_signup(text, text) from public;
revoke all on function public.recipe_unsubscribe(text, text) from public;
grant execute on function public.recipe_signup(text, text) to anon, authenticated;
grant execute on function public.recipe_unsubscribe(text, text) to anon, authenticated;
