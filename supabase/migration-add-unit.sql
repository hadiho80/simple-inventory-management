alter table public.items
add column if not exists unit text not null default 'pcs';

alter table public.items
drop constraint if exists items_unit_check;

alter table public.items
add constraint items_unit_check check (char_length(trim(unit)) > 0);

create index if not exists items_unit_idx on public.items (unit);
