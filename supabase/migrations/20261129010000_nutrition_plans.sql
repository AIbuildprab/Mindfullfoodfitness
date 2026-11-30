-- Nutrition plan PDFs (exported from Evolution Nutrition) uploaded by the coach per client.
-- Coach manages everything; a client can only read their own plans.

create table if not exists public.nutrition_plans (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  path text not null,
  file_name text not null,
  created_by uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);
create index if not exists nutrition_plans_client on public.nutrition_plans (client_id, created_at desc);

alter table public.nutrition_plans enable row level security;
revoke all on table public.nutrition_plans from anon, authenticated;
grant select, insert, update, delete on public.nutrition_plans to authenticated;

create policy "Client reads own nutrition plans" on public.nutrition_plans for select
  using ((select auth.uid()) = client_id);
create policy "Coach manages nutrition plans" on public.nutrition_plans for all
  using ((select public.is_coach())) with check ((select public.is_coach()));

-- Private bucket, PDF only, 15 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('nutrition-plans', 'nutrition-plans', false, 15728640, array['application/pdf'])
on conflict (id) do nothing;

create policy "Coach manages nutrition plan files" on storage.objects for all to authenticated
  using (bucket_id = 'nutrition-plans' and (select public.is_coach()))
  with check (bucket_id = 'nutrition-plans' and (select public.is_coach()));
create policy "Client reads own nutrition plan files" on storage.objects for select to authenticated
  using (bucket_id = 'nutrition-plans' and (storage.foldername(name))[1] = (select auth.uid())::text);
