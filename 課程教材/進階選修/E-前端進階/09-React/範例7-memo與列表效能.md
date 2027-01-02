# 範例 7｜清單的 key 與重新繪製

在清單最前面插入新品後，店員寫給拿鐵的備註跑到別的商品上。本章先修正這個問題，再觀察重新繪製。

**開始前要有**　完成範例 3。

**本章位置**　`src/components/ListDemo.tsx`

## 你要懂的 20%

**先求正確：key 是商品的身分證。** React 用 `key` 辨認「這一列是同一件商品」。用排列順序當 key，前面插入一筆後，每個人的號碼都變了，輸入內容就會對錯人。

**再談效能：重新繪製不等於變慢。** 父元件更新時，子元件預設會跟著執行一次，通常非常快。`memo` 可以在 Props 相同時略過。

**看懂這幾行**

```tsx
const Row = memo(function Row({ name }: { name: string }) { … })

{items.map(p => <Row key={p.id} name={p.name} />)}
```

- `key` 用資料本身的編號，不用 `map` 的順序。
- `memo` 比較前後的 Props，相同就沿用上次的畫面。

## 交給 AI 的 80%

```text
新增 src/components/ListDemo.tsx 並顯示在 App：
清單有美式咖啡和拿鐵，每一列有品名和備註輸入欄。
「插入新品」在最前面加入一筆，編號不可重複。
「來客」按鈕只讓另一個數字加一，和清單無關。
Row 用 memo 包住，執行時用 console.log 印出品名，方便觀察。
key 使用商品編號。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 在拿鐵的備註輸入「少冰」，再按「插入新品」 | 「少冰」仍在拿鐵那一列 |
| 清空 Console，按三次「來客」 | 沒有新的繪製紀錄 |
| 按「插入新品」 | 只印出新品 |
| 把 `key` 暫時改成順序，重做第一項 | 備註跑到錯的商品 |

復原後提交「加入清單 key 練習」。開發模式第一次載入時，紀錄可能出現兩次，這是 React 的檢查機制。

**不對時這樣說**　「插入新品後備註對錯商品。請檢查 key 是不是用了陣列順序，改用商品自己的 id。」

## 換你試試

拿掉 `memo`，再按「來客」觀察紀錄，然後復原。你感覺得到速度差異嗎？

## 確認你懂了

清單只會顯示，永遠不會新增、刪除或排序，可以用順序當 key 嗎？

<details>
<summary>看答案</summary>

可以，這時順序不會改變。但需求常常會變，資料有編號時直接使用編號比較安全。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/components/ListDemo.tsx</summary>

```tsx
import { memo, useState } from 'react'

const Row = memo(function Row({ name }: { name: string }) {
  console.log('繪製', name)
  return <li>{name} <input aria-label={`${name}備註`} /></li>
})

export function ListDemo() {
  const [items, setItems] = useState([
    { id: 1, name: '美式咖啡' }, { id: 2, name: '拿鐵' }
  ])
  const [count, setCount] = useState(0)
  const add = () => setItems(old =>
    [{ id: old.length + 1, name: `新品${old.length + 1}` }, ...old])
  return <section>
    <button onClick={() => setCount(count + 1)}>來客 {count}</button>
    <button onClick={add}>插入新品</button>
    <ul>{items.map(p => <Row key={p.id} name={p.name} />)}</ul>
  </section>
}
```

</details>

[上一篇｜範例 3](範例3-Context與狀態共享.md) · [返回單元](主題.md) · [下一篇｜範例 2](範例2-useMemo與useCallback.md)
