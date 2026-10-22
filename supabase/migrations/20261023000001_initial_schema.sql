-- ==============================================================================
-- SkillSwap Campus - Schema Migration: Core Tables and Row Level Security
-- Migration: 20261023000001_initial_schema.sql
-- Idempotent & Safe Rerun Strategy:
--   - Uses CREATE TABLE IF NOT EXISTS
--   - Uses CREATE INDEX IF NOT EXISTS
--   - Uses DROP POLICY IF EXISTS before every CREATE POLICY
-- ==============================================================================

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text,
  avatar_url text,
  institution text not null default 'Delhi Tech Campus (DTU)',
  campus_hub text default 'North Campus',
  major text default 'Computer Science',
  academic_year text default 'Year 3',
  term text default 'Semester 6',
  bio text,
  preferred_format text default 'Hybrid (In-Person & Remote)',
  availability text default 'Weekday Evenings & Weekends',
  is_verified boolean default true,
  is_onboarded boolean default false,
  privacy_show_email boolean default false,
  swaps_completed int default 0,
  rating_avg numeric(3,2) default 5.00,
  rating_count int default 0,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Policies for profiles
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
  using (auth.uid() = id);

-- 2. SKILLS (Master Taxonomy)
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  category text not null,
  icon text,
  description text,
  created_at timestamptz default now() not null
);

alter table public.skills enable row level security;

drop policy if exists "Skills are viewable by all users" on public.skills;
create policy "Skills are viewable by all users"
  on public.skills for select
  using (true);

-- 3. STUDENT SKILLS (Offerings & Wants)
create table if not exists public.student_skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  skill_id uuid references public.skills(id) on delete set null,
  skill_name text not null,
  category text not null,
  skill_type text not null check (skill_type in ('teach', 'learn')),
  proficiency text not null default 'Intermediate' check (proficiency in ('Beginner Friendly', 'Intermediate', 'Advanced', 'Portfolio Ready')),
  description text,
  is_active boolean default true,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create index if not exists idx_student_skills_user on public.student_skills(user_id);
create index if not exists idx_student_skills_type on public.student_skills(skill_type);
create index if not exists idx_student_skills_cat on public.student_skills(category);

alter table public.student_skills enable row level security;

drop policy if exists "Student skills are viewable by all users" on public.student_skills;
create policy "Student skills are viewable by all users"
  on public.student_skills for select
  using (is_active = true or auth.uid() = user_id);

drop policy if exists "Users can manage their own skills" on public.student_skills;
create policy "Users can manage their own skills"
  on public.student_skills for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. SKILL EXCHANGE REQUESTS
create table if not exists public.skill_exchange_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  requested_skill_id uuid references public.student_skills(id) on delete set null,
  requested_skill_name text not null,
  offered_skill_id uuid references public.student_skills(id) on delete set null,
  offered_skill_name text not null,
  preferred_format text not null default 'Google Meet / Remote',
  proposed_date text,
  proposed_time text,
  message text,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'withdrawn', 'cancelled', 'completed')),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create index if not exists idx_exchange_requests_requester on public.skill_exchange_requests(requester_id);
create index if not exists idx_exchange_requests_recipient on public.skill_exchange_requests(recipient_id);

alter table public.skill_exchange_requests enable row level security;

drop policy if exists "Users can view their own exchange requests" on public.skill_exchange_requests;
create policy "Users can view their own exchange requests"
  on public.skill_exchange_requests for select
  using (auth.uid() = requester_id or auth.uid() = recipient_id);

drop policy if exists "Users can create exchange requests" on public.skill_exchange_requests;
create policy "Users can create exchange requests"
  on public.skill_exchange_requests for insert
  with check (auth.uid() = requester_id);

drop policy if exists "Participants can update exchange requests" on public.skill_exchange_requests;
create policy "Participants can update exchange requests"
  on public.skill_exchange_requests for update
  using (auth.uid() = requester_id or auth.uid() = recipient_id);

-- 5. EXCHANGES (Active Barter Agreements)
create table if not exists public.exchanges (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references public.skill_exchange_requests(id) on delete set null,
  student_a_id uuid not null references public.profiles(id) on delete cascade,
  student_b_id uuid not null references public.profiles(id) on delete cascade,
  student_a_teaches text not null,
  student_b_teaches text not null,
  status text not null default 'in_progress' check (status in ('in_progress', 'scheduled', 'completed', 'cancelled')),
  duration_minutes int default 60,
  completed_at timestamptz,
  created_at timestamptz default now() not null
);

create index if not exists idx_exchanges_participants on public.exchanges(student_a_id, student_b_id);

alter table public.exchanges enable row level security;

drop policy if exists "Participants can view their exchanges" on public.exchanges;
create policy "Participants can view their exchanges"
  on public.exchanges for select
  using (auth.uid() = student_a_id or auth.uid() = student_b_id);

drop policy if exists "Participants can update their exchanges" on public.exchanges;
create policy "Participants can update their exchanges"
  on public.exchanges for update
  using (auth.uid() = student_a_id or auth.uid() = student_b_id);

-- 6. SESSIONS (Scheduled 1:1 Calendar Meetings)
create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  exchange_id uuid references public.exchanges(id) on delete cascade,
  title text not null,
  host_id uuid not null references public.profiles(id) on delete cascade,
  participant_id uuid not null references public.profiles(id) on delete cascade,
  scheduled_at timestamptz not null,
  duration_minutes int default 60,
  format text not null default 'Google Meet' check (format in ('Campus In-Person', 'Google Meet', 'Hybrid')),
  location_or_url text,
  agenda text,
  status text not null default 'confirmed' check (status in ('scheduled', 'confirmed', 'rescheduled', 'completed', 'cancelled')),
  created_at timestamptz default now() not null
);

create index if not exists idx_sessions_participants on public.sessions(host_id, participant_id);
create index if not exists idx_sessions_time on public.sessions(scheduled_at);

alter table public.sessions enable row level security;

drop policy if exists "Participants can view their sessions" on public.sessions;
create policy "Participants can view their sessions"
  on public.sessions for select
  using (auth.uid() = host_id or auth.uid() = participant_id);

drop policy if exists "Participants can manage their sessions" on public.sessions;
create policy "Participants can manage their sessions"
  on public.sessions for all
  using (auth.uid() = host_id or auth.uid() = participant_id)
  with check (auth.uid() = host_id or auth.uid() = participant_id);

-- 7. CONVERSATIONS & MESSAGES
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  exchange_id uuid references public.exchanges(id) on delete set null,
  participant_one uuid not null references public.profiles(id) on delete cascade,
  participant_two uuid not null references public.profiles(id) on delete cascade,
  last_message_at timestamptz default now() not null,
  created_at timestamptz default now() not null
);

alter table public.conversations enable row level security;

drop policy if exists "Participants can view their conversations" on public.conversations;
create policy "Participants can view their conversations"
  on public.conversations for select
  using (auth.uid() = participant_one or auth.uid() = participant_two);

drop policy if exists "Participants can insert conversations" on public.conversations;
create policy "Participants can insert conversations"
  on public.conversations for insert
  with check (auth.uid() = participant_one or auth.uid() = participant_two);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  is_read boolean default false,
  created_at timestamptz default now() not null
);

create index if not exists idx_messages_conversation on public.messages(conversation_id);

alter table public.messages enable row level security;

drop policy if exists "Participants can view messages" on public.messages;
create policy "Participants can view messages"
  on public.messages for select
  using (
    exists (
      select 1 from public.conversations c
      where c.id = public.messages.conversation_id
      and (c.participant_one = auth.uid() or c.participant_two = auth.uid())
    )
  );

drop policy if exists "Senders can insert messages in their conversations" on public.messages;
create policy "Senders can insert messages in their conversations"
  on public.messages for insert
  with check (
    auth.uid() = sender_id and
    exists (
      select 1 from public.conversations c
      where c.id = conversation_id
      and (c.participant_one = auth.uid() or c.participant_two = auth.uid())
    )
  );

-- 8. REVIEWS
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  exchange_id uuid not null references public.exchanges(id) on delete cascade,
  reviewer_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  rating int not null check (rating >= 1 and rating <= 5),
  tags text[] default '{}',
  comment text,
  created_at timestamptz default now() not null,
  unique (exchange_id, reviewer_id)
);

create index if not exists idx_reviews_recipient on public.reviews(recipient_id);

alter table public.reviews enable row level security;

drop policy if exists "Reviews are viewable by everyone" on public.reviews;
create policy "Reviews are viewable by everyone"
  on public.reviews for select
  using (true);

drop policy if exists "Verified exchange participants can write reviews" on public.reviews;
create policy "Verified exchange participants can write reviews"
  on public.reviews for insert
  with check (
    auth.uid() = reviewer_id and
    exists (
      select 1 from public.exchanges e
      where e.id = exchange_id
      and (e.student_a_id = auth.uid() or e.student_b_id = auth.uid())
    )
  );

-- 9. NOTIFICATIONS
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  message text not null,
  event_type text not null check (event_type in ('swap_request', 'request_accepted', 'request_declined', 'session_scheduled', 'new_message', 'review_received', 'system')),
  related_id text,
  is_read boolean default false,
  created_at timestamptz default now() not null
);

create index if not exists idx_notifications_recipient on public.notifications(recipient_id);

alter table public.notifications enable row level security;

drop policy if exists "Users can view and update their own notifications" on public.notifications;
create policy "Users can view and update their own notifications"
  on public.notifications for all
  using (auth.uid() = recipient_id)
  with check (auth.uid() = recipient_id);

-- 10. SAVED SKILLS
create table if not exists public.saved_skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  target_user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz default now() not null,
  unique (user_id, target_user_id)
);

alter table public.saved_skills enable row level security;

drop policy if exists "Users can manage their saved skills" on public.saved_skills;
create policy "Users can manage their saved skills"
  on public.saved_skills for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 11. PORTFOLIO ITEMS
create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  category text,
  url text,
  image_url text,
  is_public boolean default true,
  created_at timestamptz default now() not null
);

alter table public.portfolio_items enable row level security;

drop policy if exists "Portfolio items viewable if public or owner" on public.portfolio_items;
create policy "Portfolio items viewable if public or owner"
  on public.portfolio_items for select
  using (is_public = true or auth.uid() = user_id);

drop policy if exists "Users can manage their portfolio items" on public.portfolio_items;
create policy "Users can manage their portfolio items"
  on public.portfolio_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 12. USER BLOCKS & REPORTS
create table if not exists public.user_blocks (
  id uuid primary key default gen_random_uuid(),
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  reason text,
  created_at timestamptz default now() not null,
  unique (blocker_id, blocked_id)
);

alter table public.user_blocks enable row level security;

drop policy if exists "Users can manage their blocks" on public.user_blocks;
create policy "Users can manage their blocks"
  on public.user_blocks for all
  using (auth.uid() = blocker_id)
  with check (auth.uid() = blocker_id);
