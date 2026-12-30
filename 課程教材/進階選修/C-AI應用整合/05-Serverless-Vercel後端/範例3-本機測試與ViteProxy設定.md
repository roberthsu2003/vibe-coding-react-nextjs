# 範例 3｜在本機驗收一句話問答

你已確認假金鑰（Key）沒有出現在打包檔。接下來要分辨「網頁能打開」與「後端（Backend）能回答」兩件事。

## 動手做｜先驗證拒絕，再驗證回答

1. 在 `my-serverless-app` 用 `npm run dev` 開啟畫面。送出「什麼是庫存？」。單獨啟動 Vite 無法執行 `api/gemini.ts`，應看到失敗提示。按 `Ctrl+C` 停止。
2. 將這段貼給人工智慧（AI）工具。

   ```text
   畫面能開啟，但提問失敗。
   只讀 package.json、api/gemini.ts 和 src/App.tsx。
   請說明怎麼區分路徑錯誤、問題空白與外部服務失敗。
   不讀環境變數、不改檔、不執行指令也不上傳。
   ```

3. 在副本根目錄執行 `vercel dev --listen 3001`。首次連結時選自己的帳號，建立獨立的問答專案（Project），根目錄選 `./`，框架選 Vite。這會建立雲端專案，先不要發布。只開終端機（Terminal）列出的 Vercel 網址。
4. 另開終端機，在 macOS 或 Git Bash 執行下列指令。若實際網址不同，替換 `http://localhost:3001`。

   ```bash
   curl -i http://localhost:3001/api/gemini \
     -H 'Content-Type: application/json' \
     -d '{}'
   ```

5. 確認狀態碼（Status Code）為 `400`。再從網頁送出正常問題，使用假值時應看到失敗提示，按鈕恢復可用。
6. 停止服務。確認範例 2 已通過，才把本機 `.env` 的假值換成自己的 Gemini 金鑰。重新執行第 3 步的指令。
7. 在瀏覽器開發者工具（Developer Tools）的 `Network` 面板，送出「用一句話說明庫存」。找到 `POST /api/gemini`，確認回應（Response）為 `200`、有 `text`，且頁面顯示同一段文字。

| 現象 | 先檢查 |
| --- | --- |
| `404` 或收到網頁內容 | 是否開到 Vite 的網址？根目錄是否有 `api/gemini.ts`？ |
| `500` | 檢查 `.env` 的變數名稱與啟動目錄，修改後重啟 |
| `502` | 確認金鑰有效、帳號有可用額度，且支援範例使用的模型 |

**換你試試**　將指令中的 `{}` 改成 `{"prompt":"   "}`，確認仍回傳 `400`。網頁會擋下空白，所以要直接送出這筆測試。

[返回第 5 站](主題.md) ｜ [上一步](範例2-修改前端呼叫方式.md) ｜ [第 6 站](範例4-部署至Vercel雲端.md)

<details>
<summary>選讀｜分開啟動兩個服務時，如何用 Vite 代理（Proxy）轉送請求</summary>

## 步驟 1：修改 `vite.config.ts`

打開 `vite.config.ts`，進行以下兩項修改：

### 1-A：移除 `define` 區塊

找到這段並**完整刪除**：

```typescript
// ❌ 刪除整個 define 區塊
define: {
  'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
},
```

> **這非常重要！**
> 移除 `define` 後，GEMINI_API_KEY 就不會再被 Vite 編譯進前端 JS 檔案了。

### 1-B：加入 `proxy` 設定

在 `server` 區塊中加入 `proxy` 設定：

```typescript
server: {
  port: 3000,
  host: "0.0.0.0",
  hmr: process.env.DISABLE_HMR !== "true",
  // 🆕 新增以下 proxy 設定
  proxy: {
    // 開發環境：將 /api 請求代理到 Vercel CLI 本機模擬的 Serverless Function（port 3001）
    "/api": {
      target: "http://localhost:3001",
      changeOrigin: true,
    },
  },
},
```

### 完整修改後的 `vite.config.ts`

```typescript
// vite.config.ts（修改完成版）
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss()],
    // ✅ 已移除 define 區塊：GEMINI_API_KEY 不再注入前端
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
    server: {
      port: 3000,
      host: "0.0.0.0",
      hmr: env.DISABLE_HMR !== "true",
      proxy: {
        // 開發環境：將 /api 請求代理到 Vercel CLI（port 3001）
        "/api": {
          target: "http://localhost:3001",
          changeOrigin: true,
        },
      },
    },
  };
});
```

---

## 步驟 2：在本機啟動兩個伺服器

你需要開啟**兩個終端機視窗**：

### 終端機視窗 1：啟動 Vite（前端）

```bash
cd my-serverless-app
npm run dev
```

輸出：
```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://0.0.0.0:3000/
```

### 終端機視窗 2：啟動 Vercel CLI（Serverless Function 模擬器）

```bash
cd my-serverless-app
vercel dev --listen 3001
```

> **💡 `--listen 3001` 的用意**
> 讓 Vercel CLI 使用 3001 port，這樣才不會和 Vite 的 3000 port 衝突。
> Vite 的 proxy 設定也已指向 3001。

第一次執行 `vercel dev` 時，CLI 會詢問一些問題：

```
? Set up and develop "~/my-serverless-app"? [Y/n]  → 輸入 Y
? Which scope do you want to deploy to? → 選擇你的帳號
? Link to existing project? [y/N] → 輸入 N（建立新專案）
? What's your project's name? → 輸入專案名稱（例如 gemini-qa-app）
? In which directory is your code located? → 直接按 Enter（預設為 ./）
```

> **💡 這個動作背後發生了什麼事？**
> 1. **產生 `.vercel` 資料夾**：CLI 會在你的本機專案根目錄產生一個隱藏的 `.vercel` 資料夾，裡面儲存了專案與你的帳號綁定的 ID。
> 2. **在 Vercel 雲端建立專案**：沒錯！雖然你只是要在「本機測試」，但在你回答完問題的那一刻，Vercel 確實已經在你的雲端帳號裡建立了一個名為 `gemini-qa-app` 的專案（App）。只是裡面暫時是一片空殼，等待我們之後正式執行部署（Deploy）。

設定完後，Vercel CLI 啟動成功：

```
> Ready! Available at http://localhost:3001
```

---

## 步驟 3：測試整個流程

1. 打開瀏覽器，前往 `http://localhost:3000`
2. 在輸入框輸入任何問題，例如：「什麼是 TypeScript？」
3. 點選「送出提問」
4. 等待 AI 回應

### 確認請求流向（用 Chrome DevTools）

打開 DevTools → Network 頁籤，送出問題後，
你應該看到一個 POST 請求到 `/api/gemini`：

```
Request URL: http://localhost:3000/api/gemini
Request Method: POST
Status Code: 200 OK

Request Payload:
{ "prompt": "什麼是 TypeScript？" }

Response:
{ "text": "TypeScript 是 JavaScript 的超集..." }
```

> ✅ 注意：在 Network 的 Request Headers 中，**完全看不到 API Key**！

---

</details>

[返回C-AI應用整合](../README.md)
