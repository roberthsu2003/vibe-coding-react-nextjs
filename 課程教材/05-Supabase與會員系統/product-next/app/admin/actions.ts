'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireUser, session } from '../session'
import { parseProduct } from '../validate'

export async function logout() {
  const db = await session(true)
  const { error } = await db.auth.signOut({ scope: 'local' })
  redirect(error ? '/admin?status=error' : '/login')
}

export async function write(form: FormData) {
  const { db, user } = await requireUser(true)
  const id = Number(form.get('id'))
  const mode = form.get('mode')
  const fail = '/admin?status=error'
  const table = db.from('products')
  if (mode !== 'create' && (!Number.isSafeInteger(id) || id < 1)) redirect(fail)
  if (mode === 'delete') {
    if (form.get('confirm') !== 'on') redirect(fail)
    const result = await table.delete().eq('id', id)
      .eq('owner_id', user.id).select('id').single()
    if (result.error) redirect(fail)
  } else {
    const base = parseProduct(form)
    const category = form.get('category')
    const stock = Number(form.get('stock'))
    const description = String(form.get('description') ?? '').trim()
    if (!base || !String(form.get('stock') ?? '').trim()
      || !Number.isInteger(stock) || stock < 0 || stock > 99999
      || description.length > 300
      || (category !== '飲品' && category !== '輕食')) redirect(fail)
    const row = { ...base, category, stock, description,
      is_published: form.get('published') === 'on' }
    if (mode !== 'create' && mode !== 'update') redirect(fail)
    // 由資料庫決定新增者，更新時再比對目前使用者。
    const query = mode === 'create' ? table.insert(row)
      : table.update(row).eq('id', id).eq('owner_id', user.id)
    const result = await query.select('id').single()
    if (result.error) redirect(fail)
  }
  revalidatePath('/', 'layout')
  redirect('/admin?status=ok')
}
