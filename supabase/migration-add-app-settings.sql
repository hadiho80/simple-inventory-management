create table if not exists public.app_settings (
  id integer primary key default 1 check (id = 1),
  default_view text not null default 'table' check (default_view in ('table', 'card')),
  updated_at timestamptz not null default now()
);

insert into public.app_settings (id, default_view)
values (1, 'table')
on conflict (id) do nothing;

drop trigger if exists set_app_settings_updated_at on public.app_settings;
create trigger set_app_settings_updated_at
before update on public.app_settings
for each row
execute function public.set_updated_at();

alter table public.app_settings enable row level security;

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
