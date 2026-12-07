begin;

-- Expose the public schema in the Data API settings for the development project.
grant usage on schema public to anon, authenticated;
revoke all on table public.category, public.products from public, anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;

alter table public.category enable row level security;
alter table public.products enable row level security;

-- Replace only these named policies if this script is run again.
drop policy if exists "Read campus categories" on public.category;
create policy "Read campus categories" on public.category
  for select to anon, authenticated using (true);

drop policy if exists "Read campus products" on public.products;
create policy "Read campus products" on public.products
  for select to anon, authenticated using (true);

commit;
