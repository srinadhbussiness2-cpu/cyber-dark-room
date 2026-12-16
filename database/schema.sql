-- Run in the Supabase SQL editor. Row Level Security is enabled with no public
-- policies: only the server (service-role key) can read or write enquiries.
create table if not exists business_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new'
    check (status in ('new','contacted','qualified','in_progress','closed','not_relevant','spam')),
  full_name text not null,
  company text,
  email text not null,
  phone text,
  service text not null,
  description text not null,
  contact_method text not null
);

create table if not exists student_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new'
    check (status in ('new','contacted','qualified','in_progress','closed','not_relevant','spam')),
  full_name text not null,
  email text not null,
  phone text,
  course text not null,
  background text,
  mode text not null,
  message text
);

alter table business_enquiries enable row level security;
alter table student_enquiries enable row level security;
