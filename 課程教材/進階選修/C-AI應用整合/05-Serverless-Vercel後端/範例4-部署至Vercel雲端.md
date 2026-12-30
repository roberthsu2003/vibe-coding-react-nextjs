# 第 6 站｜把一句話問答交給同事

同事要從手機提問。第 4 站只需發布靜態檔案，這次還要讓雲端執行後端（Backend）函式並讀取金鑰（Key）。沿用第 5 站已連結 Vercel 的 `my-serverless-app`。

## 動手做｜親手部署（Deployment）與驗收

1. 先在本機重做一次成功提問。停止服務後，將下列提示詞貼給人工智慧（AI）工具。

   ```text
   本機問答已成功，我要自己部署到 Vercel。
   請只讀 package.json、vite.config.ts、src/App.tsx、
   api/gemini.ts 和 .gitignore。
   核對打包指令、後端路徑、環境變數名稱及失敗測試。
   不讀 .env、不改檔、不執行指令也不上傳。
   ```

2. 在副本根目錄親手執行 `npm run lint`，再執行 `npm run build`。前者檢查型別（Type），後者產生 `dist/`。只上傳這個資料夾會漏掉 `api/gemini.ts`。
3. 確認 `.vercel/project.json` 對應問答作品。到 Vercel 的該專案（Project）核對根目錄 `./`、框架 `Vite`、建置指令 `npm run build` 與輸出目錄 `dist`。
4. 在 `Settings` 的 `Environment Variables` 新增環境變數（Environment Variable）`GEMINI_API_KEY`，填入自己的值，套用至正式環境（Production）並儲存。不要加 `VITE_` 前綴。
5. 在根目錄新增或編輯 `.vercelignore`，保留原設定，另起一行加入 `.env*`，排除本機機密檔。

> 下一步會把副本發布到正式網址。能呼叫網址的人可能消耗你的 Gemini 額度。先確認存取限制與用量設定，僅供授權對象測試。金鑰留在後端仍需控管使用權限。

6. 在副本根目錄親手執行 `vercel --prod`。確認部署成功，記錄正式網址，保留不含金鑰的建置紀錄。
7. 在另一台有權限的裝置打開正式網址，輸入「用一句話解釋盤點」。應先看到等待畫面，再看到回答。用電腦開同一網址，確認網路面板（Network）的 `POST /api/gemini` 回傳 `200`。

如果本機成功、線上卻出現 `500`，先核對正式環境的變數名稱，修正後重新部署。`404` 先查根目錄與函式位置。`502` 則核對 Gemini 模型與額度。

**換你試試**　修改 `index.html` 的分頁標題為「盤點問答」，重新檢查、打包與部署。請同事核對新標題並再問一題。

[第 5 站](主題.md) ｜ [回到課程總覽](../../../../README.md)

<details>
<summary>選讀｜透過 GitHub 部署、查看紀錄與設定自動測試</summary>

## 方法二：透過 GitHub 自動部署（CI/CD，推薦）

因為我們在上一個單元（範例 3）執行 `vercel dev` 時，Vercel 其實已經在你的帳號中建立了一個對應的「專案空殼」。
所以最標準且推薦的做法，就是將這個專案空殼與你的 GitHub 綁定，達成未來的自動部署！

### 步驟 1：將程式碼推送到 GitHub

```bash
# 初始化 Git（如果還沒有）
git init
git add .
git commit -m "feat: 轉換為 Vercel Serverless 架構"

# 建立 GitHub Repository 並推送
# （先在 GitHub 網站建立新的 Repository，再執行以下指令）
git remote add origin https://github.com/你的帳號/你的專案名稱.git
git push -u origin main
```

### 步驟 2：在 Vercel 選擇剛建立的專案並綁定 GitHub

1. 登入 [Vercel Dashboard](https://vercel.com/dashboard)
2. 你會看到一個你在範例 3 時建立的專案卡片（例如 `gemini-qa-app`），**請點擊進入該專案**。
3. 點選頁面右上角的 **Settings**（設定）。
4. 在左側選單選擇 **Git**。
5. 在「Connect to Git」區域，選擇你的 GitHub 帳號與剛剛推送的 Repository，點選 **Connect** 進行綁定。

### 步驟 3：設定環境變數（最重要！）

專案雖然跟 GitHub 綁定了，但它還沒有你的 API Key，這會導致伺服器報錯（500 錯誤）！

1. 在同一個 Settings 頁面中，點擊左側的 **Environment Variables**。
2. 新增你的 API Key：
   ```text
   Key:   GEMINI_API_KEY
   Value: 貼上你的真實 Gemini API Key
   ```
3. 確認下方 Environments 都有勾選，點選 **Save** 儲存。

### 步驟 4：觸發第一次正式部署

因為我們剛才才把環境變數填上去，為了確保專案吃到最新的變數，我們手動觸發一次重新部署：

1. 點擊畫面上方的 **Deployments** 頁籤。
2. 找到最新的那筆發布紀錄，點擊右邊的「三個點 (`⋮`)」圖示。
3. 選擇 **Redeploy**（重新部署），按下確認。

Vercel 接著會自動下載 GitHub 的程式碼、安裝模組、打包前端靜態檔案，並將 `api/gemini.ts` 發布為 Serverless Function，只需等待幾十秒鐘即可！

完成後，你會得到一個類似這樣的網址：

```
https://gemini-qa-app.vercel.app
```

---

## 驗證部署是否成功

### 1. 測試網站基本功能

打開你的 Vercel 網址，嘗試送出一個問題，確認能收到 AI 回應。

### 2. 用 DevTools 確認安全性

打開瀏覽器 DevTools → Network，送出問題後：

- ✅ 請求應該是 `POST /api/gemini`（不是直接呼叫 Google API）
- ✅ Request Headers 中**完全看不到** API Key
- ✅ Response 只包含 `{ "text": "..." }`

### 3. 查看 Serverless Function 執行日誌（排除問題用）

如果遇到問題（例如 500 錯誤），可以查看函數的執行日誌：

**方式 A：使用 Vercel 網頁介面**

1. 進入 [Vercel Dashboard](https://vercel.com/dashboard)
2. 點擊你的專案名稱
3. 點擊 **Deployments** 頁籤
4. 找到最新的部署，點擊進入
5. 點擊 **Functions** 頁籤，選擇 `api/gemini`
6. 查看 **Logs** 區域，看執行時的錯誤訊息

**方式 B：使用 Vercel CLI（更即時）**

```bash
# 查看即時日誌
vercel logs --follow

# 或查看過去 1 小時的日誌
vercel logs --since 1h

# 查看特定函數的日誌
vercel logs api/gemini
```

### 常見的部署錯誤及解決方案

| 錯誤 | 原因 | 解決方案 |
|---|---|---|
| 500 Internal Server Error | 環境變數未設定或 API Key 無效 | 在 Vercel Settings → Environment Variables 確認 `GEMINI_API_KEY` 已設定 |
| 404 Not Found | Serverless Function 未被正確部署 | 檢查 `api/gemini.ts` 是否在專案根目錄，檢查 `vercel.json` routes 設定 |
| CORS 錯誤 | 前端和後端來源不同 | 這個不應該出現。確認你的前端呼叫的是 `/api/gemini`（相對路徑），而不是絕對 URL |
| 請求超時 | Gemini API 呼叫太慢 | Vercel 的預設超時是 300 秒，應該足夠。檢查網路連線或 Gemini API 狀態 |

---

## 了解 Vercel 的自動部署（CI/CD）

設定完成後，Vercel 會幫你自動處理後續的部署：

```
你修改程式碼
    ↓
git push 到 GitHub main 分支
    ↓
Vercel 自動偵測到有新的 push
    ↓
自動執行 build 並重新部署
    ↓
線上網站自動更新！
```

**你完全不需要再手動執行任何部署指令！**

---

## 環境變數管理進階

### 不同環境的環境變數

Vercel 支援針對不同環境設定不同的環境變數：

| 環境 | 用途 | 何時使用 |
|---|---|---|
| Production | 正式上線環境 | `main` 分支或手動 `vercel --prod` |
| Preview | 預覽環境 | 其他分支或 PR 預覽 |
| Development | 本機開發環境 | 本機 `vercel dev` |

### 透過 CLI 管理環境變數

```bash
# 列出所有環境變數
vercel env list

# 拉取 Vercel 上的環境變數到本機 .env
vercel env pull

# 新增環境變數（互動式）
vercel env add GEMINI_API_KEY

# 移除環境變數
vercel env remove GEMINI_API_KEY

# 查看特定環境變數
vercel env view GEMINI_API_KEY
```

> 💡 **提示**：`vercel env pull` 可以讓你快速將 Vercel 上的環境變數同步到本機，方便在不同電腦上開發。

---

## 可選：加入 GitHub Actions CI（自動化測試）

如果你想要在每次 push 時自動執行型別檢查，可以在專案中建立以下檔案：

```bash
mkdir -p .github/workflows
```

建立 `.github/workflows/ci.yml`：

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    name: Build & Type Check
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: "npm"

      - name: Install dependencies
        run: npm install

      - name: TypeScript type check
        run: npm run lint

      - name: Build project
        run: npm run build
```

### GitHub Actions 的作用

| 步驟 | 說明 |
|---|---|
| `checkout` | 下載你的程式碼 |
| `setup-node` | 安裝 Node.js 24 環境 |
| `npm install` | 安裝所有依賴套件 |
| `npm run lint` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run build` | 確認專案可以成功編譯 |

> **💡 CI（持續整合）的好處**：
> 每次有人 push 程式碼，GitHub Actions 都會自動測試。
> 如果有型別錯誤或編譯失敗，你會馬上在 GitHub 上看到紅色警告。

---

## 常見問題 (FAQ)

### ❓ 如果我已經用 `vercel --prod` 建立了專案，可以「砍掉重練」，完全從網頁版重新建立一次嗎？

**當然可以！** 如果你想完整體驗初學者最常使用的「從網頁版 Vercel 匯入 GitHub Repo」的乾淨流程，你可以這樣把現有的連結切斷並重置：

1. **刪除雲端專案**：到 Vercel Dashboard 找到並點進你的專案 ➔ 點右上角 **Settings** ➔ 左側選單拉到最底點擊 **Advanced** ➔ 滑到最下方點擊 **Delete Project** 把它刪除。
2. **刪除本機綁定**：在你的專案終端機執行 `rm -rf .vercel`（Mac 系統）或用檔案總管直接刪除這包程式碼裡隱藏的 `.vercel` 資料夾。這會解除你電腦與剛剛刪除的雲端專案的綁定。
3. **重新開始**：接下來你只要把程式碼 `git push` 到 GitHub，然後直接前往 [https://vercel.com/new](https://vercel.com/new) 點選 Import 你的 Repository，就能跑完一套全新且標準的網頁版專案建立流程了！

---

</details>

[返回C-AI應用整合](../README.md)
