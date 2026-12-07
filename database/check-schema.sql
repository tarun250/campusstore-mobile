-- Run as the database owner. All demo writes are rolled back.
begin;

do $$
declare
  demo_category integer;
  demo_product integer;
  demo_created_at timestamptz;
begin
  insert into public.category (name, image)
  values ('Schema check', 'https://placehold.co/360x208/png')
  returning id, created_at into demo_category, demo_created_at;
  assert demo_category is not null and demo_created_at is not null, 'Category defaults failed';

  insert into public.products (name, image, quantity, price, category_id)
  values ('Schema sample', 'https://placehold.co/360x208/png', '1 item', 0, demo_category)
  returning id into demo_product;
  assert demo_product is not null, 'Product identity failed';

  begin
    insert into public.category (name, image) values (null, 'https://placehold.co/360x208/png');
    raise exception 'Null name was accepted';
  exception when not_null_violation then null;
  end;

  begin
    insert into public.category (name, image) values ('Schema check', 'https://placehold.co/360x208/png');
    raise exception 'Duplicate name was accepted';
  exception when unique_violation then null;
  end;

  begin
    update public.products set price = -1 where id = demo_product;
    raise exception 'Negative price was accepted';
  exception when check_violation then null;
  end;

  begin
    update public.products set category_id = -1 where id = demo_product;
    raise exception 'Missing category reference was accepted';
  exception when foreign_key_violation then null;
  end;

  begin
    delete from public.category where id = demo_category;
    raise exception 'Referenced category was deleted';
  exception when foreign_key_violation then null;
  end;

  assert (select count(*) from pg_class where oid in ('public.category'::regclass, 'public.products'::regclass) and relrowsecurity) = 2,
    'RLS must be enabled on both tables';
end $$;

select 'Schema checks passed: identity, constraints, relationship and RLS' as result;
rollback;
