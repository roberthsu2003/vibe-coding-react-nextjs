# 選修 B｜用 Express 建立獨立後端

[選修總覽](../README.md) · [動手做](#動手做讓兩個服務分工) · [延伸講義](#延伸講義) · [課堂練習](#課堂練習三選一)

客服要查價，顧客看到的型錄仍須排除庫存。先用公開商品練習把網站和服務分開啟動。

**開始前要有**　第 3 階段 product-react 副本，另在旁邊建立 product-server。使用 Node.js、npm 和兩個終端機（Terminal）。

## 你要理解的 20%

前端專用後端（BFF）負責整理回應。開發時 Vite 代理（Proxy）轉送 /api，正式環境若網站與服務不同來源，必須另外設定跨來源資源共用（CORS）。這項設定不會替你驗證會員身分。

## 動手做｜讓兩個服務分工

1. 先在前端執行 `npm run dev`。在瀏覽器打開 `/api/products`，觀察目前還拿不到商品陣列。
2. 將下列提示詞交給人工智慧（AI）工具。請先讀懂計畫，操作只限練習副本。

```text
我正在做商品管理系統的練習副本。
請說明如何調整 product-server/index.js 與前端的 vite.config.ts。
新增 GET /api/products，僅回編號、品名和價格。
保留前端原本的檔案載入，測一次服務開啟和關閉。
請先說明修改位置和測試步驟，不改檔也不上傳。
```

3. 在 `product-server` 執行以下指令，將前端 `public/products.json` 複製到同一層。

```sh
npm init -y
npm pkg set type=module
npm pkg set "scripts.start=node index.js"
npm install express cors
```

新增完整的 `index.js`。

```js
import express from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'

const app = express()
const items = JSON.parse(readFileSync('products.json', 'utf8'))
if (process.env.FRONTEND_ORIGIN) {
  app.use(cors({ origin: process.env.FRONTEND_ORIGIN }))
}
app.get('/api/products', (req, res) => {
  // 只挑公開欄位，這份清單不提供庫存。
  res.json(items.map(({ id, name, price }) => ({ id, name, price })))
})
app.listen(Number(process.env.PORT || 3000))
```

4. 在後端執行 `npm start`。先開 `http://localhost:3000/api/products`，確認有四筆。前端若沒有 `vite.config.ts`，建立下方完整設定。若已有設定，只合併 `server`，保留原有外掛。

```ts
import { defineConfig } from 'vite'

export default defineConfig({
  server: { proxy: { '/api': 'http://localhost:3000' } }
})
```

5. 重啟前端並開啟前端網址加 `/api/products`。兩邊結果應一致。原本的編輯表單需要六欄，請勿直接把三欄回應傳給它。
6. 若要獨立部署到 Render，以僅含 `product-server` 的儲存庫根目錄為起點。建置用 `npm install`，啟動用 `npm start`，`FRONTEND_ORIGIN` 填前端正式來源，不加路徑。前端正式版改用服務的完整網址。部署前確認已移除所有內部測試資料。

> **常見問題**　若回應是網頁標記，先確認後端有啟動，再核對代理設定和前端連接埠。

**換你試試**　加入商品編號查詢，編號 3 回傳紅茶，不存在的編號回傳 404。

## 延伸講義

> 原始範例保留匯出時的內容。請用假值比對，切勿把真實金鑰（Key）放進原始前端。原始說明中的 `.env.local` 需在本機副本自行建立。

以下講義可獨立操作。先看各自的起始檔和套件設定。凡是以 `cd 課程教材/` 開頭的指令，都從儲存庫根目錄執行。

### [04 - BFF 與 Express 代理](04-BFF與Express代理/主題.md)

- [範例0-建立專案](04-BFF與Express代理/範例0-建立專案.md)
- [範例1-建立Express基礎後端](04-BFF與Express代理/範例1-建立Express基礎後端.md)
- [範例2-串接GeminiAPI與保護金鑰](04-BFF與Express代理/範例2-串接GeminiAPI與保護金鑰.md)
- [範例3-設定Vite代理與前端介面實作](04-BFF與Express代理/範例3-設定Vite代理與前端介面實作.md)
- [範例4-編譯整合與雲端部署準備](04-BFF與Express代理/範例4-編譯整合與雲端部署準備.md)

### [將 Google AI Studio 單純 React 專案轉為 BFF 模式 (Express API Proxy)](BFF+Express_API_proxy/README.md)

- [專案目錄｜ai_studio_專案來源/gemini-一句話問答](BFF+Express_API_proxy/ai_studio_專案來源/gemini-一句話問答)
- [專案目錄｜轉換為BFF架構的專案/轉換為BBF的專案](BFF+Express_API_proxy/轉換為BFF架構的專案/轉換為BBF的專案)

## 課堂練習（三選一）

提示詞請連同本章情境傳給工具，只在副本練習，保留已通過的功能。

| 情境 | 功能與提示詞 | 完成標準 |
| --- | --- | --- |
| 客服查價 | 請只改後端，加入價格上限並驗證整數。 | 上限 50 只回紅茶，負數回 400。 |
| 同事想知道服務是否啟動 | 請新增 GET /health，只回傳服務狀態。 | 回應沒有環境變數和檔案路徑。 |
| 前端要處理斷線 | 請在獨立查價區加入重試按鈕。 | 停掉後端有錯誤提示，重啟後可重試。 |

## 自我檢核

- [ ] 我能說明「讓兩個服務分工」的資料從哪裡來，結果要到哪裡看。
- [ ] 我已測過正常與失敗情境，能說明如何復原練習副本。

[上一條｜設計商品應用程式介面（API）](../A-伺服器端與API/README.md) · [下一條｜用人工智慧（AI）撰寫商品介紹](../C-AI應用整合/README.md)
