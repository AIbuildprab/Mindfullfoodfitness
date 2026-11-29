-- Daily check-in details (replaces Paul's weekly Google Form).
-- Additive: existing rows and the existing weight/steps/sleep/notes columns keep working.
-- Existing RLS already lets a client manage their own check-ins and the coach read all of them.

alter table public.checkins
  add column if not exists sleep_quality smallint check (sleep_quality between 1 and 10),
  add column if not exists energy smallint check (energy between 1 and 10),
  add column if not exists appetite smallint check (appetite between 1 and 10),
  add column if not exists digestion smallint check (digestion between 1 and 10),
  add column if not exists day_rating smallint check (day_rating between 1 and 10),
  add column if not exists nutrition_adherence text check (nutrition_adherence in ('yes', 'mostly', 'no')),
  add column if not exists training_adherence text check (training_adherence in ('yes', 'mostly', 'no', 'rest')),
  add column if not exists adherence_note text check (char_length(adherence_note) <= 2000),
  add column if not exists win text check (char_length(win) <= 2000),
  add column if not exists disruption text check (char_length(disruption) <= 2000),
  add column if not exists support_needed text check (char_length(support_needed) <= 2000),
  add column if not exists question text check (char_length(question) <= 2000),
  add column if not exists reviewed_at timestamptz;

-- Coach marks a check-in as reviewed.
create policy "Coach reviews checkins" on public.checkins for update
  using ((select public.is_coach())) with check ((select public.is_coach()));

-- Only the coach can set or clear reviewed_at; a client's own writes never touch it.
create or replace function public.checkins_guard_reviewed()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if not (select public.is_coach()) then
    if tg_op = 'INSERT' then
      new.reviewed_at := null;
    else
      new.reviewed_at := old.reviewed_at;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists checkins_guard_reviewed on public.checkins;
create trigger checkins_guard_reviewed
  before insert or update on public.checkins
  for each row execute function public.checkins_guard_reviewed();

-- Coach "needs reply" lookups.
create index if not exists checkins_unreviewed on public.checkins (client_id, day desc) where reviewed_at is null;
