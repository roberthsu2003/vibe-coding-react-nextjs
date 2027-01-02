# 範例 0｜用假金鑰證明會外洩

同事的網站在自己電腦上運作正常，能直接分享嗎？先做一個安全的實驗。

**開始前要有**　Node.js 與 Vercel 帳號。

**本章位置**　[原始專案](ai_studio_專案來源/gemini-一句話問答)的副本

## 你要懂的 20%

前端打包時，Vite 的 `define` 會像「尋找與取代」一樣，把程式裡的名稱換成真正的值。

```ts
define: {
  'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
}
```

所以 `.env` 雖然沒有上傳，**金鑰卻已經寫進要公開的網頁檔**。放在 `.env` 只代表沒有寫死在程式裡，不代表安全。

## 由你親手完成

1. 把原始專案複製到課程資料夾外，改名為 `my-serverless-app`。確認隱藏檔 `.gitignore` 也有複製。
2. 在副本執行：

   ```sh
   git init
   npm install
   ```

3. 建立 `.env`，只填**假值**：

   ```dotenv
   GEMINI_API_KEY=DEMO_ONLY_7391
   ```

4. 執行 `git status`，確認沒有 `.env`，再提交「保留原始版本」。
5. 安裝並登入命令列工具（CLI），後面的範例會用到：

   ```sh
   npm install -g vercel@latest
   vercel login
   vercel whoami
   ```

## 交給 AI 的 80%

```text
這是 AI Studio 匯出的問答網站，我想確認能不能直接公開。
請閱讀 src/App.tsx 和 vite.config.ts，不要讀取 .env：
指出 GEMINI_API_KEY 從哪裡進入網頁，用不超過五句話說明。
再告訴我如何用假值驗證。只說明，不要改檔。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 執行 `npm run build` | 建置成功 |
| 在 `dist/assets` 的 `.js` 檔搜尋 `DEMO_ONLY_7391` | **找得到**，證明金鑰會公開 |
| 執行 `vercel whoami` | 你自己的帳號名稱 |

這次「找得到」才是預期結果，它代表問題確實存在。**不要部署這個版本。**

**不對時這樣說**　「在 dist 找不到假金鑰。請確認 .env 和 package.json 在同一層，並在修改後重新執行 npm run build。」

## 換你試試

把假值最後一碼改掉，不重新打包直接搜尋新的值，再打包後搜尋一次。比較兩次結果，就能知道值是何時寫進去的。

## 確認你懂了

把 `dist/assets` 的檔案壓縮成看不懂的樣子，能保護金鑰嗎？

<details>
<summary>看答案</summary>

不能。壓縮只改變排版和變數名稱，金鑰仍是一段完整的文字。瀏覽器需要用它，任何人就能找到它。

</details>

[返回單元](主題.md) · [下一篇｜範例 1](範例1-建立ServerlessFunction.md)
