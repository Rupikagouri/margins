-- Run this once in your Supabase project's SQL editor to enable cloud accounts.
create table if not exists public.user_data (
  user_id uuid not null references auth.users on delete cascade,
  key text not null,
  value jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

alter table public.user_data enable row level security;

create policy "Users manage their own data"
  on public.user_data for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Explicit grant so this works even when "Grant API access to new tables automatically" is off.
grant select, insert, update, delete on public.user_data to authenticated;
