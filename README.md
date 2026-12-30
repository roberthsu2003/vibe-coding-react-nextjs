# 從 Vibe Coding 到專業開發｜用 React 和 Next.js 做出能上線的網站

> 你可以把大部分程式交給人工智慧（AI）工具。你要掌握關鍵的 20%，能說清楚資料從哪裡來、按下按鈕會發生什麼，以及怎麼驗證修改。
>
> 適合想從第一張網頁開始，親手建立環境、打包、部署並維護網站的初學者。

## 課程大綱

**學習路線**　[網頁基礎](#第-1-階段網頁基礎) → [Node.js](#第-2-階段建立-nodejs-開發環境) → [Vite 與 React](#第-3-階段使用-vite-與-react) → [Next.js 上線](#第-4-階段用-nextjs-建立網站並發布至-vercel) → [伺服器端與資料庫](#第-5-階段伺服器端與資料庫)

**第一次上課**　準備 VS Code、瀏覽器和 AI 工具，從「做一張庫存清點頁」開始。想從中間加入，可以先看各單元的「開始前要有」。

- **第 1 階段**用瀏覽器看成果。第 2 階段再安裝 Node.js 和套件管理工具（npm）。
- **第 3 階段**用同一個專案（Project）`my-react-app` 練習。請在有 `package.json` 的資料夾執行指令。
- **第 4 階段**另建 Next.js 網站，準備 Git、GitHub 和 Vercel 帳號。第 5 階段練習個人資料時再準備 Supabase 帳號。

### 第 1 階段｜網頁基礎

- [做一張庫存清點頁](00-HTML-CSS/README.md)
  - **實作成品**　用超文字標記語言（HTML）安排內容，用階層式樣式表（CSS）調整小標題與間距。
  - **開始前要有**　VS Code、瀏覽器。
- [用 JavaScript 讓按鈕計數](00-HTML-CSS-JavaScript/README.md)
  - **實作成品**　從 10 開始的計數器，連按兩次「+1」得到 12。
  - **開始前要有**　能找到按鈕文字與樣式。這一課會安裝 Live Server。

### 第 2 階段｜建立 Node.js 開發環境

- [安裝 Node.js，從終端機（Terminal）執行 JavaScript](00-Node.js與npm/README.md)
  - **實作成品**　能查出 Node.js 和 npm 版本，用兩種指令印出 `Hello from Node.js`。
  - **開始前要有**　能安裝軟體的電腦、VS Code。
- [接手別人寫好的專案](00-Node.js與npm/範例2-認識package.json.md)
  - **實作成品**　能讀懂 `package.json`、安裝套件，關閉後重新啟動 `npm-lab`。
  - **開始前要有**　Node.js、npm 和上一單元的練習專案副本。

### 第 3 階段｜使用 Vite 與 React

- [用 Vite 建立第一個 React 專案](01-環境建置/主題.md)
  - **實作成品**　執行 `npm run dev` 後，瀏覽器能開啟標題為「庫存練習」的網頁。
  - **開始前要有**　Node.js、npm 和空白工作資料夾。
- [自己打包，分辨開發版與預覽版](02-Vite入門/主題.md)
  - **實作成品**　能找到 `dist/`，重新打包後在預覽網址看到新標題。
  - **開始前要有**　上一單元的 `my-react-app`。
- [用 React 改寫計數器](05-React核心概念/主題.md)
  - **實作成品**　同一頁能逐件、整盒計數及歸零。完成[整盒計數練習](05-React核心概念/範例6-整盒計數.md)後，從 0 按兩次「+10」得到 20。
  - **開始前要有**　同一份 `my-react-app`，從範例 0 步驟 3 接續。

### 第 4 階段｜用 Next.js 建立網站並發布至 Vercel

- [建立商品型錄與聯絡表單](07-Next.js/主題.md)
  - **實作成品**　能切換首頁、關於、商品與聯絡頁。伺服器（Server）負責載入商品和檢查留言。
  - **開始前要有**　會操作 React 元件（Component），另備空白資料夾。
- [親手把 Next.js 網站發布至 Vercel](07-Next.js/範例6-部署至Vercel.md)
  - **實作成品**　可用手機開啟的正式網址，商品價格正確，空白留言會被拒絕。
  - **開始前要有**　完成上一單元的 `next-catalog`、Git、GitHub 與 Vercel 帳號。

### 第 5 階段｜伺服器端與資料庫

第 4 階段的表單只檢查輸入。接下來分別練習「怎麼讓其他程式讀寫資料」和「誰能看見儲存的資料」。兩個練習各自建立新專案。

- [建立應用程式介面（API）](10-Next.js-Vercel生態系與雲端服務整合/範例1-RouteHandlers與Serverless.md)
  - **實作成品**　用路由處理函式（Route Handlers）讀取與新增留言。送出有效內容得到 `201`，缺少內容得到 `400`。記憶體中的留言僅供測試。
  - **開始前要有**　會建立 Next.js 網站，依範例另建 `cloud-features`。
- [讓使用者登入並管理自己的待辦事項](11-Supabase生態系與應用/主題.md)
  - **實作成品**　以身分驗證（Authentication）辨認使用者，用資料列層級安全性（RLS）限制存取資料庫（Database）中的待辦事項。
  - **開始前要有**　Supabase 練習帳號，另建 `supabase-fullstack-app`，先做範例 1～3。
- [整合檔案上傳與即時更新](11-Supabase生態系與應用/README.md)
  - **實作成品**　登入後能上傳圖片，在另一個視窗看到資料更新。
  - **開始前要有**　沿用待辦事項專案，接續範例 4、5。

## 交作業

- **第 3 階段**　交打包成功紀錄和預覽操作結果。從 0 按「+10」「+10」「+1」「-1」「歸零」，應依序看到 10、20、21、20、0。
- **第 4 階段**　交 Vercel 正式網址、建置紀錄，以及一次成功和一次失敗的表單測試。請使用測試資料。
- **第 5 階段**　用兩個測試帳號驗證權限。甲新增的私人待辦事項，重新整理後甲仍看得到，乙和未登入的訪客都讀不到。

## 前置與深度

- **網頁排版**　[用 Tailwind CSS 排版](00-HTML-TailwindCSS/README.md)
- **型別（Type）與編譯**　[TypeScript 編譯](00-HTML-CSS-Node-TypeScript/README.md) → [環境設定](03-TypeScript配置/主題.md) → [語法](08-TypeScript語法/主題.md)
- **元件與路由（Routing）**　[React 進階](09-React/主題.md) · [Remix 與 React Router](06-remix/主題.md)
- **單元測試（Unit Tests）**　[從第一個測試開始](03.5-UnitTesting/主題.md) · [加到自己的專案](03.5-UnitTesting/主題.md#把單元測試加進你的專案參考流程)

## 實戰選修

- [發布 Vite 靜態網站](static-deploy-vercel/README.md)
  - **實作成品**　用 [Vercel](00-Vercel簡介/README.md) 或 [GitHub Pages](github-docs-site/README.md) 分享計數器。
  - **開始前要有**　第 3 階段的 Vite 作品。第 4 階段的 Next.js 有自己的部署步驟。
- [用無伺服器函式（Serverless Functions）保護 Gemini 金鑰（Key）](05-Serverless-Vercel後端/主題.md)
  - **實作成品**　[發布一句話問答](05-Serverless-Vercel後端/範例4-部署至Vercel雲端.md)，再參考[完整轉換案例](Serverless_後端/README.md)。
  - **開始前要有**　Vercel 帳號和 Google AI Studio 作品副本。示範外洩只用假值，真正的金鑰只放在伺服器端。
- [用 Express 建立前端專用後端（BFF）](04-BFF與Express代理/主題.md)
  - **實作成品**　完成 [Vite 代理設定](Vite進階與優化/主題.md)，將獨立後端[發布至 Render](BFF+Express_API_proxy/README.md)。
  - **開始前要有**　會追蹤瀏覽器送出的請求（Request），能分辨前端與後端。
- [整合 Next.js 與 Vercel 雲端服務](10-Next.js-Vercel生態系與雲端服務整合/主題.md)
  - **實作成品**　結合圖片、儲存與請求頻率限制，做出[個人社交名片](Next.js_Vercel_雲端名片/README.md)。
  - **開始前要有**　第 4 階段的部署經驗和第 5 階段的介面基礎。
