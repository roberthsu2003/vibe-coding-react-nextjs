# 範例 1｜讓後端回答第一句話

接上複雜的 AI 之前，先確認後端真的會動。本章做一個只回報狀態的 API。

**開始前要有**　完成範例 0。

**本章位置**　`server/server.ts`

## 你要懂的 20%

Express 是 Node.js 的網站框架。你只要描述規則：「有人來這個網址，就這樣回答」。

啟動後它會**一直等待**，終端機看起來像停住，這是正常的。按 `Ctrl+C` 才會結束。

伺服器要先有一個簡單的狀態網址。出問題時先開它，就能知道是「後端沒啟動」還是「功能寫錯」。

**看懂這幾行**

```ts
app.use(express.json({ limit: '10kb' }))

app.get('/api/status', (_req, res) => {
  res.json({ status: 'ok' })
})

app.listen(port)
```

- 第一行讓後端看得懂 JSON，並限制最大 10 KB。
- `req` 是收到的請求，`res` 是要送回的回應。
- `listen` 開始等待請求。

## 交給 AI 的 80%

```text
新增 server/server.ts，使用 Express、TypeScript 和 ES Module：
能解析最大 10KB 的 JSON。
GET /api/status 回傳 { status: 'ok' }，不要透露環境變數或檔案路徑。
連接埠讀取 PORT，預設 3000，啟動後在終端機顯示網址。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 執行 `npm run dev:server` | 終端機顯示後端網址，並持續等待 |
| 開啟 `http://localhost:3000/api/status` | `{"status":"ok"}` |
| 把 `ok` 改成 `ready` 並存檔，重新整理 | 變成 `ready`，不必手動重啟 |
| 開啟 `/api/none` | 404 |

改回 `ok`，提交「建立 Express 後端」。

**不對時這樣說**　「終端機出現 EADDRINUSE。請說明如何找出占用 3000 的程式，先讓我確認是不是我自己開的，不要直接結束它。」

## 換你試試

請 AI 讓 `/api/status` 多回傳啟動了幾秒。重新啟動後，數字應該從 0 開始。

## 確認你懂了

`npm run dev:server` 執行後游標不動，是當機了嗎？

<details>
<summary>看答案</summary>

不是。伺服器正在等待請求。用瀏覽器開啟狀態網址，有回應就代表正常。

</details>

[上一篇｜範例 0](範例0-建立專案.md) · [返回單元](主題.md) · [下一篇｜範例 2](範例2-串接GeminiAPI與保護金鑰.md)
