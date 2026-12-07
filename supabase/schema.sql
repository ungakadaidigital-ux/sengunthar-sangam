-- =====================================================================
-- Sengunthar Maligai — Supabase schema (run once in Supabase SQL Editor)
-- Privacy: store ID proof as "type + last 4 digits" only (e.g. "Aadhaar ****1234").
-- =====================================================================

create extension if not exists "pgcrypto";

create table if not exists rooms (
  id            uuid primary key default gen_random_uuid(),
  room_no       text unique not null,
  room_type     text not null,
  ac            boolean not null default false,
  capacity      int  not null default 2,
  daily_rate    int  not null default 0,
  monthly_rate  int  not null default 0,
  status        text not null default 'available'
                check (status in ('available','occupied','maintenance')),
  notes         text
);

create table if not exists booking_requests (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  name          text not null,
  phone         text not null,
  stay_type     text not null check (stay_type in ('daily','monthly')),
  room_type     text,
  check_in      date,
  check_out_text text,
  guests        int,
  member_no     text,
  note          text,
  status        text not null default 'new'
                check (status in ('new','contacted','confirmed','rejected'))
);

create table if not exists stays (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  room_id       uuid not null references rooms(id),
  guest_name    text not null,
  phone         text not null,
  id_proof      text,
  stay_type     text not null check (stay_type in ('daily','monthly')),
  check_in      date not null,
  check_out     date,
  rate          int  not null default 0,
  deposit       int  not null default 0,
  status        text not null default 'active' check (status in ('active','closed'))
);

create table if not exists payments (
  id            uuid primary key default gen_random_uuid(),
  stay_id       uuid not null references stays(id) on delete cascade,
  paid_on       date not null default current_date,
  amount        int  not null,
  kind          text not null check (kind in ('deposit','rent','refund')),
  mode          text,
  note          text
);

-- ---------- Row Level Security ----------
alter table rooms             enable row level security;
alter table booking_requests  enable row level security;
alter table stays             enable row level security;
alter table payments          enable row level security;

-- Public website visitors may ONLY submit a booking request (cannot read anything).
drop policy if exists "public can submit request" on booking_requests;
create policy "public can submit request" on booking_requests
  for insert to anon
  with check (status = 'new');

-- Logged-in staff (Supabase Auth users) have full access.
drop policy if exists "staff all rooms" on rooms;
create policy "staff all rooms" on rooms for all to authenticated using (true) with check (true);

drop policy if exists "staff all requests" on booking_requests;
create policy "staff all requests" on booking_requests for all to authenticated using (true) with check (true);

drop policy if exists "staff all stays" on stays;
create policy "staff all stays" on stays for all to authenticated using (true) with check (true);

drop policy if exists "staff all payments" on payments;
create policy "staff all payments" on payments for all to authenticated using (true) with check (true);

-- Sample rooms (edit/delete in the admin panel or here)
insert into rooms (room_no, room_type, ac, capacity, daily_rate, monthly_rate) values
 ('101','AC Double',true,2,1200,18000),
 ('102','AC Double',true,2,1200,18000),
 ('201','Non-AC Double',false,2,700,11000),
 ('202','Non-AC Double',false,2,700,11000),
 ('301','Family',true,4,1800,27000)
on conflict (room_no) do nothing;
