import { requireUser } from '../session'
import type { Product } from '../products/data'
import { logout, write } from './actions'

type Own = Product & { stock: number, is_published: boolean }

function Editor({ item }: { item?: Own }) {
  return <form action={write}>
    <input type="hidden" name="id" value={item?.id ?? ''}/>
    <label>品名<input required maxLength={60} name="name"
      defaultValue={item?.name}/></label>
    <label>價格<input required name="price" type="number" min="1"
      max="99999" defaultValue={item?.price}/></label>
    <label>庫存<input required name="stock" type="number" min="0"
      max="99999" defaultValue={item?.stock ?? 0}/></label>
    <select name="category" aria-label="分類" defaultValue={item?.category}>
      <option>飲品</option><option>輕食</option>
    </select>
    <label>介紹<input name="description" maxLength={300}
      defaultValue={item?.description}/></label>
    <label><input type="checkbox" name="published"
      defaultChecked={item?.is_published}/>上架</label>
    <button name="mode" value={item ? 'update' : 'create'}>
      {item ? '儲存' : '新增'}
    </button>
  </form>
}

export default async function Admin({ searchParams }: {
  searchParams: Promise<{ status?: string }>
}) {
  const { db, user } = await requireUser()
  const { status } = await searchParams
  const { data, error } = await db.from('products')
    .select('id,name,price,stock,category,description,is_published')
    .eq('owner_id', user.id).order('id').returns<Own[]>()
  return <>
    <form action={logout}>{user.email} <button>登出</button></form>
    <h1>我的商品</h1>
    {status && <p role="status">{status === 'ok' ? '已完成'
      : '操作失敗，請檢查欄位、權限或刪除確認'}</p>}
    <Editor/>
    {error ? '讀取失敗' : !data.length ? '還沒有自己的商品'
      : data.map(p => <article key={p.id}>
        <h2>#{p.id} {p.name} · {p.is_published ? '已上架' : '草稿'}</h2>
        <Editor key={JSON.stringify(p)} item={p}/>
        <form action={write}>
          <input type="hidden" name="id" value={p.id}/>
          <label><input type="checkbox" name="confirm" required/>
            確認刪除 {p.name}</label>
          <button name="mode" value="delete">刪除</button>
        </form>
      </article>)}
  </>
}
