import { useEffect, useState } from 'react'

type Product = {
  id: number
  name: string
  price: number
  stock: number
  category: string
  description: string
}

function Card({ item, save, remove, count, change }: {
  item: Product
  save: (p: Product) => void
  remove: () => void
  count: number
  change: (n: number) => void
}) {
  return <article>
    <h2>{item.name}</h2>
    {item.category} · {item.price} 元 · 庫存 {item.stock}
    <p>{item.description}</p>
    <button disabled={!count} onClick={() => change(count - 1)}>減少</button>
    {count} <button disabled={count >= item.stock}
      onClick={() => change(count + 1)}>增加</button>
    <details><summary>修改</summary>
      <Editor item={item} save={save} />
    </details>
    <button onClick={remove}>刪除</button>
  </article>
}

function Editor({ item, save }: {
  item?: Product
  save: (p: Product) => void
}) {
  const [error, setError] = useState('')
  return <form onSubmit={event => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name')).trim()
    if (!name) return setError('請填品名')
    save({
      id: item?.id ?? Date.now(),
      name,
      price: Number(data.get('price')),
      category: String(data.get('category')),
      description: String(data.get('description')),
      stock: Number(data.get('stock'))
    })
    setError('')
    if (!item) form.reset()
  }}>
    <label>品名<input name="name" required defaultValue={item?.name}/></label>
    <label>價格<input name="price" type="number" min="1" required
      defaultValue={item?.price}/></label>
    <label>庫存<input name="stock" type="number" min="0" required
      defaultValue={item?.stock ?? 1}/></label>
    <select aria-label="商品分類" name="category" defaultValue={item?.category}>
      <option>飲品</option><option>輕食</option>
    </select>
    <label>介紹<input name="description" defaultValue={item?.description}/></label>
    <button>{item ? '儲存' : '新增'}</button>
    <span role="alert">{error}</span>
  </form>
}

export default function App() {
  const [items, setItems] = useState<Product[]>([])
  const [counts, setCounts] = useState<Record<number, number>>({})
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [message, setMessage] = useState('載入中')
  useEffect(() => {
    const controller = new AbortController()
    fetch('/products.json', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw Error()
        return response.json()
      })
      .then(data => {
        if (!Array.isArray(data) || !data.every(p =>
          p && typeof p.name === 'string' && typeof p.category === 'string'
          && typeof p.description === 'string' && Number.isInteger(p.id)
          && Number.isInteger(p.price) && p.price > 0
          && Number.isInteger(p.stock) && p.stock >= 0
        ) || new Set(data.map(p => p.id)).size !== data.length) throw Error()
        setItems(data)
        setMessage('')
      })
      .catch(() => {
        if (!controller.signal.aborted) setMessage('載入失敗，請重新整理')
      })
    return () => controller.abort()
  }, [])
  if (message) return <p>{message}</p>

  // 改庫存後，選購件數不能超過新庫存。
  function change(id: number, n: number) {
    setCounts(old => ({ ...old, [id]: n }))
  }
  const visible = items.filter(p => p.name.includes(query.trim())
    && (!category || category === p.category))
  const total = items.reduce((sum, p) =>
    sum + p.price * (counts[p.id] ?? 0), 0)
  return <>
    <h1>商品管理</h1>
    <Editor save={p => setItems([...items, p])}/>
    <input aria-label="搜尋" placeholder="搜尋"
      onChange={e => setQuery(e.target.value)}/>
    <select aria-label="篩選" onChange={e => setCategory(e.target.value)}>
      <option value="">全部</option><option>飲品</option><option>輕食</option>
    </select>
    <h2>合計 {total} 元</h2>
    <main>
      {!visible.length && '找不到商品'}
      {visible.map(p => <Card key={p.id} item={p}
        count={counts[p.id] ?? 0} change={n => change(p.id, n)}
        save={next => {
          setItems(items.map(x => x.id === p.id ? next : x))
          change(p.id, Math.min(counts[p.id] ?? 0, next.stock))
        }}
        remove={() => setItems(items.filter(x => x.id !== p.id))}/>)}
    </main>
  </>
}
