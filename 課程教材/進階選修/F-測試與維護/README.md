# 選修 F｜用測試守住補貨規則

店長規定「庫存低於 5 件才補貨」。有一次請 AI 調整報表，它順手把「低於」改成「小於等於」，紅茶剛好 5 件也被列入。畫面看起來很正常，沒有人發現。

本章寫下規則的測試，以後無論誰修改，錯了都會立刻知道。

**開始前要有**　第 2 階段 `product-node` 的練習副本，做法見[選修總覽](../README.md)。

**本章位置**　新檔案 `report.spec.js`

## 你要懂的 20%

測試就是**給固定的輸入，確認得到固定的答案**。像考卷附上標準答案，每次修改後自動改一次考卷。

最容易出錯的是剛好在門檻的數字，所以一定要測門檻本身，以及它的前一個和後一個：

![門檻為五時，要測四、五、六](../../共用資源/images/f-boundary.svg)

**由你決定標準答案，不是 AI。** 如果讓 AI 看著程式寫測試，它可能會把錯誤的結果當成正確答案。

**看懂這幾行**

```js
expect(report(rows)).toEqual({ total: 15, low: ['拿鐵'] })
```

- `report(rows)` 是實際結果。
- `toEqual` 後面是你規定的答案。
- 兩邊不同就失敗，並列出差異。

## 動手準備

在練習副本執行：

```sh
npm install -D vitest
npm pkg set "scripts.check=vitest run report.spec.js"
```

## 交給 AI 的 80%

```text
請新增 report.spec.js，使用 Vitest 測試 report.js 的 report 函式。
規則由我指定，不要從程式推測答案：
庫存 4、5、6 的三件商品，預設門檻 5，只有庫存 4 要補貨，總數是 15。
門檻改成 6 時，庫存 4 和 5 要補貨，6 不用。
測試名稱用中文說明規則。不要修改 report.js，也不要更動原本的 npm test。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 執行 `npm run check` | 全部通過 |
| **故意改錯**：把 `report.js` 的 `<` 改成 `<=`，再執行 | 失敗，差異中多了紅茶 |
| 改回 `<` 再執行 | 恢復通過 |
| 執行 `npm test` | 原本的測試也通過 |

一定要看過一次失敗。**從來沒有失敗過的測試，可能什麼都沒檢查到。** 通過後提交「加入補貨門檻測試」。

**不對時這樣說**　「測試失敗後，你修改了預期答案來通過。請還原測試，規則是低於 5 件才補貨，應該修正 report.js。」

## 換你試試

請先寫下答案，再請 AI 加入測試：清單是空的時候，總數和補貨清單各是什麼？庫存是 0 呢？

<details>
<summary>核對想法</summary>

空清單的總數是 0，補貨清單是空的。庫存 0 低於 5，所以要補貨。

</details>

## 確認你懂了

全部測試都通過，代表作品沒有錯誤嗎？

<details>
<summary>看答案</summary>

不代表。測試只能證明你寫下的情況是對的。沒想到的情況、畫面是否好用，仍然要親自檢查。

</details>

## 延伸單元與學習順序

| 順序 | 單元 | 完成後你會有 |
| --- | --- | --- |
| 1 | [單元測試](03.5-UnitTesting/主題.md) | 計算、元件與失敗畫面的測試 |
| 2 | [發布靜態網站到 Vercel](static-deploy-vercel/README.md) | 手機能開啟的網址 |
| 3 | [發布到 GitHub Pages](github-docs-site/README.md) | 推送後自動發布 |
| 4 | [雲端名片](Next.js_Vercel_雲端名片/README.md) | 整合圖片、計數與留言的作品 |

第 4 項需要先完成[選修 A 的雲端功能](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/主題.md)範例 1、2、5。

> 靜態主機只能提供網頁檔案，不能執行登入或伺服器動作。第 4、5 階段的作品請部署到 Vercel。

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜report.spec.js</summary>

```js
import { expect, test } from 'vitest'
import { report } from './report.js'

const rows = [
  { name: '拿鐵', stock: 4 },
  { name: '紅茶', stock: 5 },
  { name: '美式咖啡', stock: 6 }
]

test('剛好等於門檻時不必補貨', () => {
  expect(report(rows)).toEqual({ total: 15, low: ['拿鐵'] })
})

test('門檻可以調整', () => {
  expect(report(rows, 6).low).toEqual(['拿鐵', '紅茶'])
})
```

</details>

[上一條｜選修 E](../E-前端進階/README.md) · [返回選修總覽](../README.md)
