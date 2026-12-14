create extension if not exists pgcrypto;
create table if not exists public.opportunities (
 id uuid primary key default gen_random_uuid(), title text not null, description text, category text,
 requirements text, payout_info text, source_url text, is_active boolean not null default true,
 created_at timestamptz not null default now()
);
create table if not exists public.activities (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 opportunity_id uuid not null references public.opportunities(id) on delete cascade,
 status text not null default 'in_progress' check (status in ('in_progress','submitted','pending','paid','rejected')),
 created_at timestamptz not null default now()
);
alter table public.opportunities enable row level security;
alter table public.activities enable row level security;
drop policy if exists "Authenticated users read active opportunities" on public.opportunities;
create policy "Authenticated users read active opportunities" on public.opportunities for select to authenticated using (is_active = true);
drop policy if exists "Users read own activities" on public.activities;
create policy "Users read own activities" on public.activities for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users create own activities" on public.activities;
create policy "Users create own activities" on public.activities for insert to authenticated with check (auth.uid() = user_id);
-- Insert and maintain opportunities only from a trusted admin process.
-- Never place the Supabase service_role key in a mobile app.
