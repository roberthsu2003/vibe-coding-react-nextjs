# 第 4 站｜把計數器放到 Vercel

倉管同事要用手機清點庫存。你電腦上的本機網址只供本機使用，這次要交付另一台裝置能開啟的網站。沿用第 3 站自己的 `my-react-app`，準備 Git、GitHub 和 Vercel 帳號。

## 動手做｜發布第一個作品

1. 在 VS Code 開啟 `my-react-app`。用 `npm run dev` 確認從 0 按兩次「+10」會得到 20，按 `Ctrl+C` 停止。
2. 把下列問題貼到人工智慧（AI）工具。

   ```text
   我要發布 Vite 計數器，請只讀 package.json 和 vite.config.ts。
   告訴我專案根目錄、打包指令、輸出資料夾和驗收方式。
   保留現有設定，不改檔、不執行指令也不上傳。
   ```

3. 親手執行 `npm run build`，成功後執行 `npm run preview`。在預覽網址重做第 1 步，確認後停止預覽。
4. 在 GitHub 新建空白儲存庫（Repository），不要加入其他檔案。複製它的網址。
5. 在自己的 `my-react-app` 終端機（Terminal）依序執行下列指令，停下來檢查清單。

   ```bash
   git init
   git status --short
   ```

   > 如果看到 `.env`、`node_modules/`、`dist/` 或其他作品，先核對工作目錄和 `.gitignore`。不要上傳機密或整份課程。

6. 確認只有作品原始檔和設定後，將下方的 `你的儲存庫網址` 換成第 4 步複製的網址，逐行執行。

   ```bash
   git add .
   git commit -m "完成整盒計數"
   git branch -M main
   git remote add origin 你的儲存庫網址
   git push -u origin main
   ```

7. 在 Vercel 選 `Add New...`、`Project`，找到剛才的儲存庫，按 `Import`。親自核對下表後按 `Deploy`。這一步會把網站發布到雲端。

| 畫面欄位 | 此作品的值 | 原因 |
| --- | --- | --- |
| `Root Directory` | 儲存庫根目錄 `./` | 這一層有 `package.json` |
| `Framework Preset` | `Vite` | 作品使用 Vite |
| `Build Command` | `npm run build` | 雲端會從你上傳的原始檔重新打包 |
| `Output Directory` | `dist` | 這裡放打包後的靜態檔案 |

8. 手機開啟部署（Deployment）完成後的網站網址，按「+10」「+10」「-1」「歸零」，依序應為 10、20、19、0。若少了新按鈕，比對部署紀錄與 GitHub 最新提交是否相同。

**換你試試**　在 `index.html` 的 `<title>` 加入「整盒版」，重做本機打包和預覽。執行 `git add index.html`、`git commit -m "標示整盒版"`、`git push`，確認新部署的分頁標題和計數功能。

[課程首頁](../../../../README.md) ｜ [第 3 站](../../../03-Vite與React/延伸實作/05-React核心概念/主題.md) ｜ [第 5 站：一句話問答](../../C-AI應用整合/05-Serverless-Vercel後端/主題.md)

<details>
<summary>選讀｜換成雙班競賽計時器，或處理多頁網址重新整理問題</summary>

## 1. 練習專案：雙班競賽計時器

為了進行部署練習，我們提供了一個基於 Vite + React + TypeScript 所寫的「雙班競賽計時器」網頁小工具。

### 🤖 原始生成 Prompt 參考
```text
請用 vite-react-typescript 做單一網頁：
1. 兩個獨立計時器，給兩班比賽同時計時；
2. 每組有開始、暫停、重設；
3. 時間用 MM:SS（或 HH:MM:SS）、字大易讀；
4. 兩組互不干擾；
5. 不需後端。
請給完整程式碼與簡短操作說明。
```

### 📁 專案檔案下載

- [📥 google_ai_studio_雙班競賽計時器專案ZIP檔)](ai_studio_專案來源/dual-competition-timers.zip)
- [💻 雙班競賽計時器原始碼](ai_studio_專案來源/dual-competition-timers/)

### 📂 專案架構參考

| 路徑 | 用途或類型 |
| --- | --- |
| `dual-competition-timers/.env.example` | 檔案 |
| `dual-competition-timers/.gitignore` | 檔案 |
| `dual-competition-timers/README.md` | 檔案 |
| `dual-competition-timers/index.html` | 檔案 |
| `dual-competition-timers/metadata.json` | 檔案 |
| `dual-competition-timers/package.json` | 檔案 |
| `dual-competition-timers/tsconfig.json` | 檔案 |
| `dual-competition-timers/vite.config.ts` | 檔案 |
| `dual-competition-timers/src/` | 資料夾 |
| `dual-competition-timers/src/App.tsx` | 檔案 |
| `dual-competition-timers/src/index.css` | 檔案 |
| `dual-competition-timers/src/main.tsx` | 檔案 |
| `dual-competition-timers/src/components/` | 資料夾 |
| `dual-competition-timers/src/components/Timer.tsx` | 檔案 |

---

## 1.1 由於這個專案是在google ai studio中產生的，所以會有一些額外的檔案，可以不用理會。

可以請AI檢查,並修改,prompt如下:

```text
檢查這個vite專案是否有不必要的檔案或設定,並修改
```



## 2. 本機端開發與測試

開始修改設定前，請先透過 AI 編輯器將專案 Clone 下來或在終端機中開啟目標資料夾，並確保專案在本地端能正常運行：

```bash
# 安裝所有依賴套件
npm install

# 啟動開發用伺服器進行測試
npm run dev
```

確認網頁能順利呈現且功能正常後，我們再進行後續的部署動作。

---

## 4. 常見問題：使用 React Router 導致的 404 錯誤 (SPA 路由設定)

如果你在專案中使用了 `react-router-dom` 的 `BrowserRouter`，你可能會發現：
- 透過網頁內的連結跳轉頁面很正常。
- 但是**直接在瀏覽器輸入子路徑（例如：`https://你的網址/about`）或是在子頁面重新整理時，會出現 404 Not Found 錯誤。**

這是因為 Vercel 預設會去尋找對應路徑的實體 HTML 檔案（例如 `/about/index.html`），但我們的 React 單頁應用程式 (SPA) 實際上只有一個 `index.html`。

### 解決方案：新增 `vercel.json` 設定檔

要解決這個問題非常簡單，只需在你的**專案根目錄**（與 `package.json` 檔案同層）建立一個名為 `vercel.json` 的檔案，並輸入以下內容：

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

這段設定會告訴 Vercel：「無論使用者存取什麼路徑，都一律將請求重新導向給 `index.html`」，接著 React Router 就會自動接手並渲染對應的元件。加上這個檔案後，重新推送程式碼或重新部署，404 的問題就能迎刃而解！

---

</details>

[返回F-測試與維護](../README.md)
