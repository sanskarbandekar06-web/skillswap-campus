-- ==============================================================================
-- SkillSwap Campus - Migration: Profile Auto-Creation Trigger & RLS Hardening
-- Migration: 20261023000003_profile_trigger.sql
-- Idempotent & Safe Rerun Strategy:
--   - Uses CREATE OR REPLACE FUNCTION with explicit search_path
--   - Uses SECURITY DEFINER with fixed search_path = public, auth
--   - Uses DROP TRIGGER IF EXISTS before CREATE TRIGGER
--   - Uses ON CONFLICT (id) DO NOTHING for zero data loss or duplicate records
-- ==============================================================================

-- 1. SECURE FUNCTION: handle_new_user
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_full_name text;
  v_institution text;
  v_major text;
  v_campus_hub text;
  v_academic_year text;
  v_term text;
  v_preferred_format text;
  v_availability text;
begin
  -- Extract validated metadata provided during supabase.auth.signUp()
  v_full_name := coalesce(
    nullif(trim(new.raw_user_meta_data->>'full_name'), ''),
    nullif(trim(new.raw_user_meta_data->>'fullName'), ''),
    split_part(coalesce(new.email, 'student'), '@', 1)
  );

  v_institution := coalesce(
    nullif(trim(new.raw_user_meta_data->>'institution'), ''),
    'Delhi Tech Campus (DTU)'
  );

  v_major := coalesce(
    nullif(trim(new.raw_user_meta_data->>'major'), ''),
    'Computer Science'
  );

  v_campus_hub := coalesce(
    nullif(trim(new.raw_user_meta_data->>'campus_hub'), ''),
    'North Campus'
  );

  v_academic_year := coalesce(
    nullif(trim(new.raw_user_meta_data->>'academic_year'), ''),
    'Year 1'
  );

  v_term := coalesce(
    nullif(trim(new.raw_user_meta_data->>'term'), ''),
    'Semester 1'
  );

  v_preferred_format := coalesce(
    nullif(trim(new.raw_user_meta_data->>'preferred_format'), ''),
    'Hybrid (In-Person & Remote)'
  );

  v_availability := coalesce(
    nullif(trim(new.raw_user_meta_data->>'availability'), ''),
    'Weekday Evenings & Weekends'
  );

  -- Conflict-safe insert: if profile already exists, do not overwrite or duplicate
  insert into public.profiles (
    id,
    full_name,
    email,
    institution,
    major,
    campus_hub,
    academic_year,
    term,
    preferred_format,
    availability,
    is_verified,
    is_onboarded,
    swaps_completed,
    rating_avg,
    rating_count,
    created_at,
    updated_at
  )
  values (
    new.id,
    v_full_name,
    new.email,
    v_institution,
    v_major,
    v_campus_hub,
    v_academic_year,
    v_term,
    v_preferred_format,
    v_availability,
    true,
    false,
    0,
    5.00,
    0,
    now(),
    now()
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

-- 2. SECURE TRIGGER ON auth.users
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. SAFE BACKFILL FOR EXISTING USERS WITHOUT PROFILES
insert into public.profiles (
  id,
  full_name,
  email,
  institution,
  major,
  campus_hub,
  academic_year,
  term,
  preferred_format,
  availability,
  is_verified,
  is_onboarded,
  swaps_completed,
  rating_avg,
  rating_count,
  created_at,
  updated_at
)
select
  u.id,
  coalesce(
    nullif(trim(u.raw_user_meta_data->>'full_name'), ''),
    nullif(trim(u.raw_user_meta_data->>'fullName'), ''),
    split_part(coalesce(u.email, 'student'), '@', 1)
  ),
  u.email,
  coalesce(nullif(trim(u.raw_user_meta_data->>'institution'), ''), 'Delhi Tech Campus (DTU)'),
  coalesce(nullif(trim(u.raw_user_meta_data->>'major'), ''), 'Computer Science'),
  'North Campus',
  'Year 1',
  'Semester 1',
  'Hybrid (In-Person & Remote)',
  'Weekday Evenings & Weekends',
  true,
  false,
  0,
  5.00,
  0,
  now(),
  now()
from auth.users u
left join public.profiles p on p.id = u.id
where p.id is null
on conflict (id) do nothing;

-- 4. HARDEN ROW LEVEL SECURITY POLICIES ON PROFILES
alter table public.profiles enable row level security;

drop policy if exists "Public profiles are viewable by authenticated users" on public.profiles;
create policy "Public profiles are viewable by authenticated users"
  on public.profiles for select
  using (true);

drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);
