create extension if not exists "pgcrypto";

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) > 0),
  price integer not null check (price >= 0),
  unit text not null default 'pcs' check (char_length(trim(unit)) > 0),
  photo_url text,
  location text not null default 'toko',
  stock integer not null default 1 check (stock >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  id integer primary key default 1 check (id = 1),
  default_view text not null default 'table' check (default_view in ('table', 'card')),
  updated_at timestamptz not null default now()
);

insert into public.app_settings (id, default_view)
values (1, 'table')
on conflict (id) do nothing;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_items_updated_at on public.items;
create trigger set_items_updated_at
before update on public.items
for each row
execute function public.set_updated_at();

drop trigger if exists set_app_settings_updated_at on public.app_settings;
create trigger set_app_settings_updated_at
before update on public.app_settings
for each row
execute function public.set_updated_at();

alter table public.items enable row level security;
alter table public.app_settings enable row level security;

drop policy if exists "Guest can read items" on public.items;
create policy "Guest can read items"
on public.items for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated admin can create items" on public.items;
create policy "Authenticated admin can create items"
on public.items for insert
to authenticated
with check (true);

drop policy if exists "Authenticated admin can update items" on public.items;
create policy "Authenticated admin can update items"
on public.items for update
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated admin can delete items" on public.items;
create policy "Authenticated admin can delete items"
on public.items for delete
to authenticated
using (true);

drop policy if exists "Guest can read app settings" on public.app_settings;
create policy "Guest can read app settings"
on public.app_settings for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated admin can update app settings" on public.app_settings;
create policy "Authenticated admin can update app settings"
on public.app_settings for all
to authenticated
using (true)
with check (id = 1);

create index if not exists items_name_idx on public.items using gin (to_tsvector('simple', name));
create index if not exists items_location_idx on public.items (location);
create index if not exists items_price_idx on public.items (price);
create index if not exists items_unit_idx on public.items (unit);
