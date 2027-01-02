# 範例 3｜單獨測試 Hook

數量規則被三個畫面共用。與其測三次畫面，不如直接測試那條規則。

**開始前要有**　完成範例 2，認識[自訂 Hook](../../E-前端進階/09-React/範例4-自訂Hooks.md)。

**本章位置**　`src/useCount.ts` 與 `src/useCount.test.ts`

## 你要懂的 20%

Hook 只能在元件裡執行，不能直接呼叫。`renderHook` 會準備一個看不見的元件來執行它。

改變狀態的動作要放在 `act` 裡面，意思是「等 React 更新完再往下」。

**看懂這幾行**

```ts
const { result } = renderHook(() => useCount(2))
act(() => result.current.change(5))
expect(result.current.count).toBe(2)
```

- `result.current` 永遠是最新的內容。
- 不要先把 `count` 取出來存放，那會是舊的值。

## 交給 AI 的 80%

```text
1. 新增 src/useCount.ts：接收庫存，管理從 0 開始的數量，
   change(step) 可增加或減少，結果限制在 0 到庫存之間。
2. 新增 src/useCount.test.ts，用 renderHook 和 act 測試庫存 2：
   減 1 後是 0，加 5 後是 2。
不要修改 Counter.tsx。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 執行 `npm test` | 全部通過 |
| 移除下限的限制 | 失敗，得到 -1 |
| 移除上限的限制 | 失敗，得到 5 |
| 復原後再執行 | 全部通過 |

通過後提交「加入數量 Hook 測試」。

**不對時這樣說**　「呼叫 change 之後數量還是 0。請確認有用 act，並且每次都從 result.current 讀取最新的值。」

## 換你試試

請 AI 讓 `Counter` 改用 `useCount`，先不要修改測試。範例 2 的測試應該仍然通過，這就是測試帶來的安心。

## 確認你懂了

只有一個元件使用的 Hook，需要單獨測試嗎？

<details>
<summary>看答案</summary>

通常不用，測試那個元件就會一起檢查到。規則複雜，或有多個元件共用時，再單獨測試。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/useCount.ts</summary>

```ts
import { useState } from 'react'

export function useCount(stock: number) {
  const [count, setCount] = useState(0)
  const change = (step: number) =>
    setCount(old => Math.min(stock, Math.max(0, old + step)))
  return { count, change }
}
```

</details>

<details>
<summary>參考程式｜src/useCount.test.ts</summary>

```ts
import { act, renderHook } from '@testing-library/react'
import { expect, it } from 'vitest'
import { useCount } from './useCount'

it('數量維持在 0 到庫存之間', () => {
  const { result } = renderHook(() => useCount(2))

  act(() => result.current.change(-1))
  expect(result.current.count).toBe(0)
  act(() => result.current.change(5))
  expect(result.current.count).toBe(2)
})
```

</details>

[上一篇｜範例 2](範例2-React元件測試.md) · [返回單元](主題.md) · [下一篇｜範例 4](範例4-Mock與外部依賴.md)
