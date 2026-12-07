-- Run as the database owner after permissions.sql.
select role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') as can_select,
  has_table_privilege(role_name, table_name, 'INSERT') as can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') as can_update,
  has_table_privilege(role_name, table_name, 'DELETE') as can_delete
from (values ('anon'), ('authenticated')) roles(role_name)
cross join (values ('public.category'), ('public.products')) catalogue(table_name)
order by role_name, table_name;

select tablename, policyname, roles, cmd, qual
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename, policyname;

select relname, relrowsecurity
from pg_class
where oid in ('public.category'::regclass, 'public.products'::regclass)
order by relname;
