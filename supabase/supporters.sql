-- Supabase → SQL Editor → New query → энэ кодыг бүтнээр нь ажиллуулна (Run)

create table if not exists public.supporters (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(btrim(name)) between 1 and 40),
  message    text check (message is null or char_length(message) <= 200),
  cups       int  not null check (cups in (1, 2, 4)),
  created_at timestamptz not null default now()
);

-- RLS: хэн ч уншиж, шинээр нэмж чадна. Засах, устгах эрх хэнд ч байхгүй.
alter table public.supporters enable row level security;

drop policy if exists "supporters_select_all" on public.supporters;
create policy "supporters_select_all" on public.supporters
  for select to anon, authenticated using (true);

drop policy if exists "supporters_insert_all" on public.supporters;
create policy "supporters_insert_all" on public.supporters
  for insert to anon, authenticated with check (true);

-- Realtime: шинэ хандив бусад зочдын дэлгэцэнд шууд гарна
alter publication supabase_realtime add table public.supporters;
