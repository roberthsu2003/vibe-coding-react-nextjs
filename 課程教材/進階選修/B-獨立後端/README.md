# 選修 B｜用 Express 建立獨立後端

客服系統、點餐機和網站都要讀同一份商品，資料不能只藏在網站裡。本章把商品資料交給一個獨立的後端服務，網站再向它拿資料。

**開始前要有**　第 3 階段 `product-react` 的練習副本，做法見[選修總覽](../README.md)。你會同時開兩個終端機。

**本章位置**　新資料夾 `shop/product-server`，以及前端副本的 `vite.config.ts`

## 你要懂的 20%

像餐廳分成外場和廚房：外場（前端）面對顧客，廚房（後端）準備餐點。專門替某個前端準備資料的後端，稱為 BFF（Backend For Frontend）。

分開後有兩個網址：前端在 5173，後端在 3000。瀏覽器預設不讓網頁讀取另一個來源的資料，所以開發時請 Vite 當傳話的人，稱為代理（Proxy）。

![開發時由 Vite 轉送，正式環境由 Express 同時提供](../../共用資源/images/b-proxy.svg)

**看到網頁不代表後端有啟動**，兩個服務要分別確認。

**看懂這幾行**

```js
app.get('/api/products', (_req, res) => {
  res.json(items.map(({ id, name, price }) => ({ id, name, price })))
})
```

- `app.get` 表示「有人用 GET 來這個網址時，執行後面的函式」。
- `res.json` 把資料送回去。
- 只挑三個欄位，庫存就不會離開後端。

## 動手準備

在 `shop` 資料夾開啟終端機：

```sh
mkdir product-server
cd product-server
git init
npm init -y
npm pkg set type=module "scripts.start=node index.js"
npm install express
```

建立 `.gitignore`，內容寫 `node_modules`。再把前端的 `public/products.json` 複製到 `product-server`。

## 交給 AI 的 80%

### 第一輪｜建立後端

```text
在 product-server 新增 index.js，使用 Express 和 ES Module。
啟動時讀取同資料夾的 products.json。
提供 GET /api/products，只回傳 id、name、price，不能出現庫存。
連接埠讀取 PORT，預設 3000。這一輪不要更改前端。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 在 `product-server` 執行 `npm start`，開啟 `http://localhost:3000/api/products` | 四筆商品，每筆只有三個欄位 |
| 搜尋回應中的 `stock` | 找不到 |
| 按 `Ctrl+C` 停止後重新整理 | 無法連線，證明資料來自這個服務 |

重新啟動後端，提交「建立商品後端」。

### 第二輪｜接上前端

```text
我有兩個專案：後端在 http://localhost:3000，前端是 Vite + React。
請調整前端的 vite.config.ts，把 /api 轉送到後端。
如果檔案已經存在，只加入 server.proxy，保留其他設定。
不要更改 App.tsx，原本的商品頁要照常運作。
```

| 操作 | 應看到 |
| --- | --- |
| 重新啟動前端，開啟前端網址加上 `/api/products` | 和後端相同的四筆資料 |
| 關閉後端再重新整理這個網址 | 出現錯誤，網路面板是紅色 |
| 開啟前端首頁 | 商品頁仍正常，因為它還在讀自己的 JSON |

通過後提交「設定開發代理」。

**不對時這樣說**　「前端的 /api/products 回傳的是一整頁 HTML。請檢查代理設定是否生效，並提醒我修改 vite.config.ts 後要重新啟動。」

## 換你試試

請 AI 在後端加入 `GET /api/products/:id`。編號 3 回傳紅茶，編號 99 回傳 404，編號 `abc` 回傳 400。

## 確認你懂了

開發時靠 Vite 代理就能連上後端，正式上線後代理還在嗎？

<details>
<summary>看答案</summary>

不在。Vite 代理只存在於開發伺服器。正式環境有兩種做法：由後端同時提供網頁，網址就相同；或是分開部署，並由後端設定跨來源資源共用（CORS），允許你的網站讀取。

</details>

## 接著練習保護金鑰

後端的另一個重要用途是保管金鑰。

| 單元 | 內容 | 適合 |
| --- | --- | --- |
| [BFF 與 Express 代理](04-BFF與Express代理/主題.md) | 五個範例，從空專案做出 AI 問答 | 想一步一步學 |
| [改造 AI Studio 專案](BFF+Express_API_proxy/README.md) | 把現成專案改成安全的架構 | 完成上一個單元後挑戰 |

不想管理伺服器時，可以比較[選修 C 的無伺服器做法](../C-AI應用整合/README.md)。

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜product-server/index.js</summary>

```js
import express from 'express'
import { readFileSync } from 'node:fs'

const app = express()
const items = JSON.parse(readFileSync('products.json', 'utf8'))

app.get('/api/products', (_req, res) => {
  // 只挑公開欄位，這份清單不提供庫存。
  res.json(items.map(({ id, name, price }) => ({ id, name, price })))
})

app.listen(Number(process.env.PORT || 3000))
```

</details>

<details>
<summary>參考程式｜vite.config.ts（沒有其他設定時）</summary>

```ts
import { defineConfig } from 'vite'

export default defineConfig({
  server: { proxy: { '/api': 'http://localhost:3000' } }
})
```

</details>

[上一條｜選修 A](../A-伺服器端與API/README.md) · [返回選修總覽](../README.md) · [下一條｜選修 C](../C-AI應用整合/README.md)
