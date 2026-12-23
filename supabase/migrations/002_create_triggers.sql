-- Automatically update the updated_at timestamp

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Products updated_at trigger

create trigger set_products_updated_at
before update on public.products
for each row
execute function public.set_updated_at();

-- Profiles updated_at trigger

create trigger set_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();