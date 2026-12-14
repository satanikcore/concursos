-- Run only inside your own Supabase project. Do not put service keys in the site.
create table if not exists public.furb_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 revision bigint not null default 1 check (revision > 0),
 payload text not null,
 updated_at timestamptz not null default now()
);
alter table public.furb_progress enable row level security;
revoke all on public.furb_progress from anon;
grant select, insert, update on public.furb_progress to authenticated;
drop policy if exists furb_read_own on public.furb_progress;
drop policy if exists furb_insert_own on public.furb_progress;
drop policy if exists furb_update_own on public.furb_progress;
create policy furb_read_own on public.furb_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy furb_insert_own on public.furb_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy furb_update_own on public.furb_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
