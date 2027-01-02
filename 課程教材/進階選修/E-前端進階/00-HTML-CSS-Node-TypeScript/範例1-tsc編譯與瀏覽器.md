# 範例 1｜把 TypeScript 轉成瀏覽器能用的程式

改了程式，網頁卻沒有變。看懂轉換的過程，就知道問題出在哪一步。

**開始前要有**　VS Code、Live Server 與 Node.js。

**本章位置**　[範例/tsc-專案](範例/tsc-專案)的副本

## 你要懂的 20%

![main.ts 經過 tsc 轉成 main.js 才交給瀏覽器](../../../共用資源/images/e-tsc.svg)

TypeScript 是「加上型別檢查的 JavaScript」。`tsc` 是它的編譯器（Compiler），負責檢查並去掉型別，產生瀏覽器認得的 `.js`。

`dist` 是產生出來的結果，**不要直接修改它**，下次轉換就會被蓋掉。

**看懂這幾行**

```ts
import { greet } from './greet.js'
greet('Student')
```

- 檔案明明叫 `greet.ts`，這裡卻寫 `.js`。因為這一行會原封不動送到瀏覽器，那時只剩 `.js`。
- 使用 Vite 的專案不必這樣寫，Vite 會自己找到檔案。

## 由你親手完成

把專案資料夾複製到課程資料夾外，在副本執行：

```sh
npm install
npm run build
```

用 VS Code 開啟副本，以 Live Server 開啟 `index.html`。直接雙擊檔案無法載入模組，一定要透過伺服器。

## 交給 AI 的 80%

```text
這個專案用 tsc 把 src 的 TypeScript 轉到 dist，由 index.html 載入。
請在 src/greet.ts 加入 showPrice(name: string, price: number)，
在畫面下方新增一行「紅茶 40 元」，並從 main.ts 呼叫。
匯入路徑維持 .js。不要修改 dist，也不要加入 Vite。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 第一次執行 `npm run build` | 出現 `dist/main.js` 和 `dist/greet.js` |
| 開啟網頁 | 出現問候文字 |
| AI 修改後，**先不轉換**就重新整理 | 畫面沒有變 |
| 執行 `npm run build` 再重新整理 | 出現「紅茶 40 元」 |
| 把 `40` 改成 `'40'` 後執行轉換 | 出現型別錯誤，指出檔案和行號 |

把 `40` 改回來。通過後執行 `npm run watch`，之後存檔就會自動轉換。

**不對時這樣說**　「網頁出現 404，找不到 ./greet。請檢查 main.ts 的匯入路徑有沒有寫 .js。」

## 換你試試

打開 `dist/greet.js` 和 `src/greet.ts` 比較。請寫下兩個不同點。

<details>
<summary>核對想法</summary>

型別標註如 `: string`、`: void` 都不見了，其餘程式幾乎相同。

</details>

## 確認你懂了

型別在瀏覽器執行時已經不見了，為什麼還要寫？

<details>
<summary>看答案</summary>

型別的作用在執行之前。它讓編輯器和 AI 提早發現「把文字當成數字」這類錯誤，不用等顧客遇到。但它不會檢查執行時才拿到的資料，例如表單和 API。

</details>

[返回單元](README.md) · [返回選修 E](../README.md)
