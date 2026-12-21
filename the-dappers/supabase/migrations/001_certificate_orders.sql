-- ============================================================================
-- THE DAPPERS 2027 — Gift Certificates & Telegram Payment Verification Schema
-- Target: Supabase (PostgreSQL 15+)
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Main orders table
create table if not exists public.certificate_orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  serial text,

  -- Certificate content
  package_id text,
  package_title text,
  price_label text,
  amount_uah integer,
  bonus text,
  recipient_name text,
  sender_name text,
  wish text,

  -- Delivery details (only telegram, email, envelope — no Instagram Direct / Viber)
  certificate_type text not null default 'electronic'
    check (certificate_type in ('electronic', 'envelope')),
  delivery_channel text not null default 'telegram'
    check (delivery_channel in ('telegram', 'email', 'envelope')),
  delivery_contact text,
  client_phone text,
  client_telegram text,

  -- Client Telegram session bound via `/start <order_code>`
  client_tg_chat_id bigint,
  client_tg_username text,
  client_tg_first_name text,

  -- Payment & receipt verification lifecycle
  payment_method text not null default 'online'
    check (payment_method in ('online', 'cash')),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'receipt_submitted', 'paid', 'rejected', 'cash_reserved')),
  receipt_file_id text,
  receipt_file_type text
    check (receipt_file_type is null or receipt_file_type in ('photo', 'document')),
  receipt_mime_type text,
  receipt_caption text,
  receipt_submitted_at timestamptz,

  -- Admin moderation in ADMIN_CHAT_ID
  admin_message_id bigint,
  admin_reviewed_by bigint,
  admin_reviewed_by_name text,
  admin_reviewed_at timestamptz,
  admin_note text,

  -- Certificate fulfillment status
  delivery_status text not null default 'awaiting_payment'
    check (delivery_status in ('awaiting_payment', 'ready_to_send', 'sent', 'cancelled')),
  paid_at timestamptz,
  sent_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.certificate_orders is
  'Gift certificate orders for THE DAPPERS with Telegram bot receipt verification.';

-- 2. Audit trail for status transitions & bot actions
create table if not exists public.certificate_order_events (
  id uuid primary key default gen_random_uuid(),
  order_code text not null references public.certificate_orders(order_code) on delete cascade,
  event_type text not null,
  actor_tg_id bigint,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 3. Indexes for fast bot lookups
create index if not exists idx_certificate_orders_client_chat
  on public.certificate_orders (client_tg_chat_id, updated_at desc);

create index if not exists idx_certificate_orders_payment_status
  on public.certificate_orders (payment_status, created_at desc);

create index if not exists idx_certificate_order_events_code
  on public.certificate_order_events (order_code, created_at desc);

-- 4. Automatic updated_at trigger
create or replace function public.set_certificate_orders_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_certificate_orders_updated_at on public.certificate_orders;
create trigger trg_certificate_orders_updated_at
  before update on public.certificate_orders
  for each row
  execute function public.set_certificate_orders_updated_at();

-- 5. Row Level Security (bot uses SUPABASE_SERVICE_ROLE_KEY which bypasses RLS)
alter table public.certificate_orders enable row level security;
alter table public.certificate_order_events enable row level security;

-- Revoke direct anonymous access by default; open explicit policies only if needed later
revoke all on table public.certificate_orders from anon, authenticated;
revoke all on table public.certificate_order_events from anon, authenticated;
