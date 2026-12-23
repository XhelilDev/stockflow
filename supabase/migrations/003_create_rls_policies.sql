-- StockFlow Row Level Security Policies
-- Version 1: Owner-managed businesses

-- =====================================
-- PROFILES
-- =====================================

create policy "Users can view their own profile"
on public.profiles
for select
to authenticated
using (
  id = (select auth.uid())
);

create policy "Users can create their own profile"
on public.profiles
for insert
to authenticated
with check (
  id = (select auth.uid())
);

create policy "Users can update their own profile"
on public.profiles
for update
to authenticated
using (
  id = (select auth.uid())
)
with check (
  id = (select auth.uid())
);

-- =====================================
-- BUSINESSES
-- =====================================

create policy "Users can manage their own business"
on public.businesses
for all
to authenticated
using (
  created_by = (select auth.uid())
)
with check (
  created_by = (select auth.uid())
);

-- =====================================
-- PRODUCTS
-- =====================================

create policy "Business owners can manage their products"
on public.products
for all
to authenticated
using (
  exists (
    select 1
    from public.businesses
    where businesses.id = products.business_id
      and businesses.created_by = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.businesses
    where businesses.id = products.business_id
      and businesses.created_by = (select auth.uid())
  )
);

-- =====================================
-- SALES
-- =====================================

create policy "Owners can view their sales"
on public.sales
for select
to authenticated
using (
  exists (
    select 1
    from public.businesses
    where businesses.id = sales.business_id
      and businesses.created_by = (select auth.uid())
  )
);

create policy "Owners can create sales"
on public.sales
for insert
to authenticated
with check (
  created_by = (select auth.uid())
  and status = 'completed'
  and cancelled_by is null
  and cancelled_at is null
  and exists (
    select 1
    from public.businesses
    where businesses.id = sales.business_id
      and businesses.created_by = (select auth.uid())
  )
);

create policy "Owners can update their sales"
on public.sales
for update
to authenticated
using (
  exists (
    select 1
    from public.businesses
    where businesses.id = sales.business_id
      and businesses.created_by = (select auth.uid())
  )
)
with check (
  created_by = (select auth.uid())
  and exists (
    select 1
    from public.businesses
    where businesses.id = sales.business_id
      and businesses.created_by = (select auth.uid())
  )
  and (
    (
      status = 'completed'
      and cancelled_by is null
      and cancelled_at is null
    )
    or
    (
      status = 'cancelled'
      and cancelled_by = (select auth.uid())
      and cancelled_at is not null
    )
  )
);

-- =====================================
-- SALE ITEMS
-- =====================================

create policy "Owners can view their sale items"
on public.sale_items
for select
to authenticated
using (
  exists (
    select 1
    from public.sales
    join public.businesses
      on businesses.id = sales.business_id
    where sales.id = sale_items.sale_id
      and businesses.created_by = (select auth.uid())
  )
);

create policy "Owners can create sale items"
on public.sale_items
for insert
to authenticated
with check (
  exists (
    select 1
    from public.sales
    join public.businesses
      on businesses.id = sales.business_id
    join public.products
      on products.id = sale_items.product_id
      and products.business_id = businesses.id
    where sales.id = sale_items.sale_id
      and businesses.created_by = (select auth.uid())
  )
);

-- =====================================
-- STOCK ADJUSTMENTS
-- =====================================

create policy "Owners can view stock adjustments"
on public.stock_adjustments
for select
to authenticated
using (
  exists (
    select 1
    from public.businesses
    where businesses.id = stock_adjustments.business_id
      and businesses.created_by = (select auth.uid())
  )
);

create policy "Owners can create stock adjustments"
on public.stock_adjustments
for insert
to authenticated
with check (
  created_by = (select auth.uid())
  and exists (
    select 1
    from public.businesses
    join public.products
      on products.business_id = businesses.id
    where businesses.id = stock_adjustments.business_id
      and products.id = stock_adjustments.product_id
      and businesses.created_by = (select auth.uid())
  )
);

-- =====================================
-- BUSINESS MEMBERS
-- =====================================

-- RLS is enabled.
-- No policies in Version 1.
-- Reserved for future multi-user support.