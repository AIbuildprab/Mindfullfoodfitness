-- Check-in hardening. Follows 20261129011227_checkin_details, which is already applied.
--
-- 1. A coach can mark a check-in reviewed but never change a client's answers. The existing
--    "Coach reviews checkins" policy allows any column, so the trigger narrows it.
-- 2. Clients can log the last 7 days (the app offers exactly that), not any date they like.
-- 3. Editing a question or support request after it was reviewed puts it back in the coach's queue.
-- 4. A check-in cannot be moved to another day, and locks for editing after a week.
-- Sessions with no signed-in user (the SQL editor, migrations, service role) are not restricted.

create or replace function public.checkins_guard_reviewed()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    return new;
  end if;

  if (select public.is_coach()) then
    if tg_op = 'UPDATE' and (to_jsonb(new) - 'reviewed_at') is distinct from (to_jsonb(old) - 'reviewed_at') then
      raise exception 'Coaches can only mark a check-in as reviewed' using errcode = '42501';
    end if;
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.reviewed_at := null;
    -- A day of slack either side covers timezones; a week back covers a missed day.
    if new.day > current_date + 1 or new.day < current_date - 7 then
      raise exception 'Check-ins can be logged for the last 7 days' using errcode = '22008';
    end if;
    return new;
  end if;

  -- UPDATE by the client who owns the row.
  if new.day is distinct from old.day or new.client_id is distinct from old.client_id then
    raise exception 'A check-in cannot be moved to another day' using errcode = '22008';
  end if;
  if old.day < current_date - 7 then
    raise exception 'Check-ins lock after a week' using errcode = '22008';
  end if;

  new.reviewed_at := old.reviewed_at;
  if old.reviewed_at is not null
     and (new.question is distinct from old.question or new.support_needed is distinct from old.support_needed)
     and (coalesce(btrim(new.question), '') <> '' or coalesce(btrim(new.support_needed), '') <> '') then
    new.reviewed_at := null;
  end if;
  return new;
end;
$$;
