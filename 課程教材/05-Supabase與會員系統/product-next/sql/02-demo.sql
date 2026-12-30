-- 只有管理控制台建立無擁有者的展示資料。
insert into public.products
  (name, price, category, stock, description, owner_id, is_published)
values
  ('美式咖啡',60,'飲品',8,'深焙無糖',null,true),
  ('拿鐵',85,'飲品',3,'鮮奶調和',null,true),
  ('紅茶',40,'飲品',5,'冷泡茶葉',null,true),
  ('三明治',75,'輕食',2,'每日現做',null,true);
select id, name, price from public.products order by id;
