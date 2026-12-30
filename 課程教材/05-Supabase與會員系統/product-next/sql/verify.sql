-- 在練習專案用兩個已註冊的帳號測試。把兩組 UUID 換成實際值。
-- 全部測試都在交易內，結束時復原。
begin;
set local role authenticated;
set local "request.jwt.claim.sub" = '00000000-0000-0000-0000-000000000001';
insert into public.products(name, price, category, stock, description)
values ('權限測試', 60, '飲品', 8, '測試');
select set_config('shop.id', max(id)::text, true) from public.products;

set local role anon;
do $$
begin
  if has_table_privilege('public.products','select')
    or has_table_privilege('public.products','insert')
    or has_table_privilege('public.products','update')
    or has_table_privilege('public.products','delete')
    or exists (select from public.catalog()
               where id = current_setting('shop.id')::int)
  then raise exception '訪客權限異常'; end if;
end $$;

set local role authenticated;
set local "request.jwt.claim.sub" = '00000000-0000-0000-0000-000000000002';
do $$
declare target int := current_setting('shop.id')::int;
begin
  if exists (select from public.products where id = target)
    then raise exception '讀到別人的草稿'; end if;
  update public.products set price = 1 where id = target;
  if found then raise exception '改到別人的商品'; end if;
  delete from public.products where id = target;
  if found then raise exception '刪到別人的商品'; end if;
  insert into public.products(name,price,category,stock,description)
    values ('乙的草稿',40,'飲品',2,'測試');
end $$;

set local "request.jwt.claim.sub" = '00000000-0000-0000-0000-000000000001';
do $$
declare target int := current_setting('shop.id')::int;
begin
  update public.products set price = 61, is_published = true where id = target;
  if not found then raise exception '無法上架'; end if;
end $$;
set local role anon;
do $$
begin
  if not exists (select from public.catalog()
    where id = current_setting('shop.id')::int and price = 61)
    then raise exception '未出現在型錄'; end if;
end $$;
set local role authenticated;
do $$
begin
  delete from public.products where id = current_setting('shop.id')::int;
  if not found then raise exception '無法刪除'; end if;
end $$;
rollback;
