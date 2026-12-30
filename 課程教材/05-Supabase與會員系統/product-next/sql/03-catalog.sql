-- 僅允許呼叫固定查詢，不授予匿名訪客原表權限。
begin;
create function public.catalog()
returns table(id integer, name text, price integer,
              category text, description text)
language sql stable security definer set search_path = ''
as $$
  select p.id, p.name, p.price, p.category, p.description
  from public.products p where p.is_published order by p.id
$$;
revoke all on function public.catalog() from public;
grant execute on function public.catalog() to anon, authenticated;
commit;
