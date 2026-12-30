# 進階選修｜六條延伸路徑

[課程首頁](../../README.md)

以下沿用舊講義與獨立範例。商品任務是延伸練習，請在副本操作。完成第 5 階段即可交付必修作品。

## A｜深入伺服器端與應用程式介面（API）

**開始前要有**　完成第 4 階段，另開練習分支。

認識超文字傳輸協定（HTTP）、資料交換格式（JSON）與 Next.js 路由處理函式（Route Handlers）。用 Postman 測試 GET 查詢、POST 新增、PUT 取代、PATCH 局部更新與 DELETE 刪除。

**實作成品**　讓前端呼叫 /api/products，測試空清單、錯誤價格、未登入及跨帳號拒絕，核對回應不外洩內部錯誤。

**對照教材**　[範例1-RouteHandlers與Serverless](../../10-Next.js-Vercel生態系與雲端服務整合/範例1-RouteHandlers與Serverless.md)

## B｜獨立後端開發

**開始前要有**　會執行 Node.js 和 Vite。

用 Express 建立前端專用後端（BFF），設定 Vite 代理（Proxy）與跨來源資源共用（CORS），再練習 Render 部署。

**實作成品**　從本機與正式前端各查詢一次商品，核對只允許指定來源。

**對照教材**　[04-BFF與Express代理](../../04-BFF與Express代理/主題.md) · [Vite進階與優化](../../Vite進階與優化/主題.md) · [BFF+Express_API_proxy](../../BFF+Express_API_proxy/README.md)

## C｜人工智慧（AI）應用程式整合

**開始前要有**　完成第 4 階段，準備測試用 Gemini 帳號。

保留 Google AI Studio 原始專案，從副本追蹤 Gemini 應用程式介面（API），把私密金鑰（Key）移至 Vercel 無伺服器函式（Serverless Functions）。

**實作成品**　替紅茶產生介紹與搭配推薦，失敗仍顯示原介紹，確認瀏覽器沒有私密金鑰。

**對照教材**　[05-Serverless-Vercel後端](../../05-Serverless-Vercel後端/主題.md) · [範例4-部署至Vercel雲端](../../05-Serverless-Vercel後端/範例4-部署至Vercel雲端.md) · [Serverless_後端](../../Serverless_後端/README.md)

## D｜Supabase 進階應用

**開始前要有**　完成第 5 階段，另開測試專案。

以商品和圖片關聯練習檔案儲存（Storage）、即時更新（Realtime）及多角色管理。

**實作成品**　甲上傳圖片，乙不能覆蓋，兩個視窗核對上架更新。另測未登入者不能取得草稿圖片。

**對照教材**　[11-Supabase生態系與應用](../../11-Supabase生態系與應用/主題.md) · [11-Supabase生態系與應用](../../11-Supabase生態系與應用/README.md)

另讀[檔案上傳](../../11-Supabase生態系與應用/範例4-Storage.md)和[即時更新](../../11-Supabase生態系與應用/範例5-Realtime.md)。

## E｜前端進階技術

**開始前要有**　完成第 3 階段，使用副本。

從 Tailwind CSS 與 TypeScript 深入語法開始，練習 React 進階掛鉤（Hooks）、共用狀態、Vite 設定與 Remix、React Router 路由（Routing）。

**實作成品**　切換清單與詳細頁後保留搜尋條件，核對窄螢幕卡片排版。

**對照教材**　[00-HTML-TailwindCSS](../../00-HTML-TailwindCSS/README.md) · [00-HTML-CSS-Node-TypeScript](../../00-HTML-CSS-Node-TypeScript/README.md) · [03-TypeScript配置](../../03-TypeScript配置/主題.md) · [08-TypeScript語法](../../08-TypeScript語法/主題.md) · [09-React](../../09-React/主題.md) · [06-remix](../../06-remix/主題.md) · [Vite進階與優化](../../Vite進階與優化/主題.md)

## F｜測試與網站維護

**開始前要有**　能建置 React 網站。

用 Vitest 或 Jest 進行元件測試（Component Testing）和模擬測試（Mock）。延伸至 Vercel Blob、Redis 與效能優化。

**實作成品**　測試空清單和失敗畫面，記錄載入差異。只用 GitHub Pages 或 Vercel 發布 Vite 靜態版。

**對照教材**　[03.5-UnitTesting](../../03.5-UnitTesting/主題.md) · [static-deploy-vercel](../../static-deploy-vercel/README.md) · [00-Vercel簡介](../../00-Vercel簡介/README.md) · [github-docs-site](../../github-docs-site/README.md) · [10-Next.js-Vercel生態系與雲端服務整合](../../10-Next.js-Vercel生態系與雲端服務整合/主題.md) · [Next.js_Vercel_雲端名片](../../Next.js_Vercel_雲端名片/README.md)
