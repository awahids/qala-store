-- RasaStore schema (run on your Supabase project SQL editor if recreating).
-- Tables are prefixed with store_ and use public-read RLS.

create table if not exists public.store_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  icon text,
  sort int default 0,
  created_at timestamptz default now()
);

create table if not exists public.store_products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  brand text,
  category_id uuid references public.store_categories(id) on delete set null,
  price numeric(12,2) not null default 0,
  original_price numeric(12,2),
  unit text default 'pcs',
  image_url text,
  rating numeric(2,1) default 0,
  review_count int default 0,
  is_featured boolean default false,
  is_promo boolean default false,
  is_bestseller boolean default false,
  badge text,
  short_desc text,
  description text,
  created_at timestamptz default now()
);

create index if not exists idx_store_products_category on public.store_products(category_id);

alter table public.store_categories enable row level security;
alter table public.store_products enable row level security;

drop policy if exists "public read categories" on public.store_categories;
create policy "public read categories" on public.store_categories for select using (true);

drop policy if exists "public read products" on public.store_products;
create policy "public read products" on public.store_products for select using (true);

-- IMPORTANT: RLS policy is not enough — the anon role also needs table-level GRANT,
-- otherwise PostgREST returns "permission denied" and the app shows empty data.
grant usage on schema public to anon, authenticated;
grant select on public.store_categories to anon, authenticated;
grant select on public.store_products to anon, authenticated;

-- See README.md for the seed INSERT statements (categories + sample products).
