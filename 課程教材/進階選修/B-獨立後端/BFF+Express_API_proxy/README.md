# 整合挑戰｜把 AI Studio 專案改成 BFF

同事用 Google AI Studio 做了一個「一句話問答」，打算直接上線。這個專案會把金鑰打包進網頁，請你在上線前修好它。

**開始前要有**　完成 [BFF 與 Express 代理](../04-BFF與Express代理/主題.md)五個範例。

**本章位置**　[原始專案](ai_studio_專案來源/gemini-一句話問答)的副本 · [對照版本](轉換為BFF架構的專案/轉換為BBF的專案)

## 你要懂的 20%

AI 工具做出的作品常常「能動」，卻還不能公開。接手這類專案時，先看三個地方：

1. **誰在呼叫外部服務？** `src` 裡出現 `@google/genai`，代表瀏覽器直接呼叫。
2. **金鑰怎麼進來？** `vite.config.ts` 的 `define` 會把值直接寫進網頁檔。
3. **錯誤給誰看？** 畫面不應該出現服務商的原始錯誤。

![金鑰應該只留在後端](../../../共用資源/images/b-bff.svg)

## 先證明問題存在

把原始專案複製到課程資料夾外，改名為 `bff-challenge`。**只用假值，不要放真正的金鑰。**

```sh
cd bff-challenge
git init
npm install
```

確認 `.gitignore` 有排除 `.env`，建立 `.env`，內容寫 `GEMINI_API_KEY=DEMO_ONLY_7391`，再執行 `npm run build`。

在 `dist/assets` 搜尋 `DEMO_ONLY_7391`。**找得到，就證明金鑰會外洩。** 先提交一次，保留改造前的版本。

## 交給 AI 的 80%

### 第一輪｜先請 AI 找問題

```text
這是 AI Studio 匯出的 React 專案，我要改成 Express BFF。
請閱讀 src/App.tsx、vite.config.ts、package.json，不要讀取 .env：
列出金鑰從哪裡進入網頁，以及要新增、修改、移除哪些內容。
先給計畫，不要改檔。
```

先和自己的答案比較，確認計畫有移除 `define`，再進行第二輪。

### 第二輪｜改造

```text
依照計畫修改：
1. 新增 server/server.ts：GET /api/status 和 POST /api/chat。
   問題去除空白後 1 到 500 字。金鑰讀取 GEMINI_API_KEY，
   型號讀取 GEMINI_MODEL，預設 gemini-3.5-flash-lite。
   後端使用 3001，正式環境讀取 PORT，並提供 dist。
2. src/App.tsx 改為呼叫 /api/chat，保留原本的畫面與載入狀態。
   只顯示自己定義的錯誤訊息。
3. vite.config.ts 移除 define，把 /api 代理到 3001，保留其他設定。
4. package.json 加入 dev:server、dev:all、start，並安裝需要的套件。
```

原始專案的前端已使用 3000，所以後端改用 3001。

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 重新 `npm run build`，在 `dist` 搜尋 `DEMO_ONLY_7391` | 找不到 |
| 在 `src` 搜尋 `@google/genai` | 找不到 |
| 執行 `npm run dev:all`，用假金鑰提問 | 顯示自訂的錯誤，按鈕恢復 |
| 換成真正的金鑰並重啟後端再提問 | 出現回答 |
| 網路面板的請求與回應 | 沒有金鑰 |
| 執行 `npm run build`、`npm start` | 一個服務就能使用 |

通過後提交「改為 BFF 架構」，並補上 README 說明啟動方式和需要的環境變數名稱。

**不對時這樣說**　「打包後仍然搜尋得到假金鑰。請檢查 vite.config.ts 的 define、src 裡的環境變數，以及 dist 是不是舊檔案。」

## 換你試試

打開[對照版本](轉換為BFF架構的專案/轉換為BBF的專案)的 `server.ts`，找出兩個可以改進的地方。

<details>
<summary>核對想法</summary>

- 型號寫死為 `gemini-2.5-flash`。這個型號已在 2026 年 12 月停用，應改用環境變數設定。
- 失敗時把內部錯誤訊息傳給瀏覽器，應改成固定訊息。

對照版本保留當時的做法，它用一個伺服器同時處理開發與正式環境，也是可行的架構。

</details>

## 確認你懂了

金鑰曾經隨網頁公開過，改成 BFF 之後就安全了嗎？

<details>
<summary>看答案</summary>

不安全，舊金鑰可能已經被複製。要到服務後台停用舊金鑰，換一把新的。Git 紀錄裡曾經提交過的金鑰也一樣要更換。

</details>

[返回選修 B](../README.md)
