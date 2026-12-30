# 選修 F｜用測試守住補貨規則

[選修總覽](../README.md) · [動手做](#動手做讓錯誤先出現) · [延伸講義](#延伸講義) · [課堂練習](#課堂練習三選一)

店長規定庫存低於五件才補貨。改版後紅茶剛好五件卻被列入，你要用測試重現錯誤，並在發布前攔下它。

**開始前要有**　第 2 階段 product-node 的練習副本。另備第 3 階段 product-react，供後面測試前端和靜態部署。

## 你要理解的 20%

單元測試（Unit Test）給函式固定輸入並比對輸出。先測門檻上下，再用模擬測試（Mock）控制外部請求，避免拿真實服務當固定答案。

## 動手做｜讓錯誤先出現

1. 在 product-node 執行 `npm install` 與 `npm test`。將 `report.js` 的小於改成小於等於，重跑一次並找到紅茶邊界對應的失敗訊息。
2. 將下列提示詞交給人工智慧（AI）工具。請先讀懂計畫，操作只限練習副本。

```text
我正在做商品管理系統的練習副本。
只在副本加一份 Vitest 測試，保留原本的 npm test。
測試庫存 4、5、6 和門檻變成 6 的情況。
先解釋失敗原因，再把 report.js 修回正確規則。
請先說明修改位置和測試步驟，不改檔也不上傳。
```

3. 在副本執行以下指令。把 Vitest 的檔案命名為 `.spec.js`，原有的 Node.js 測試仍單獨執行。

```sh
npm install -D vitest
npm pkg set "scripts.check=vitest run report.spec.js"
```

4. 新增完整的 `report.spec.js`。

```js
import { expect, test } from 'vitest'
import { report } from './report.js'

const rows = [
  { name: '拿鐵', stock: 4 },
  { name: '紅茶', stock: 5 },
  { name: '美式咖啡', stock: 6 }
]

test('門檻本身不必補貨', () => {
  expect(report(rows)).toEqual({ total: 15, low: ['拿鐵'] })
  expect(report(rows, 6).low).toEqual(['拿鐵', '紅茶'])
})
```

5. 執行 `npm run check`，查看預期和實際清單。把判斷改回 `item.stock < limit`，重跑兩套測試和 `npm run report`。測試資料總數是 15，實際四筆練習資料仍是 18。
6. 在前端副本依下方元件測試和模擬測試設定，讓 `fetch` 分別回傳空陣列、四筆資料和錯誤。每次測試後還原模擬，核對找不到商品、四張卡片及載入失敗。
7. 發布前在 product-react 執行 `npm run build` 和 `npm run preview`。Vercel 靜態站使用該專案為根目錄，輸出 `dist`。GitHub Pages 子路徑另需設定 Vite 的 `base`，將 `fetch('/products.json')` 改成 `fetch(import.meta.env.BASE_URL + 'products.json')`，再驗證資料請求。

> 第 5 階段的登入和伺服器動作不能由靜態主機執行。物件儲存與請求頻率限制可另讀下方 Vercel Blob 和 Redis 練習。

> **常見問題**　若 Vitest 找不到測試，核對檔名與 scripts.check 都是 report.spec.js，並確認在副本目錄。

**換你試試**　加入零庫存與空清單，驗證空清單合計為零且沒有補貨品。

## 延伸講義

> 原始範例保留匯出時的內容。請用假值比對，切勿把真實金鑰（Key）放進原始前端。原始說明中的 `.env.local` 需在本機副本自行建立。

以下講義可獨立操作。先看各自的起始檔和套件設定。凡是以 `cd 課程教材/` 開頭的指令，都從儲存庫根目錄執行。

### [03.5 - 單元測試（Unit Tests）：Vitest / Jest](03.5-UnitTesting/主題.md)

- [範例1-純函式單元測試](03.5-UnitTesting/範例1-純函式單元測試.md)
- [範例2-React元件測試](03.5-UnitTesting/範例2-React元件測試.md)
- [範例3-自訂Hook測試](03.5-UnitTesting/範例3-自訂Hook測試.md)
- [範例4-Mock與外部依賴](03.5-UnitTesting/範例4-Mock與外部依賴.md)

### [第 4 站｜把計數器放到 Vercel](static-deploy-vercel/README.md)

- [專案目錄｜ai_studio_專案來源/dual-competition-timers](static-deploy-vercel/ai_studio_專案來源/dual-competition-timers)
- [專案目錄｜專案完成/dual-competition-timers完成](static-deploy-vercel/專案完成/dual-competition-timers完成)

### [將靜態網頁部署至 GitHub Pages](github-docs-site/README.md)

- [專案目錄｜ai_studio_專案來源/dual-competition-timers](github-docs-site/ai_studio_專案來源/dual-competition-timers)
- [專案目錄｜專案完成/dual-competition-timers完成](github-docs-site/專案完成/dual-competition-timers完成)

### [實戰：打造極簡個人社交名片](Next.js_Vercel_雲端名片/README.md)


**維護與效能**　[圖片最佳化](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例2-ImageOptimization.md) · [邊緣執行環境](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例3-EdgeRuntime.md) · [Vercel Blob](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例4-VercelBlob.md) · [Redis 限流](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例5-UpstashRedis計數與限流.md)。

## 課堂練習（三選一）

提示詞請連同本章情境傳給工具，只在副本練習，保留已通過的功能。

| 情境 | 功能與提示詞 | 完成標準 |
| --- | --- | --- |
| 店長想調整門檻 | 請再測門檻為 4 和 7 的清單。 | 前者零筆，後者三筆。 |
| 客服需要可靠的失敗提示 | 請模擬讀取失敗，核對畫面文字。 | 顯示載入失敗，不是空清單。 |
| 維護人員要追蹤效能 | 請比較兩次建置的檔案大小和商品請求。 | 記下相同操作條件、大小與狀態碼。 |

## 自我檢核

- [ ] 我能說明「讓錯誤先出現」的資料從哪裡來，結果要到哪裡看。
- [ ] 我已測過正常與失敗情境，能說明如何復原練習副本。

[上一條｜保留商品搜尋條件](../E-前端進階/README.md)
