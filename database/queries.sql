-- Run after seed.sql in the SQL Editor.
select id, name, image, created_at from public.category order by name;
select id, name, category_id, quantity, price, image from public.products order by name;

select p.id, p.name, p.quantity, p.price
from public.products p
join public.category c on c.id = p.category_id
where c.name = 'Lecture Kit'
order by p.name;

select id, name from public.products where name ilike '%note%' order by name;

select id, name, price from public.products where price < 100 order by price, name;
select id, name, price from public.products order by price, name;

select p.name as product, c.name as category
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

select c.name, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.name;

update public.products
set image = 'https://placehold.co/360x208/D4E6AF/173C32/png?text=Grid%20Notebook'
where name = 'Grid Notebook'
  and category_id = (select id from public.category where name = 'Lecture Kit')
returning id, name, image;

select p.id, p.name, p.image
from public.products p
join public.category c on c.id = p.category_id
where c.name = 'Lecture Kit' and p.name = 'Grid Notebook';
