-- StockFlow Database Schema
-- Version 1: Owner-managed businesses

-- 1. Profiles
create table public.profiles (
  id uuid primary key
    references auth.users(id) on delete cascade,
  full_name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Businesses
create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_by uuid not null
    references auth.users(id),
  created_at timestamptz not null default now()
);

-- 3. Business members (reserved for future use)
create table public.business_members (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null
    references public.businesses(id) on delete cascade,
  user_id uuid not null
    references auth.users(id) on delete cascade,
  role text not null
    check (role in ('owner', 'staff')),
  created_at timestamptz not null default now(),
  unique (business_id, user_id)
);

-- 4. Products
create table public.products (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null
    references public.businesses(id) on delete cascade,
  name text not null,
  sku text not null,
  category text not null
    check (category in (
      'accessories',
      'electronics',
      'office'
    )),
  price numeric(12,2) not null check (price >= 0),
  stock integer not null default 0
    check (stock >= 0),
  minimum_stock integer not null default 0
    check (minimum_stock >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (business_id, sku)
);

-- 5. Sales
create table public.sales (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null
    references public.businesses(id) on delete cascade,
  invoice_number text not null,
  total_amount numeric(12,2) not null
    check (total_amount >= 0),
  status text not null default 'completed'
    check (status in ('completed', 'cancelled')),
  created_by uuid not null
    references auth.users(id),
  created_at timestamptz not null default now(),
  cancelled_by uuid
    references auth.users(id),
  cancelled_at timestamptz,
  unique (business_id, invoice_number)
);

-- 6. Sale items
create table public.sale_items (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null
    references public.sales(id) on delete cascade,
  product_id uuid
    references public.products(id) on delete set null,
  product_name text not null,
  product_sku text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null
    check (unit_price >= 0),
  created_at timestamptz not null default now(),
  unique (sale_id, product_id)
);

-- 7. Stock adjustments
create table public.stock_adjustments (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null
    references public.businesses(id) on delete cascade,
  product_id uuid not null
    references public.products(id) on delete cascade,
  adjustment_type text not null
    check (adjustment_type in ('add', 'remove')),
  quantity integer not null check (quantity > 0),
  reason text not null
    check (char_length(trim(reason)) > 0),
  stock_before integer not null
    check (stock_before >= 0),
  stock_after integer not null
    check (stock_after >= 0),
  created_by uuid not null
    references auth.users(id),
  created_at timestamptz not null default now(),

  check (
    (
      adjustment_type = 'add'
      and stock_after = stock_before + quantity
    )
    or
    (
      adjustment_type = 'remove'
      and stock_after = stock_before - quantity
    )
  )
);

-- Enable Row Level Security

alter table public.profiles
  enable row level security;

alter table public.businesses
  enable row level security;

alter table public.business_members
  enable row level security;

alter table public.products
  enable row level security;

alter table public.sales
  enable row level security;

alter table public.sale_items
  enable row level security;

alter table public.stock_adjustments
  enable row level security;