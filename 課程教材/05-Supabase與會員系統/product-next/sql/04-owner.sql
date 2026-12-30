begin;
grant select, delete on public.products to authenticated;
-- 不能指定或變更擁有者。新增時由資料庫填入登入者識別碼。
grant insert (name, price, category, stock, description, is_published),
      update (name, price, category, stock, description, is_published)
on public.products to authenticated;
create policy own_read on public.products for select to authenticated
  using (owner_id = (select auth.uid()));
create policy own_create on public.products for insert to authenticated
  with check (owner_id = (select auth.uid()));
create policy own_update on public.products for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy own_delete on public.products for delete to authenticated
  using (owner_id = (select auth.uid()));
commit;
