# 選修 A｜設計商品應用程式介面（API）

[選修總覽](../README.md) · [動手做](#動手做讀取公開商品) · [延伸講義](#延伸講義) · [課堂練習](#課堂練習三選一)

店員想讓另一套工具讀取早餐型錄。你要提供可搜尋的商品清單，並讓對方分清查無資料、輸入錯誤與服務失敗。

**開始前要有**　第 4 階段 product-next 的練習副本、Node.js 與 Postman。先執行 `npm install`，保留原本的商品頁。

## 你要理解的 20%

用 Next.js 路由處理函式（Route Handler）接收請求。超文字傳輸協定（HTTP）的方法表示要做的事，狀態碼表示結果。資料交換格式（JSON）只放前端需要的欄位。

## 動手做｜讀取公開商品

1. 先執行 `npm run dev`。在網址後加 `/api/products?q=紅茶`，確認還沒有這條路徑。
2. 將下列提示詞交給人工智慧（AI）工具。請先讀懂計畫，操作只限練習副本。

```text
我正在做商品管理系統的練習副本。
新增 app/api/products/route.ts，沿用 readProducts。只接受一個最多 30 字的 q。
保留商品詳細頁，回應不可包含庫存，錯誤不可帶出內部資訊。
以紅茶、牛奶和重複參數分別測試。
請先說明修改位置和測試步驟，不改檔也不上傳。
```

3. 在 `app/api/products/route.ts` 貼入以下完整內容。

```ts
import { readProducts } from '../../products/data'

export async function GET(request: Request) {
  const values = new URL(request.url).searchParams.getAll('q')
  const q = values[0]?.trim() ?? ''
  if (values.length > 1 || q.length > 30) {
    return Response.json({ error: '請檢查搜尋條件' }, { status: 400 })
  }
  try {
    const items = await readProducts()
    return Response.json(items.filter(p => p.name.includes(q)))
  } catch {
    return Response.json({ error: '型錄暫時無法使用' }, { status: 500 })
  }
}
```

函式先檢查參數，通過後才查資料。`readProducts` 會先排除庫存。前端可用 `fetch('/api/products?q=紅茶')` 取得回應，先看 `response.ok` 再讀 `response.json()`。

4. 在 Postman 選 `GET`，輸入實際開發網址加上表中路徑，按 `Send`。

| 路徑 | 狀態碼與結果 |
| --- | --- |
| `/api/products` | 200，四筆 |
| `/api/products?q=紅茶` | 200，一筆，售價 40 |
| `/api/products?q=牛奶` | 200，空陣列 |
| `/api/products?q=a&q=b` | 400，請檢查搜尋條件 |

5. 在同一路徑改用 `POST`，應得到 405。要練習寫入，先在下面的留言範例觀察請求內容。正式商品寫入須接續第 5 階段的會員驗證與資料權限。

| 後續設計 | 需要驗證的內容 |
| --- | --- |
| `POST /api/products` | 新增一筆，擁有者由登入身分決定 |
| `PUT /api/products/3` | 取代整份可編輯欄位，缺欄要拒絕 |
| `PATCH /api/products/3` | 僅修改指定欄位，禁止改擁有者 |
| `DELETE /api/products/3` | 核對擁有者，成功後再查不到該筆 |

> 這張表是寫入設計練習。上面的完整程式只開放讀取。不要為測試方便而開放公共寫入。

> **常見問題**　收到 404 時檢查工作區使用 app 或 src/app，兩種入口只能選一種。

**換你試試**　加入分類參數，選輕食並搜尋咖啡應回傳空陣列。

## 延伸講義

以下講義可獨立操作。先看各自的起始檔和套件設定。凡是以 `cd 課程教材/` 開頭的指令，都從儲存庫根目錄執行。

### [10 - Next.js × Vercel 雲端原生功能](10-Next.js-Vercel生態系與雲端服務整合/主題.md)

- [範例1-RouteHandlers與Serverless](10-Next.js-Vercel生態系與雲端服務整合/範例1-RouteHandlers與Serverless.md)
- [範例2-ImageOptimization](10-Next.js-Vercel生態系與雲端服務整合/範例2-ImageOptimization.md)
- [範例3-EdgeRuntime](10-Next.js-Vercel生態系與雲端服務整合/範例3-EdgeRuntime.md)
- [範例4-VercelBlob](10-Next.js-Vercel生態系與雲端服務整合/範例4-VercelBlob.md)
- [範例5-UpstashRedis計數與限流](10-Next.js-Vercel生態系與雲端服務整合/範例5-UpstashRedis計數與限流.md)
- [範例6-SupabaseDatabase](10-Next.js-Vercel生態系與雲端服務整合/範例6-SupabaseDatabase.md)
- [範例7-SupabaseStorage](10-Next.js-Vercel生態系與雲端服務整合/範例7-SupabaseStorage.md)

## 課堂練習（三選一）

提示詞請連同本章情境傳給工具，只在副本練習，保留已通過的功能。

| 情境 | 功能與提示詞 | 完成標準 |
| --- | --- | --- |
| 客服要精準比對 | 請只改搜尋條件，改為品名完全相同才回傳。 | 茶找不到，紅茶一筆。 |
| 前端要顯示失敗狀態 | 請接上商品搜尋，先清掉上次錯誤，失敗時顯示重試。 | 400 和空陣列有不同提示。 |
| 店長想防止誤寫 | 請用 Postman 做一組讀取與未開放寫入的回歸檢查。 | GET 為 200，POST 為 405。 |

## 自我檢核

- [ ] 我能說明「讀取公開商品」的資料從哪裡來，結果要到哪裡看。
- [ ] 我已測過正常與失敗情境，能說明如何復原練習副本。

[下一條｜用 Express 建立獨立後端](../B-獨立後端/README.md)
