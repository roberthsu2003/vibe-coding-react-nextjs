# 範例 4｜模擬失敗的網路

「載入失敗」的畫面平常很難看到，你可能從來沒有確認過。本章用假的回應，讓它隨時出現。

**開始前要有**　完成範例 2。

**本章位置**　`src/App.test.tsx`

## 你要懂的 20%

![用假的 fetch 分別回傳成功、空清單與失敗](../../../共用資源/images/f-mock.svg)

模擬（Mock）是用假的東西代替外部服務，像消防演習使用假的火警。好處是每次結果都相同，也能指定失敗。

它的限制是：**假的成功不代表真的服務正常**，所以發布前仍要實際操作一次。

**看懂這幾行**

```tsx
vi.stubGlobal('fetch', vi.fn(async () =>
  new Response(JSON.stringify(body), { status })))

expect(await screen.findByText('找不到商品')).toBeVisible()
```

- 第一段把瀏覽器的 `fetch` 換成假的。
- `findBy` 會等待文字出現，適合載入後才顯示的內容。`getBy` 只找一次，不會等待。

## 交給 AI 的 80%

```text
新增 src/App.test.tsx，測試現有的 App，不要修改 App.tsx：
用 vi.stubGlobal 模擬 fetch，分成三個測試：
1. 回傳紅茶一筆，畫面出現紅茶的標題。
2. 回傳空陣列，畫面出現「找不到商品」。
3. 狀態碼 500 且內容是空陣列，畫面出現「載入失敗，請重新整理」。
假資料的欄位要和 Product 型別一致，每個測試後還原 fetch。
先讀 App.tsx 確認畫面上實際使用的文字。
```

畫面文字以你自己的作品為準。

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 中斷網路後執行 `npm test` | 全部通過，證明沒有連到外部 |
| 把 `App.tsx` 檢查 `response.ok` 的那段暫時移除 | 第三個測試失敗，畫面變成「找不到商品」 |
| 復原後執行 `npm test` 和 `npm run build` | 都成功 |
| 執行 `npm run dev`，把 `public/products.json` 暫時改名 | 畫面實際顯示載入失敗 |

把檔名改回來，提交「加入載入狀態測試」。

**不對時這樣說**　「第三個測試出現空清單的文字，不是載入失敗。請先檢查 App 有沒有判斷 response.ok，不要修改測試的預期答案。」

## 換你試試

請 AI 加入第四個測試：`fetch` 直接丟出錯誤，模擬完全沒有網路。畫面應該也是「載入失敗」。

## 確認你懂了

為什麼不在測試裡呼叫真正的服務？

<details>
<summary>看答案</summary>

真正的服務可能很慢、會改變資料，也無法要求它剛好在測試時故障。結果不固定的測試，失敗時分不出是誰的問題。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/App.test.tsx</summary>

```tsx
import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import App from './App'

const tea = {
  id: 3, name: '紅茶', price: 40, stock: 5,
  category: '飲品', description: '冷泡茶葉'
}

function fakeFetch(body: unknown, status = 200) {
  vi.stubGlobal('fetch', vi.fn(async () =>
    new Response(JSON.stringify(body), { status })))
}

it('讀到商品就顯示卡片', async () => {
  fakeFetch([tea])
  render(<App />)
  expect(await screen.findByRole('heading', { name: '紅茶' })).toBeVisible()
})

it('空清單顯示找不到商品', async () => {
  fakeFetch([])
  render(<App />)
  expect(await screen.findByText('找不到商品')).toBeVisible()
})

it('伺服器失敗時顯示載入失敗', async () => {
  // 內容刻意給空陣列，確認程式有先檢查狀態碼。
  fakeFetch([], 500)
  render(<App />)
  expect(await screen.findByText('載入失敗，請重新整理')).toBeVisible()
})
```

</details>

[上一篇｜範例 3](範例3-自訂Hook測試.md) · [返回單元](主題.md) · [返回選修 F](../README.md)
