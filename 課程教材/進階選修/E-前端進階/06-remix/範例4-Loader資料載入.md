# 範例 4｜用 loader 讀取商品

開啟商品頁時，資料應該已經在裡面，不要先看到空白。

**開始前要有**　完成範例 3。

**本章位置**　`app/routes/products.tsx`

## 你要懂的 20%

![loader 負責讀取，action 負責送出](../../../共用資源/images/e-remix.svg)

`loader` 在頁面顯示**之前**於伺服器執行，回傳的資料交給元件。它和 Next.js 伺服器元件的 `await` 做同一件事，只是獨立寫成一個函式。

**回傳的內容都會送到瀏覽器**，所以不要回傳整筆資料，只挑需要的欄位。

**看懂這幾行**

```tsx
export async function loader() {
  return { products: [{ id: 3, name: '紅茶', price: 40 }] }
}

export default function Products({ loaderData }: Route.ComponentProps) {
```

- `loader` 是固定的名稱，框架會自動呼叫。
- 回傳的內容出現在 `loaderData`。
- `Route` 型別由工具自動產生，打錯欄位會有紅線。

## 交給 AI 的 80%

```text
新增 app/routes/products.tsx 並在 routes.ts 和導覽列登記：
用 loader 回傳美式咖啡 60 元、紅茶 40 元，只有編號、品名、價格。
頁面用 loaderData 顯示清單，型別使用 ./+types/products 的 Route。
不要使用 useEffect 或 useState。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 點選「商品」 | 兩件商品和價格 |
| 檢視網頁原始碼 | 找得到「紅茶」，代表由伺服器產生 |
| 在 loader 加入 `console.log('讀取商品')` | 直接開啟頁面時，訊息出現在終端機 |
| 執行 `npm run typecheck` | 沒有錯誤 |

移除 `console.log`，提交「加入商品頁」。

**不對時這樣說**　「編輯器找不到 ./+types/products。請先執行 npm run typecheck 產生型別，並確認 routes.ts 已經登記這個頁面。」

## 換你試試

請 AI 支援 `/products?q=紅茶`，在 loader 由 `request.url` 讀取條件。找不到時顯示「找不到商品」。

## 確認你懂了

在 loader 回傳庫存，但畫面沒有顯示，顧客看得到嗎？

<details>
<summary>看答案</summary>

看得到。`loaderData` 會送到瀏覽器，打開開發人員工具就能找到。不想公開的欄位，不要從 loader 回傳。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜app/routes/products.tsx</summary>

```tsx
import type { Route } from './+types/products'

export async function loader() {
  return {
    products: [
      { id: 1, name: '美式咖啡', price: 60 },
      { id: 3, name: '紅茶', price: 40 }
    ]
  }
}

export default function Products({ loaderData }: Route.ComponentProps) {
  return <main className="p-8">
    <h1 className="text-2xl font-bold">商品</h1>
    <ul>{loaderData.products.map(p =>
      <li key={p.id}>{p.name} {p.price} 元</li>)}</ul>
  </main>
}
```

</details>

<details>
<summary>參考程式｜app/routes.ts（完成範例 5 之後）</summary>

```ts
import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
  index('routes/home.tsx'),
  route('about', 'routes/about.tsx'),
  route('products', 'routes/products.tsx'),
  route('contact', 'routes/contact.tsx')
] satisfies RouteConfig
```

</details>

[上一篇｜範例 3](範例3-路由與頁面.md) · [返回單元](主題.md) · [下一篇｜範例 5](範例5-Action表單處理.md)
