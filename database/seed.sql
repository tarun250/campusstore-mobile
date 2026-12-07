-- These HTTPS raster placeholders can be replaced with campus-owned photography.
begin;

insert into public.category (name, image)
values
  ('Lecture Kit', 'https://placehold.co/360x208/E4EACF/173C32/png?text=Lecture%20Kit'),
  ('Study Breaks', 'https://placehold.co/360x208/F8E3CB/173C32/png?text=Study%20Breaks'),
  ('Desk Gear', 'https://placehold.co/360x208/EDE2F2/173C32/png?text=Desk%20Gear'),
  ('Bottle Bar', 'https://placehold.co/360x208/DDEEF0/173C32/png?text=Bottle%20Bar'),
  ('Dorm Corner', 'https://placehold.co/360x208/F1E6DA/173C32/png?text=Dorm%20Corner')
on conflict (name) do nothing;

with catalogue (category_name, name, image, quantity, price) as (
  values
    ('Lecture Kit', 'Grid Notebook', 'https://placehold.co/360x208/E4EACF/173C32/png?text=Grid%20Notebook', '120 pages', 119.00),
    ('Lecture Kit', 'Gel Pen Set', 'https://placehold.co/360x208/E4EACF/173C32/png?text=Gel%20Pen%20Set', 'Pack of 3', 89.00),
    ('Lecture Kit', 'Index Cards', 'https://placehold.co/360x208/E4EACF/173C32/png?text=Index%20Cards', 'Pack of 50', 59.00),
    ('Lecture Kit', 'Highlighter Duo', 'https://placehold.co/360x208/E4EACF/173C32/png?text=Highlighter%20Duo', 'Pack of 2', 79.00),
    ('Lecture Kit', 'Graph Pad', 'https://placehold.co/360x208/E4EACF/173C32/png?text=Graph%20Pad', '40 sheets', 109.00),
    ('Study Breaks', 'Cocoa Trail Mix', 'https://placehold.co/360x208/F8E3CB/173C32/png?text=Cocoa%20Trail%20Mix', '60 g pouch', 69.00),
    ('Study Breaks', 'Sesame Rice Crackers', 'https://placehold.co/360x208/F8E3CB/173C32/png?text=Sesame%20Rice%20Crackers', '45 g pack', 49.00),
    ('Study Breaks', 'Jaggery Peanut Bar', 'https://placehold.co/360x208/F8E3CB/173C32/png?text=Jaggery%20Peanut%20Bar', '35 g bar', 39.00),
    ('Study Breaks', 'Roasted Makhana', 'https://placehold.co/360x208/F8E3CB/173C32/png?text=Roasted%20Makhana', '50 g pouch', 75.00),
    ('Desk Gear', 'Clip-On Reading Lamp', 'https://placehold.co/360x208/EDE2F2/173C32/png?text=Clip-On%20Reading%20Lamp', '1 lamp', 349.00),
    ('Desk Gear', 'Focus Timer', 'https://placehold.co/360x208/EDE2F2/173C32/png?text=Focus%20Timer', '1 timer', 249.00),
    ('Desk Gear', 'Foldable Book Stand', 'https://placehold.co/360x208/EDE2F2/173C32/png?text=Foldable%20Book%20Stand', '1 stand', 279.00),
    ('Bottle Bar', 'Steel Water Bottle', 'https://placehold.co/360x208/DDEEF0/173C32/png?text=Steel%20Water%20Bottle', '750 mL', 399.00),
    ('Bottle Bar', 'Iced Coffee Tumbler', 'https://placehold.co/360x208/DDEEF0/173C32/png?text=Iced%20Coffee%20Tumbler', '450 mL', 259.00),
    ('Bottle Bar', 'Glass Tea Infuser', 'https://placehold.co/360x208/DDEEF0/173C32/png?text=Glass%20Tea%20Infuser', '350 mL', 329.00)
)
insert into public.products (category_id, name, image, quantity, price)
select category.id, catalogue.name, catalogue.image, catalogue.quantity, catalogue.price
from catalogue
join public.category on category.name = catalogue.category_name
on conflict (category_id, name) do nothing;

commit;
