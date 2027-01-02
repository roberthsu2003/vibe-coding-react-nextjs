# 範例 1｜React、React Router 與 Next.js

換一個框架，不代表全部重學。先找出你已經會的部分。

**開始前要有**　完成第 4 階段。

**本章位置**　只閱讀，不改檔

## 你要懂的 20%

React 負責元件，框架負責網址、讀取資料和伺服器。兩個框架解決相同的問題，寫法不同：

| 需求 | Next.js | React Router 框架模式 |
| --- | --- | --- |
| 網址對應頁面 | 資料夾與 `page.tsx` | 在 `routes.ts` 列出 |
| 共用外框 | `layout.tsx` 的 `children` | `<Outlet />` |
| 伺服器讀資料 | 伺服器元件直接 `await` | `loader` 函式 |
| 處理表單 | 伺服器動作 | `action` 函式 |
| 連結 | `<Link href>` | `<Link to>` |

元件、Props、State 完全相同。

## 交給 AI 的 80%

```text
我學過 Next.js App Router，正要學 React Router 7 框架模式。
請用「商品清單頁」當例子，左右對照兩者的寫法，每邊不超過 15 行。
標出哪些程式在伺服器執行。只說明，不要改檔。
最後給我三個情境，讓我選擇該用哪一個功能。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 遮住右欄，說出五個對應的名稱 | 至少答對四個 |
| 在 AI 的範例指出伺服器程式 | Next.js 是元件裡的 `await`，React Router 是 `loader` |
| 檢查匯入的來源 | `react-router`，不是舊的 `@remix-run/react` |

**不對時這樣說**　「你使用了舊版 Remix 的 @remix-run 套件。請改用 React Router 第 7 版的寫法。」

## 換你試試

把第 4 階段的商品網站寫成 `routes.ts` 應該有哪幾個網址？先列在紙上。

<details>
<summary>核對想法</summary>

首頁、`products`、`products/:id`、`admin`。Next.js 的 `[id]` 在這裡寫成 `:id`。

</details>

## 確認你懂了

必修作品需要改用 React Router 嗎？

<details>
<summary>看答案</summary>

不需要。兩者都能完成，換框架不會增加顧客看得到的功能。學習第二個框架，是為了看懂別人的專案，並分清楚哪些是共通觀念。

</details>

[返回單元](主題.md) · [下一篇｜範例 0](範例0-建立專案.md)
