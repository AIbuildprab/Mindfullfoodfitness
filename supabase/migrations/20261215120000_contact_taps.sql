-- Counts taps on the site's contact buttons (WhatsApp for now). A tap is not a sent message: it only shows
-- that someone opened the chat. The website writes through one security-definer function, so the public
-- key can add rows but never read them; the coach can read them (for the admin dashboard later).

create table if not exists public.contact_taps (
  id uuid primary key default gen_random_uuid(),
  channel text not null,
  source text not null default 'unknown',
  page text not null default '/',
  tapped_at timestamptz not null default now(),
  constraint contact_taps_channel_len check (char_length(channel) <= 20),
  constraint contact_taps_source_len check (char_length(source) <= 60),
  constraint contact_taps_page_len check (char_length(page) <= 120)
);
create index if not exists contact_taps_tapped_at_idx on public.contact_taps (tapped_at desc);

alter table public.contact_taps enable row level security;
revoke all on table public.contact_taps from anon, authenticated;
grant select on public.contact_taps to authenticated;

create policy "Coach reads contact taps" on public.contact_taps for select
  using ((select public.is_coach()));

create or replace function public.log_tap(p_channel text, p_source text default 'unknown', p_page text default '/')
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.contact_taps (channel, source, page)
  values (
    left(coalesce(nullif(btrim(p_channel), ''), 'unknown'), 20),
    left(coalesce(nullif(btrim(p_source), ''), 'unknown'), 60),
    left(coalesce(nullif(btrim(p_page), ''), '/'), 120)
  );
end;
$$;

revoke all on function public.log_tap(text, text, text) from public;
grant execute on function public.log_tap(text, text, text) to anon, authenticated;
