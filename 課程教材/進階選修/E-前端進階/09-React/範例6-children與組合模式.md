# 範例 6｜用 children 做可重複使用的外框

「今日推薦」和「補貨提醒」外框一樣，裡面完全不同。本章做一個能裝任何內容的面板。

**開始前要有**　完成範例 5。

**本章位置**　`src/components/PanelDemo.tsx`

## 你要懂的 20%

`children` 就是**寫在元件標籤中間的內容**。元件像相框，不在意裡面放哪張照片。

如果想用 Props 控制每一種變化，會出現 `showList`、`showButton`、`listColor` 等一長串開關。改用 `children`，由使用的人決定內容，相框就不必修改。

**看懂這幾行**

```tsx
<Panel title="補貨提醒" footer={<button>知道了</button>}>
  <ul><li>拿鐵</li></ul>
</Panel>
```

- 中間的清單會成為 `children`。
- `footer` 也可以傳入一段畫面，適合放在固定位置的內容。

## 交給 AI 的 80%

```text
新增 src/components/PanelDemo.tsx 並顯示在 App：
Panel 元件接收 title、children，以及可省略的 footer，型別用 ReactNode。
沒有 footer 時不要留下空白區塊。
用同一個 Panel 做出兩個面板：
「今日推薦」裡面是一段文字；「補貨提醒」裡面是清單，底部有按鈕。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 查看畫面 | 兩個面板外框相同，內容不同 |
| 檢查「今日推薦」的元素 | 沒有空的 `footer` |
| 修改 `Panel` 的邊框 | 兩個面板同時改變 |
| 在「今日推薦」中間加入一張圖片 | 正常顯示，`Panel` 不用修改 |

通過後提交「加入可組合的面板」。

**不對時這樣說**　「你在 Panel 裡面寫了判斷 title 的條件。請移除，內容應該由使用 Panel 的地方決定。」

## 換你試試

請 AI 把第 3 階段作品中重複的外框找出來，先列出位置和建議，不改檔。只有重複兩次以上才值得抽出。

## 確認你懂了

`Panel` 收到 `children` 後忘記放進畫面，會發生什麼事？

<details>
<summary>看答案</summary>

外框會出現，裡面是空的，而且不會有錯誤。看到內容消失時，先確認元件有沒有寫 `{children}`。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/components/PanelDemo.tsx</summary>

```tsx
import type { ReactNode } from 'react'

function Panel({ title, children, footer }: {
  title: string
  children: ReactNode
  footer?: ReactNode
}) {
  return <section style={{ border: '1px solid #b9c6d2', padding: 16 }}>
    <h2>{title}</h2>
    {children}
    {footer && <footer>{footer}</footer>}
  </section>
}

export function PanelDemo() {
  return <>
    <Panel title="今日推薦"><p>紅茶 40 元</p></Panel>
    <Panel title="補貨提醒" footer={<button>知道了</button>}>
      <ul><li>拿鐵</li><li>三明治</li></ul>
    </Panel>
  </>
}
```

</details>

[上一篇｜範例 5](範例5-表單與受控元件進階.md) · [返回單元](主題.md) · [下一篇｜範例 4](範例4-自訂Hooks.md)
