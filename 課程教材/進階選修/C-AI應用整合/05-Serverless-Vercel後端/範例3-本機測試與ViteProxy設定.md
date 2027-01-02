# 範例 3｜在自己的電腦完成一次問答

網頁能打開，不代表函式能回答。本章用 Vercel 的開發工具同時啟動兩者，分別驗收。

**開始前要有**　完成範例 2，已用 `vercel login` 登入。

**本章位置**　`my-serverless-app`

## 你要懂的 20%

| 指令 | 網頁 | `api` 函式 |
| --- | --- | --- |
| `npm run dev` | 有 | 沒有 |
| `vercel dev` | 有 | 有 |

Vite 只認得網頁，所以 `/api/gemini` 沒有人回答。`vercel dev` 會在你的電腦模擬 Vercel，兩邊都啟動，也就不需要另外設定代理（Proxy）。

除錯時把問題切成兩半：先用 Postman 直接問函式，函式正常再檢查畫面。

## 由你親手完成

1. 執行 `vercel dev --listen 3001`。第一次會詢問專案設定，選擇自己的帳號、建立新專案、目錄用 `./`、框架選 Vite。這會在 Vercel 建立一個專案，但還沒有發布。
2. 先刪除 `.env` 裡的假值，完成驗收表前三項。
3. 到 [Google AI Studio](https://aistudio.google.com/) 建立金鑰，自己填入 `.env.local`，再重新啟動 `vercel dev`：

   ```dotenv
   GEMINI_API_KEY=你的金鑰
   ```

4. 執行 `git status`，確認 `.env.local` 和 `.vercel` 都沒有出現。

## 交給 AI 的 80%

```text
我用 vercel dev 執行 Vite 網頁和 api/gemini.ts。
請只讀 package.json、api/gemini.ts、src/App.tsx：
做一張表，列出 404、400、500、502 各代表什麼，以及我該先檢查哪裡。
不要讀取任何 .env 檔案，不要改檔。
```

把這張表留著，驗收時對照。

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 用 Postman 以 `GET` 開啟 `http://localhost:3001/api/gemini` | 405 |
| 以 `POST` 送出 `{"prompt":"  "}` | 400 |
| 沒有金鑰時送出 `{"prompt":"什麼是庫存？"}` | 500，「服務尚未設定」 |
| 設定金鑰並重啟後再送一次 | 200，`text` 有內容 |
| 在網頁送出同一個問題 | 顯示回答 |
| 查看網路面板 | 請求中沒有金鑰 |

通過後提交「完成本機問答測試」。

**不對時這樣說**　「vercel dev 的網頁能開，呼叫 /api/gemini 卻得到 404。請確認我開的是 3001 的網址，而且 api 資料夾和 package.json 在同一層。」

## 換你試試

故意把 `GEMINI_MODEL` 設成不存在的名稱並重啟。應該看到 502 和固定訊息，網頁不會出現服務商的原始錯誤。測完刪除這一行。

## 確認你懂了

改了 `.env.local` 之後，畫面還是舊的結果，要先做什麼？

<details>
<summary>看答案</summary>

重新啟動 `vercel dev`。環境變數通常在啟動時讀取，存檔不會自動更新。

</details>

[上一篇｜範例 2](範例2-修改前端呼叫方式.md) · [返回單元](主題.md) · [下一篇｜範例 4](範例4-部署至Vercel雲端.md)
