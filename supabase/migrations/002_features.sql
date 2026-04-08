-- ============================================================
-- The Founder Games — Migration 002: Features
-- Covers everything added after the initial schema:
--   • teachers table
--   • students business profile columns
--   • inquiries table
--   • active_tracker_jacker table
--   • increment_student_xp RPC
--   • district_standings RPC
--   • RLS policies for all new/updated tables
-- ============================================================

-- ============================================================
-- TEACHERS
-- ============================================================
create table if not exists teachers (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null default '',
  email       text not null unique,
  class_code  text not null default '',
  created_at  timestamptz not null default now()
);

-- Add missing columns to existing teachers table (safe if already present)
alter table teachers add column if not exists email       text not null default '';
alter table teachers add column if not exists class_code  text not null default '';

-- Make email unique if not already (ignore if constraint exists)
do $$ begin
  alter table teachers add constraint teachers_email_unique unique (email);
exception when duplicate_object then null;
end $$;

alter table teachers enable row level security;

create policy "teachers_read_own" on teachers
  for select using (auth.uid() = id);

create policy "teachers_insert_own" on teachers
  for insert with check (auth.uid() = id);

create policy "teachers_update_own" on teachers
  for update using (auth.uid() = id);

-- ============================================================
-- STUDENTS — business profile columns
-- ============================================================
alter table students add column if not exists business_name      text    not null default '';
alter table students add column if not exists niche_statement    text    not null default '';
alter table students add column if not exists customer_persona   text    not null default '';
alter table students add column if not exists mvp_description    text    not null default '';
alter table students add column if not exists product_url        text    not null default '';
alter table students add column if not exists launch_date        text    not null default '';
alter table students add column if not exists total_users        text    not null default '';

-- ============================================================
-- SUBMISSIONS — teacher read/update policies
-- ============================================================

-- Teachers need to read submissions for their students
create policy "submissions_teacher_read" on submissions
  for select using (
    exists (
      select 1 from students s
      join districts d on d.class_code = s.class_code
      where s.id = submissions.student_id
        and d.teacher_id = auth.uid()
    )
  );

-- Teachers need to update submission status (approve/revision)
create policy "submissions_teacher_update" on submissions
  for update using (
    exists (
      select 1 from students s
      join districts d on d.class_code = s.class_code
      where s.id = submissions.student_id
        and d.teacher_id = auth.uid()
    )
  );

-- Teachers need to insert badges for students they approve
create policy "badges_teacher_insert" on badges
  for insert with check (
    exists (
      select 1 from students s
      join districts d on d.class_code = s.class_code
      where s.id = badges.student_id
        and d.teacher_id = auth.uid()
    )
  );

create policy "badges_teacher_upsert" on badges
  for update using (
    exists (
      select 1 from students s
      join districts d on d.class_code = s.class_code
      where s.id = badges.student_id
        and d.teacher_id = auth.uid()
    )
  );

-- ============================================================
-- INQUIRIES
-- ============================================================
create table if not exists inquiries (
  id                uuid primary key default gen_random_uuid(),
  first_name        text not null default '',
  last_name         text not null default '',
  email             text not null default '',
  phone             text not null default '',
  school_district   text not null default '',
  role              text not null default '',
  delivery_format   text not null default '',
  student_estimate  text not null default '',
  how_heard         text not null default '',
  message           text not null default '',
  created_at        timestamptz not null default now()
);

alter table inquiries enable row level security;

-- Public insert (inquiry form — no auth required)
create policy "inquiries_public_insert" on inquiries
  for insert with check (true);

-- ============================================================
-- ACTIVE TRACKER JACKER
-- ============================================================
create table if not exists active_tracker_jacker (
  id            uuid primary key default gen_random_uuid(),
  class_code    text not null unique,
  challenge_id  text not null,
  message       text not null,
  active        boolean not null default true,
  launched_at   timestamptz not null default now()
);

alter table active_tracker_jacker enable row level security;

-- Teachers can manage TJ for their class
create policy "tj_teacher_all" on active_tracker_jacker
  for all using (
    exists (
      select 1 from districts d
      where d.class_code = active_tracker_jacker.class_code
        and d.teacher_id = auth.uid()
    )
  );

-- Students can read active TJ for their class
create policy "tj_student_read" on active_tracker_jacker
  for select using (
    exists (
      select 1 from students s
      where s.class_code = active_tracker_jacker.class_code
        and s.id = auth.uid()
    )
  );

-- ============================================================
-- DISTRICTS — teacher write policy
-- ============================================================
create policy "districts_teacher_insert" on districts
  for insert with check (auth.uid() = teacher_id);

create policy "districts_teacher_update" on districts
  for update using (auth.uid() = teacher_id);

-- ============================================================
-- STUDENTS — teacher read policy (to list class students)
-- ============================================================
create policy "students_teacher_read" on students
  for select using (
    exists (
      select 1 from districts d
      where d.class_code = students.class_code
        and d.teacher_id = auth.uid()
    )
  );

-- Students can insert their own row (signup)
create policy "students_insert_own" on students
  for insert with check (auth.uid() = id);

-- ============================================================
-- RPC: increment_student_xp
-- Called by approval flow to add XP to a student atomically
-- ============================================================
create or replace function increment_student_xp(
  p_student_id uuid,
  p_xp         integer
)
returns void
language plpgsql
security definer
as $$
begin
  update students
  set total_xp = total_xp + p_xp
  where id = p_student_id;
end;
$$;

-- ============================================================
-- RPC: district_standings
-- Returns districts ranked by sum of student XP
-- ============================================================
create or replace function district_standings()
returns table (
  district_id   uuid,
  district_name text,
  total_xp      bigint,
  member_count  bigint
)
language sql
security definer
as $$
  select
    d.id          as district_id,
    d.name        as district_name,
    coalesce(sum(s.total_xp), 0) as total_xp,
    count(s.id)   as member_count
  from districts d
  left join students s on s.class_code = d.class_code
  group by d.id, d.name
  order by total_xp desc;
$$;
