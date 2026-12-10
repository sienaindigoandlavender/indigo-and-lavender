-- Indigo & Lavender shop tables (10 Dec 2026). Run once in the Supabase SQL editor.
-- The site writes with the anon key: anon may INSERT, never SELECT/UPDATE/DELETE. Read them in the dashboard.
create table if not exists il_orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  order_id text not null,
  paypal_order text,
  capture_id text,
  status text,
  total numeric,
  currency text,
  email text,
  name text,
  address text,
  items jsonb,
  note text
);
create table if not exists il_subscribers (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text not null
);
create table if not exists il_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null, -- 'contact' or 'trade'
  name text,
  email text,
  subject text,
  body text,
  data jsonb
);
alter table il_orders enable row level security;
alter table il_subscribers enable row level security;
alter table il_messages enable row level security;
drop policy if exists "anon insert" on il_orders;
drop policy if exists "anon insert" on il_subscribers;
drop policy if exists "anon insert" on il_messages;
create policy "anon insert" on il_orders for insert to anon with check (true);
create policy "anon insert" on il_subscribers for insert to anon with check (true);
create policy "anon insert" on il_messages for insert to anon with check (true);
grant insert on il_orders, il_subscribers, il_messages to anon;
