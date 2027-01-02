# 範例 1｜用 Ref 記住不用顯示的東西

店員按「開始搜尋」，游標應該直接跳到輸入欄。這件事不需要改變任何文字，適合用 Ref。

**開始前要有**　完成範例 0。

**本章位置**　`src/components/FocusDemo.tsx`

## 你要懂的 20%

![State 改變會重新繪製，Ref 改變不會](../../../共用資源/images/e-ref-state.svg)

`useRef` 像口袋，可以一直放著東西，但**放進去或換掉都不會更新畫面**。常見用途有兩種：

- 記住畫面上的某個元素，例如輸入欄。
- 記住計時器的編號，之後才能停止它。

判斷方法：顧客需要看到嗎？需要就用 State，不需要就用 Ref。

**看懂這幾行**

```tsx
const input = useRef<HTMLInputElement>(null)

<input ref={input} />
<button onClick={() => input.current?.focus()}>開始搜尋</button>
```

- 內容放在 `.current`。
- `?.` 表示輸入欄存在才執行，還沒出現時就略過。

## 交給 AI 的 80%

```text
新增 src/components/FocusDemo.tsx 並顯示在 App：
1. 一個搜尋輸入欄和「開始搜尋」按鈕，按下後游標移到輸入欄。
2. 一個沖泡計時器，顯示「沖泡 N 秒」，有開始和停止按鈕。
   秒數用 useState，計時器編號用 useRef。
   連按開始不可以變快，元件離開畫面時要停止計時。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 按「開始搜尋」後直接打字 | 文字進入輸入欄 |
| 按「開始」等三秒 | 秒數每秒加一 |
| 連按三次「開始」 | 速度不變，仍是每秒加一 |
| 按「停止」 | 秒數不再增加 |
| 再按「開始」 | 從目前的秒數繼續 |

通過後提交「加入 Ref 練習」。

**不對時這樣說**　「連按開始後秒數越跑越快。請在開始前檢查 Ref 是否已經有計時器，有的話就不再建立。」

## 換你試試

請 AI 暫時把秒數改用 Ref 保存，觀察畫面。秒數其實有增加，畫面卻不動。看完復原。

## 確認你懂了

計時器編號為什麼不放在一般變數 `let timer`？

<details>
<summary>看答案</summary>

元件每次重新繪製都會重新執行，一般變數會回到初始值，就找不到原本的計時器。Ref 在重新繪製之間會保留內容。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/components/FocusDemo.tsx</summary>

```tsx
import { useEffect, useRef, useState } from 'react'

export function FocusDemo() {
  const input = useRef<HTMLInputElement>(null)
  const timer = useRef<number | null>(null)
  const [seconds, setSeconds] = useState(0)

  function start() {
    if (timer.current !== null) return
    timer.current = window.setInterval(() => setSeconds(s => s + 1), 1000)
  }
  function stop() {
    if (timer.current !== null) window.clearInterval(timer.current)
    timer.current = null
  }
  useEffect(() => stop, [])

  return <section>
    <input ref={input} aria-label="搜尋商品" />
    <button onClick={() => input.current?.focus()}>開始搜尋</button>
    <p>沖泡 {seconds} 秒</p>
    <button onClick={start}>開始</button>
    <button onClick={stop}>停止</button>
  </section>
}
```

</details>

[上一篇｜範例 0](範例0-建立進階練習專案.md) · [返回單元](主題.md) · [下一篇｜範例 5](範例5-表單與受控元件進階.md)
