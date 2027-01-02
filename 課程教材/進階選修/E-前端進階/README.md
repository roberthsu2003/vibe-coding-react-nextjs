# 選修 E｜保留商品搜尋條件

店員搜尋紅茶後，把網址傳給同事，同事卻看到全部商品。重新整理之後，自己的搜尋也不見了。本章讓搜尋條件跟著網址走。

**開始前要有**　第 3 階段 `product-react` 的練習副本，做法見[選修總覽](../README.md)。

**本章位置**　`src/App.tsx`

## 你要懂的 20%

狀態（State）像寫在手上的筆記，重新整理就洗掉了。網址像便條紙，可以保存，也能交給別人。

![輸入同時更新狀態與網址，重新整理時由網址還原](../../共用資源/images/e-url-state.svg)

網址 `?` 後面的部分稱為查詢參數（Query Parameter），例如 `?q=紅茶`。**網址會留在瀏覽紀錄，也會被分享**，所以只放搜尋字這類公開內容，不放庫存備註或會員資料。

**看懂這幾行**

```tsx
const [query, setQuery] = useState(() =>
  new URL(window.location.href).searchParams.get('q') ?? '')
```

- 第一次顯示時，從網址拿出 `q` 當作初始值。
- `?? ''` 表示網址沒有 `q` 時，用空白。

```tsx
window.history.replaceState(window.history.state, '', url)
```

- 更新網址列，但不重新載入，也不增加「上一頁」的紀錄。

## 交給 AI 的 80%

```text
修改 src/App.tsx，讓搜尋條件保留在網址：
開啟頁面時，由網址參數 q 取得搜尋初始值，並顯示在輸入欄。
輸入時同步更新網址，使用 replaceState，不要增加瀏覽紀錄。
清空搜尋時移除 q，但保留網址中的其他參數。
分類、件數、合計和編輯功能都不要改變。不要安裝新套件。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 開啟 `/?from=menu`，輸入「紅茶」 | 網址同時有 `from=menu` 和 `q` |
| 重新整理 | 輸入欄仍是紅茶，只有一張卡片 |
| 複製網址到新分頁 | 看到相同的結果 |
| 清空搜尋 | 四張卡片，網址剩下 `from=menu` |
| 按瀏覽器的「上一頁」 | 回到進入前的頁面，不會一個字一個字倒退 |
| 執行 `npm run build` | 成功 |

網址列可能把中文顯示成 `%E7%B4%85…`，這是正常的編碼。通過後提交「搜尋條件保留在網址」。

**不對時這樣說**　「重新整理後商品有篩選，輸入欄卻是空的。請讓輸入欄的 value 使用同一個搜尋狀態。」

## 換你試試

請 AI 把分類也存進網址的 `category`。搜尋「紅茶」並選「輕食」，在新分頁應看到「找不到商品」。

再想想：有人把網址改成 `?category=飛機` 會怎樣？

<details>
<summary>核對想法</summary>

網址可以被任意修改。讀取後要確認是「飲品」或「輕食」，其他值當成「全部」。

</details>

## 確認你懂了

既然網址可以保存資料，為什麼還需要 `query` 狀態？

<details>
<summary>看答案</summary>

React 靠狀態知道何時要更新畫面。改變網址不會讓 React 重新繪製，所以輸入時兩邊都要更新。

</details>

## 延伸單元與學習順序

選一個目前最需要的單元，不必全部做完。

| 順序 | 單元 | 什麼時候需要 |
| --- | --- | --- |
| 1 | [用 tsc 執行 TypeScript](00-HTML-CSS-Node-TypeScript/README.md) | 想知道 TypeScript 怎麼變成瀏覽器能執行的程式 |
| 2 | [看懂 TypeScript 設定](03-TypeScript配置/主題.md) | 看到 `tsconfig.json` 就緊張 |
| 3 | [TypeScript 語法](08-TypeScript語法/主題.md) | 看不懂編輯器的紅色波浪線 |
| 4 | [React 進階](09-React/主題.md) | 元件變多，程式開始重複 |
| 5 | [Vite 進階設定](Vite進階與優化/主題.md) | 要區分開發與正式環境 |
| 6 | [Remix 與 React Router](06-remix/主題.md) | 想比較 Next.js 以外的做法 |
| 隨時 | [Tailwind CSS 入門](00-HTML-TailwindCSS/README.md) | 看到 `p-4 text-xl` 這類樣式 |

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/App.tsx 完整內容</summary>

```tsx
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
  const [query, setQuery] = useState(() =>
    new URL(window.location.href).searchParams.get('q') ?? '')

  function search(value: string) {
    setQuery(value)
    const url = new URL(window.location.href)
    if (value) url.searchParams.set('q', value)
    else url.searchParams.delete('q')
    window.history.replaceState(window.history.state, '', url)
  }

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
    <input aria-label="搜尋" placeholder="搜尋" value={query}
      onChange={e => search(e.target.value)}/>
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
```

</details>

[上一條｜選修 D](../D-Supabase進階/README.md) · [返回選修總覽](../README.md) · [下一條｜選修 F](../F-測試與維護/README.md)
