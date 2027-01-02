# 範例 4｜把重複的狀態邏輯抽成 Hook

好幾個地方都有「展開／收合」，也有好幾個地方要記住輸入內容。本章把相同的做法集中起來。

**開始前要有**　完成範例 6。

**本章位置**　`src/hooks/` 與 `src/components/HooksDemo.tsx`

## 你要懂的 20%

自訂 Hook 是名稱以 `use` 開頭的函式，裡面可以使用 `useState` 等功能。

**共用的是做法，不是資料。** 像同一份食譜，兩個人各煮一鍋，你加鹽不會影響我的那一鍋。

使用時有兩條規定：只能在元件或其他 Hook 的最上層呼叫，不能放進 `if` 或迴圈。

**看懂這幾行**

```ts
export function useToggle(initial = false) {
  const [on, setOn] = useState(initial)
  const toggle = () => setOn(value => !value)
  return { on, toggle }
}
```

- 裡面就是平常的狀態寫法，只是搬到函式裡。
- 回傳目前的值，以及改變它的方法。

## 交給 AI 的 80%

```text
1. 新增 src/hooks/useToggle.ts：管理開關，回傳 on 和 toggle，可設定初始值。
2. 新增 src/hooks/useStoredText.ts：接收名稱和初始文字，
   從 localStorage 讀取，改變時存回，重新整理後仍保留。
3. 新增 src/components/HooksDemo.tsx 並顯示在 App：
   咖啡說明預設收合，紅茶說明預設展開，兩者各自開關。
   另有一個「交班備註」輸入欄，使用 useStoredText。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 按「咖啡說明」 | 只有咖啡展開，紅茶不受影響 |
| 再按一次 | 咖啡收合 |
| 在備註輸入「補牛奶」，重新整理 | 文字還在 |
| 清空備註，重新整理 | 保持空白 |

通過後提交「加入自訂 Hook」。

**不對時這樣說**　「按咖啡說明時紅茶也跟著改變。請確認兩個說明各自呼叫一次 useToggle，沒有共用同一個結果。」

## 換你試試

請 AI 找出第 3 階段作品中適合抽成 Hook 的邏輯，說明理由。如果只有一個地方使用，就先不要抽出。

## 確認你懂了

兩個元件都使用 `useStoredText('shop-note')`，在其中一個輸入，另一個會立刻更新嗎？

<details>
<summary>看答案</summary>

不會。它們各有自己的狀態，只在重新整理時讀到相同的儲存內容。需要同步顯示時，把狀態放到共同的上層元件，或使用下一章的 Context。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/hooks/useToggle.ts</summary>

```ts
import { useState } from 'react'

export function useToggle(initial = false) {
  const [on, setOn] = useState(initial)
  const toggle = () => setOn(value => !value)
  return { on, toggle }
}
```

</details>

<details>
<summary>參考程式｜src/hooks/useStoredText.ts</summary>

```ts
import { useEffect, useState } from 'react'

export function useStoredText(key: string, initial = '') {
  const [text, setText] = useState(() => localStorage.getItem(key) ?? initial)
  useEffect(() => {
    localStorage.setItem(key, text)
  }, [key, text])
  return [text, setText] as const
}
```

</details>

<details>
<summary>參考程式｜src/components/HooksDemo.tsx</summary>

```tsx
import { useStoredText } from '../hooks/useStoredText'
import { useToggle } from '../hooks/useToggle'

export function HooksDemo() {
  const coffee = useToggle()
  const tea = useToggle(true)
  const [note, setNote] = useStoredText('shop-note')
  return <section>
    <button onClick={coffee.toggle}>咖啡說明</button>
    {coffee.on && <p>深焙無糖</p>}
    <button onClick={tea.toggle}>紅茶說明</button>
    {tea.on && <p>冷泡茶葉</p>}
    <label>交班備註
      <input value={note} onChange={e => setNote(e.target.value)} />
    </label>
  </section>
}
```

</details>

[上一篇｜範例 6](範例6-children與組合模式.md) · [返回單元](主題.md) · [下一篇｜範例 3](範例3-Context與狀態共享.md)
