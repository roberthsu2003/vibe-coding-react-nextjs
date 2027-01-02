# 範例 2｜有證據才做效能調整

AI 很喜歡替每個函式加上 `useCallback`。本章讓你看懂它的作用，並學會拒絕不需要的最佳化。

**開始前要有**　完成範例 7。

**本章位置**　`src/components/MemoDemo.tsx`

## 你要懂的 20%

![資料沒變的元件可以略過重新繪製](../../../共用資源/images/e-memo.svg)

元件每次執行，都會產生**新的清單和新的函式**，即使內容一模一樣。`memo` 會因此以為 Props 變了。

| 工具 | 記住什麼 |
| --- | --- |
| `useMemo` | 計算的**結果** |
| `useCallback` | **函式**本身 |
| `memo` | 元件的**畫面** |

三個要互相配合才有效果。單獨加上 `useCallback`，接收的元件沒有用 `memo`，就等於沒有作用。

**看懂這幾行**

```tsx
const names = useMemo(
  () => items.filter(n => n.includes(query)), [query])
```

- 後面的 `[query]` 是依賴清單：只有 `query` 改變才重新計算。
- 漏寫依賴會得到舊的結果，這比變慢更嚴重。

## 交給 AI 的 80%

```text
新增 src/components/MemoDemo.tsx 並顯示在 App：
「來客」按鈕讓數字加一，另有一個篩選輸入欄。
Menu 用 memo 包住，接收篩選後的品名清單和 pick 函式，
執行時用 console.log 印出「繪製 Menu」，點選品名後顯示選擇結果。
清單用 useMemo，pick 用 useCallback，依賴要正確。
用註解說明每一個最佳化在避免什麼，不要加入多餘的最佳化。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 清空 Console，按三次「來客」 | 沒有「繪製 Menu」 |
| 在篩選輸入「茶」 | 繪製一次，只剩紅茶 |
| 點選紅茶 | 顯示選擇結果，沒有繪製 Menu |
| 拿掉 `useCallback`，再按「來客」 | 每次都繪製 |

復原後提交「加入效能觀察」。

**不對時這樣說**　「改變篩選後清單沒有更新。請檢查 useMemo 的依賴清單有沒有包含 query。」

## 換你試試

請 AI 檢查第 3 階段作品需不需要 `useMemo`。合理的答案應該是「四件商品不需要」。如果它建議加入，請它提出量測的數據。

## 確認你懂了

四件商品的清單，加上 `useMemo` 會更快嗎？

<details>
<summary>看答案</summary>

感覺不出差異，反而多了要維護的依賴清單。先用 React DevTools 的 Profiler 或實際操作找到明顯變慢的地方，再加入。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/components/MemoDemo.tsx</summary>

```tsx
import { memo, useCallback, useMemo, useState } from 'react'

const Menu = memo(function Menu({ names, pick }: {
  names: string[]
  pick: (name: string) => void
}) {
  console.log('繪製 Menu')
  return <ul>{names.map(n =>
    <li key={n}><button onClick={() => pick(n)}>{n}</button></li>)}</ul>
})

const items = ['美式咖啡', '拿鐵', '紅茶', '三明治']

export function MemoDemo() {
  const [count, setCount] = useState(0)
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState('')
  const names = useMemo(() => items.filter(n => n.includes(query)), [query])
  const pick = useCallback((name: string) => setPicked(name), [])

  return <section>
    <button onClick={() => setCount(count + 1)}>來客 {count}</button>
    <input aria-label="篩選" value={query}
      onChange={e => setQuery(e.target.value)} />
    <Menu names={names} pick={pick} />
    <p>選擇：{picked || '尚未選擇'}</p>
  </section>
}
```

</details>

[上一篇｜範例 7](範例7-memo與列表效能.md) · [返回單元](主題.md) · [返回選修 E](../README.md)
