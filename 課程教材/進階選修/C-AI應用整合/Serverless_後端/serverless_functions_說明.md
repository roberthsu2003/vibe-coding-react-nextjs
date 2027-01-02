# Serverless 還是 Express？

保護金鑰有兩種做法：選修 B 的 Express，以及選修 C 的 Vercel 函式。這一頁幫你判斷該用哪一種。

**開始前要有**　至少完成其中一種做法。

## 你要懂的 20%

Express 像自己開店，店門一直開著，由你管理。無伺服器函式（Serverless Function）像外送廚房，有訂單才開火，平台替你管理場地。**兩種都有伺服器，差別是誰管理、何時執行。**

| 比較 | Express 後端 | Vercel 函式 |
| --- | --- | --- |
| 執行方式 | 持續執行 | 有請求才執行，可能重複使用 |
| 你要管理 | 啟動指令、連接埠、更新 | 程式與環境變數 |
| 程式變數 | 重新啟動前都在 | 不可依賴，隨時可能消失 |
| 適合 | 長時間連線、背景工作、多種用途的服務 | 網站附帶的幾個 API |
| 本課程練習 | [選修 B](../../B-獨立後端/README.md) | [選修 C](../README.md) |

平台的執行時間、免費額度與功能會調整，決定前先看[官方限制](https://vercel.com/docs/functions/limitations)。

## 用三個問題判斷

1. 網站已經放在 Vercel，只需要幾個 API 嗎？是的話，先用函式。
2. 需要一直保持連線，或在背景長時間工作嗎？是的話，先考慮獨立後端。
3. 正在使用 Next.js 嗎？是的話，直接用 [Route Handler](../../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例1-RouteHandlers與Serverless.md)，不需要另外準備 `api` 資料夾。

## 交給 AI 的 80%

```text
我有一個網站需求，想選擇後端做法。請先問我三個問題，
依照我的回答，在 Express、Vercel Function、Next.js Route Handler 中推薦一種。
說明一個理由和一個缺點，不要寫程式。
需求：（寫下你的作品要做什麼）
```

## 換你試試

替下面三個需求選擇做法，再打開答案。

1. Next.js 商品網站要提供型錄 API。
2. Vite 靜態網站要加一個 AI 問答。
3. 點餐機要和廚房螢幕保持即時連線。

<details>
<summary>核對想法</summary>

1. Next.js Route Handler，專案裡已經有了。
2. Vercel 函式，只需要一個 API。
3. 獨立的 Express 後端，或現成的即時服務，例如 Supabase Realtime。

理由合理就可以，沒有唯一答案。

</details>

## 確認你懂了

「無伺服器」代表程式直接在瀏覽器執行嗎？

<details>
<summary>看答案</summary>

不是。程式仍在平台的伺服器執行，只是不用你管理。也因為它在伺服器，才能安全地讀取金鑰。

</details>

[返回選修 C](../README.md)
