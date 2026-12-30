begin;
create table public.products (
  id integer generated always as identity primary key,
  name text not null check (char_length(trim(name)) between 1 and 60),
  price integer not null check (price between 1 and 99999),
  category text not null check (category in ('飲品', '輕食')),
  stock integer not null check (stock between 0 and 99999),
  description text not null check (char_length(description) <= 300),
  owner_id uuid default auth.uid() references auth.users on delete cascade,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.products enable row level security;
revoke all on public.products from public, anon, authenticated;
commit;
