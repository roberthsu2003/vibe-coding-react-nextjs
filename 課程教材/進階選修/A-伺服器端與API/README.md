# 選修 A｜設計商品應用程式介面（API）

店員想讓另一套點餐工具讀取早餐型錄。它不需要網頁，只需要資料。你要提供一個可以搜尋的網址，並讓對方分得清「查無資料」、「輸入錯誤」和「服務故障」。

**開始前要有**　第 4 階段 `product-next` 的練習副本，做法見[選修總覽](../README.md)。

**本章位置**　`app/api/products/route.ts`

## 你要懂的 20%

網頁給人看，**應用程式介面（API）給程式看**。它像餐廳的出餐口：對方照規定點餐，你照規定出餐。

在 Next.js，資料夾裡放 `page.tsx` 會得到網頁，放 `route.ts` 就會得到 API，稱為路由處理函式（Route Handler）。

![請求送到 API 後可能得到的狀態碼](../../共用資源/images/a-http-status.svg)

設計 API 只要先回答三件事：

- **對方想做什麼**：`GET` 是讀取，`POST` 是新增。
- **結果如何**：狀態碼 200 成功、400 是對方送錯、500 是你這邊出錯。
- **回傳什麼**：資料格式用 JSON，只放對方需要的欄位，不放庫存。

**看懂這幾行**

```ts
const values = new URL(request.url).searchParams.getAll('q')
if (values.length > 1 || q.length > 30) {
  return Response.json({ error: '請檢查搜尋條件' }, { status: 400 })
}
```

- `searchParams` 是網址 `?` 後面的條件。`?q=紅茶` 的 `q` 就是紅茶。
- 先檢查，不合格就提早回傳 400，後面的程式不會執行。

## 交給 AI 的 80%

```text
在這份 Next.js 專案新增 app/api/products/route.ts，只提供 GET。
沿用 app/products/data.ts 的 readProducts，不要重寫讀檔。
可用網址參數 q 搜尋品名，最多 30 字。q 重複出現或太長時回傳 400。
找不到商品時回傳 200 和空陣列。讀取失敗時回傳 500 和固定訊息。
回應不可以包含庫存，也不要帶出檔案路徑等內部資訊。
保留原本的商品頁，完成後列出測試網址。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 開啟 `/api/products` | 四筆商品，沒有庫存欄位 |
| 開啟 `/api/products?q=紅茶` | 一筆，售價 40 |
| 開啟 `/api/products?q=牛奶` | 空陣列 `[]`，狀態碼 200 |
| 開啟 `/api/products?q=a&q=b` | 狀態碼 400，「請檢查搜尋條件」 |
| 用 Postman 對同一網址送出 `POST` | 狀態碼 405 |
| 開啟原本的 `/products` | 商品頁照常顯示 |

狀態碼在開發人員工具的「網路（Network）」分頁查看。通過後提交「新增商品查詢 API」。

**不對時這樣說**　「開啟 /api/products 得到 404。請確認這個專案使用 app 還是 src/app，route.ts 是否放在正確的那一個資料夾。」

## 換你試試

加入分類條件 `category`。搜尋「咖啡」並選「輕食」時，應得到空陣列和 200。

再想一想：如果日後要開放新增商品，還缺少什麼？

<details>
<summary>核對想法</summary>

缺少身分驗證和擁有者檢查。沒有這兩項就開放 `POST`，任何知道網址的人都能寫入。這部分要接續第 5 階段的會員與權限。

</details>

## 確認你懂了

搜尋「牛奶」找不到商品，為什麼回傳 200，而不是 404？

<details>
<summary>看答案</summary>

請求本身沒有問題，伺服器也順利查完，結果剛好是零筆，所以是成功。404 表示沒有這個網址，或指定的那一筆資料不存在。

</details>

## 接著練習雲端功能

想學圖片、檔案、計數和資料庫等雲端服務，進入 [Next.js × Vercel 雲端功能](10-Next.js-Vercel生態系與雲端服務整合/主題.md)，共七個範例。範例 1 到 3 只需要自己的電腦，範例 4 到 7 需要雲端帳號。

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜app/api/products/route.ts</summary>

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

</details>

[返回選修總覽](../README.md) · [下一條｜選修 B](../B-獨立後端/README.md)
