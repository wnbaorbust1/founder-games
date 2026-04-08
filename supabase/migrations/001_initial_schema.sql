-- ============================================================
-- The Founder Games — Initial Schema
-- ============================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ============================================================
-- DISTRICTS
-- ============================================================
create table if not exists districts (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  class_code  text not null unique,
  teacher_id  uuid not null,
  total_xp    integer not null default 0,
  created_at  timestamptz not null default now()
);

-- ============================================================
-- STUDENTS
-- ============================================================
create table if not exists students (
  id             uuid primary key default gen_random_uuid(),
  name           text not null,
  email          text not null unique,
  class_code     text not null,
  founder_type   text not null default '',
  founder_motto  text not null default '',
  total_xp       integer not null default 0,
  current_arena  integer not null default 1,
  district_id    uuid references districts(id) on delete set null,
  created_at     timestamptz not null default now()
);

-- ============================================================
-- MODULES
-- ============================================================
create table if not exists modules (
  id                    integer primary key,
  title                 text not null,
  arena                 integer not null check (arena between 1 and 4),
  xp_reward             integer not null,
  badge_name            text not null,
  tracker_jacker_risk   text not null check (tracker_jacker_risk in ('LOW','MEDIUM','HIGH','NONE'))
);

-- Seed all 30 modules
insert into modules (id, title, arena, xp_reward, badge_name, tracker_jacker_risk) values
  (1,  'Welcome to The Founder Games',  1, 200,  'Pioneer',                'LOW'),
  (2,  'Identify Your Niche',           1, 250,  'Scout',                  'LOW'),
  (3,  'Map Your Audience',             1, 300,  'Strategist',             'MEDIUM'),
  (4,  'Research AI Tools',             1, 300,  'Tech Scout',             'MEDIUM'),
  (5,  'Set SMART Goals',               1, 250,  'Strategist',             'LOW'),
  (6,  'Design Your MVP',               1, 350,  'Architect',              'HIGH'),
  (7,  'Week 1 Reflection',             1, 200,  'Reflector',              'LOW'),
  (8,  'Prompt Engineering 101',        2, 350,  'Prompt Master',          'MEDIUM'),
  (9,  'Data Collection Strategy',      2, 350,  'Intelligence',           'HIGH'),
  (10, 'Build Your First Prototype',    2, 400,  'Builder',                'HIGH'),
  (11, 'User Testing Basics',           2, 350,  'Analyst',                'MEDIUM'),
  (12, 'Iterate and Improve',           2, 350,  'Adapter',                'HIGH'),
  (13, 'AI Ethics and Responsibility',  2, 300,  'Guardian',               'LOW'),
  (14, 'Week 2 Reflection',             2, 200,  'Veteran',                'LOW'),
  (15, 'Scale Your Solution',           3, 400,  'Architect',              'HIGH'),
  (16, 'Integration Strategies',        3, 400,  'Engineer',               'HIGH'),
  (17, 'Automation Deep Dive',          3, 400,  'Automation',             'HIGH'),
  (18, 'Performance Optimization',      3, 400,  'Optimizer',              'HIGH'),
  (19, 'Security and Privacy',          3, 350,  'Guardian',               'LOW'),
  (20, 'Documentation',                 3, 350,  'Scholar',                'MEDIUM'),
  (21, 'Week 3 Reflection',             3, 200,  'Warrior',                'LOW'),
  (22, 'Marketing Your AI',             4, 450,  'Herald',                 'MEDIUM'),
  (23, 'Pricing Strategies',            4, 450,  'Economist',              'HIGH'),
  (24, 'Launch Preparation',            4, 450,  'Commander',              'MEDIUM'),
  (25, 'Soft Launch',                   4, 500,  'Pioneer',                'HIGH'),
  (26, 'Gather Launch Feedback',        4, 450,  'Oracle',                 'MEDIUM'),
  (27, 'Final Refinements',             4, 400,  'Craftsman',              'LOW'),
  (28, 'Full Launch Day',               4, 600,  'Champion',               'NONE'),
  (29, 'Post-Launch Analysis',          4, 500,  'Analyst',                'LOW'),
  (30, 'Celebrate and Plan Ahead',      4, 1000, 'Founder Games Champion', 'NONE')
on conflict (id) do nothing;

-- ============================================================
-- SUBMISSIONS
-- ============================================================
create table if not exists submissions (
  id              uuid primary key default gen_random_uuid(),
  student_id      uuid not null references students(id) on delete cascade,
  module_id       integer not null references modules(id) on delete cascade,
  submission_url  text not null default '',
  reflection      text not null default '',
  xp_earned       integer not null default 0,
  status          text not null default 'pending' check (status in ('pending','approved','revision')),
  submitted_at    timestamptz not null default now(),
  unique (student_id, module_id)
);

-- ============================================================
-- BADGES
-- ============================================================
create table if not exists badges (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references students(id) on delete cascade,
  module_id   integer not null references modules(id) on delete cascade,
  badge_name  text not null,
  earned_at   timestamptz not null default now(),
  unique (student_id, module_id)
);

-- ============================================================
-- INDEXES
-- ============================================================
create index if not exists idx_students_class_code   on students(class_code);
create index if not exists idx_students_district_id  on students(district_id);
create index if not exists idx_submissions_student   on submissions(student_id);
create index if not exists idx_submissions_module    on submissions(module_id);
create index if not exists idx_submissions_status    on submissions(status);
create index if not exists idx_badges_student        on badges(student_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table students    enable row level security;
alter table submissions enable row level security;
alter table badges      enable row level security;
alter table districts   enable row level security;
alter table modules     enable row level security;

-- Modules are public (read-only)
create policy "modules_public_read" on modules
  for select using (true);

-- Districts are public (read-only for now)
create policy "districts_public_read" on districts
  for select using (true);

-- Students can read their own row
create policy "students_read_own" on students
  for select using (auth.uid() = id);

-- Students can update their own row
create policy "students_update_own" on students
  for update using (auth.uid() = id);

-- Students can read their own submissions
create policy "submissions_read_own" on submissions
  for select using (auth.uid() = student_id);

-- Students can insert their own submissions
create policy "submissions_insert_own" on submissions
  for insert with check (auth.uid() = student_id);

-- Students can read their own badges
create policy "badges_read_own" on badges
  for select using (auth.uid() = student_id);
