# 範例 2｜像顧客一樣測試元件

庫存只有兩件，顧客卻可以一直按「增加」。本章讓電腦替你按按鈕，確認上限有效。

**開始前要有**　完成範例 1。

**本章位置**　`src/Counter.tsx`、`src/Counter.test.tsx`、`src/test/setup.ts`

## 你要懂的 20%

測試元件時，**只做顧客做得到的事**：看文字、按按鈕、輸入內容。不要檢查內部的狀態名稱，否則只是整理程式，測試就會失敗。

每個測試都是三個步驟：準備畫面 → 操作 → 確認結果。

**看懂這幾行**

```tsx
render(<Counter stock={2} />)
const add = screen.getByRole('button', { name: '增加' })
await user.click(add)
expect(screen.getByRole('status')).toHaveTextContent('1')
```

- `getByRole` 用「按鈕，名稱是增加」尋找，和螢幕閱讀器的方式相同。找不到就代表按鈕名稱不清楚。
- `await` 等待點擊後的更新完成。

## 交給 AI 的 80%

```text
1. 新增 src/test/setup.ts：載入 @testing-library/jest-dom/vitest，
   每個測試後執行 cleanup，並還原 vi.stubGlobal 的內容。
2. 在 vitest.config.ts 加入 setupFiles 指向它。
3. 新增 src/Counter.tsx：接收 stock，用 <output> 顯示數量，
   「增加」按鈕到達庫存上限時停用。
4. 新增 src/Counter.test.tsx：庫存 2 時連按兩次，
   數量依序是 1、2，最後按鈕停用。
用角色和名稱尋找元素，不要用 class 或測試專用的 id。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 執行 `npm test` | 全部通過 |
| 把上限判斷的 `>=` 改成 `>` | 測試失敗，按鈕沒有停用 |
| 把狀態變數改成別的名稱 | 測試仍然通過 |
| 把按鈕文字改成「加入」 | 測試失敗，因為顧客看到的內容改變了 |

復原後提交「加入數量元件測試」。

**不對時這樣說**　「測試出現 document is not defined。請檢查 vitest.config.ts 的 environment 是否為 jsdom。」

## 換你試試

加入「減少」按鈕的測試：數量是 0 時必須停用。先寫測試看它失敗，再請 AI 完成功能。

## 確認你懂了

改變狀態變數名稱，測試為什麼不該失敗？

<details>
<summary>看答案</summary>

顧客看到的結果完全相同。測試應該保護行為，而不是限制程式怎麼寫，這樣之後才敢整理程式。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/Counter.tsx</summary>

```tsx
import { useState } from 'react'

export function Counter({ stock }: { stock: number }) {
  const [count, setCount] = useState(0)
  return <div>
    <output>{count}</output>
    <button disabled={count >= stock} onClick={() => setCount(count + 1)}>
      增加
    </button>
  </div>
}
```

</details>

<details>
<summary>參考程式｜src/Counter.test.tsx</summary>

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { Counter } from './Counter'

it('加到庫存上限就不能再加', async () => {
  const user = userEvent.setup()
  render(<Counter stock={2} />)
  const add = screen.getByRole('button', { name: '增加' })

  await user.click(add)
  expect(screen.getByRole('status')).toHaveTextContent('1')
  await user.click(add)
  expect(screen.getByRole('status')).toHaveTextContent('2')
  expect(add).toBeDisabled()
})
```

</details>

<details>
<summary>參考程式｜src/test/setup.ts</summary>

```ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// 每個測試結束都清空畫面與假資料，避免互相影響。
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
```

</details>

<details>
<summary>參考程式｜vitest.config.ts</summary>

```ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: { environment: 'jsdom', setupFiles: './src/test/setup.ts' }
})
```

</details>

[上一篇｜範例 1](範例1-純函式單元測試.md) · [返回單元](主題.md) · [下一篇｜範例 3](範例3-自訂Hook測試.md)
