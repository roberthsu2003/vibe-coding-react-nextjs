# 選修 C｜用人工智慧（AI）撰寫商品介紹

[選修總覽](../README.md) · [動手做](#動手做從一句話問答改為商品草稿) · [延伸講義](#延伸講義) · [課堂練習](#課堂練習三選一)

店員想替紅茶配一段介紹，服務中斷時顧客仍要讀得到原文。

**開始前要有**　建立 Google AI Studio「一句話問答」的練習副本。依下方範例 0 到 3 完成 Vercel 本機服務。只用假值檢查原版。

## 你要理解的 20%

無伺服器函式（Serverless Function）在後端讀取私密金鑰（Key）。前端只送商品描述，不傳會員資料。把回應視為待審稿，店員確認後才另行發布。

## 動手做｜從一句話問答改為商品草稿

1. 在工作副本核對 `src/App.tsx` 送往 `POST /api/gemini` 的內容，以及 `api/gemini.ts` 讀取的欄位。
2. 將下列提示詞交給人工智慧（AI）工具。請先讀懂計畫，操作只限練習副本。

```text
我正在做商品管理系統的練習副本。
只改 src/App.tsx 和 api/gemini.ts。
保留原本的錯誤提示，替紅茶產生一段不超過 30 字的草稿。
空白輸入不要呼叫模型，失敗要保留冷泡茶葉。
不寫入資料庫，不向瀏覽器傳送金鑰。
請先說明修改位置和測試步驟，不改檔也不上傳。
```

3. 在前端送出函式內，沿用原本的請求路徑。以下局部片段用來準備問題，取代原本直接送出的自由輸入。

```ts
const product = { name: '紅茶', price: 40, description: '冷泡茶葉' }
const prompt = [
  '依下列商品資料撰寫 30 字內的介紹。',
  '不要加上折扣或未提供的成分。',
  JSON.stringify(product)
].join('\n')
```

4. 檢查請求本文是否為 `JSON.stringify({ prompt })`。在後端先確認 `prompt` 是字串，去除空白後長度在 1 至 500 之間，否則回傳 400。模型呼叫失敗時回傳固定錯誤訊息，頁面繼續顯示 `product.description`。
5. 先在不設金鑰的情況下測試失敗，再於副本的 `.env.local` 設定 `GEMINI_API_KEY`。依示範重啟本機服務，核對成功回應的 `text`，檢查新稿是否符合原價和商品事實。
6. 執行 `npm run build`，只在 `dist` 搜尋原本使用的假值。若要發布，Vercel 根目錄選含 `api` 與 `package.json` 的工作副本，建置用 `npm run build`，靜態輸出為 `dist`，私密變數只供後端讀取。

> 公開前另加會員授權、用量限制與費用警示。原始碼內若曾出現真實金鑰，請停用並更換。

> **常見問題**　若前端收到 404，先確認啟動了含函式的服務。單獨預覽 dist 不會執行後端。

**換你試試**　讓模型只從四件商品中推薦一件搭配品，畫面售價一律取自本機資料。

## 延伸講義

> 原始範例保留匯出時的內容。請用假值比對，切勿把真實金鑰（Key）放進原始前端。原始說明中的 `.env.local` 需在本機副本自行建立。

以下講義可獨立操作。先看各自的起始檔和套件設定。凡是以 `cd 課程教材/` 開頭的指令，都從儲存庫根目錄執行。

### [第 5 站｜讓同事提問，讓後端保管金鑰](05-Serverless-Vercel後端/主題.md)

- [範例0-認識VercelCLI](05-Serverless-Vercel後端/範例0-認識VercelCLI.md)
- [範例1-建立ServerlessFunction](05-Serverless-Vercel後端/範例1-建立ServerlessFunction.md)
- [範例2-修改前端呼叫方式](05-Serverless-Vercel後端/範例2-修改前端呼叫方式.md)
- [範例3-本機測試與ViteProxy設定](05-Serverless-Vercel後端/範例3-本機測試與ViteProxy設定.md)
- [範例4-部署至Vercel雲端](05-Serverless-Vercel後端/範例4-部署至Vercel雲端.md)
- [專案目錄｜ai_studio_專案來源/gemini-一句話問答](05-Serverless-Vercel後端/ai_studio_專案來源/gemini-一句話問答)

### [將 Google AI Studio 單純 React 專案轉為-靜態網頁+ Vercel serverless functions](Serverless_後端/README.md)

- [無伺服器函式補充說明](Serverless_後端/serverless_functions_說明.md)
- [專案目錄｜ai_studio_專案來源/gemini-一句話問答](Serverless_後端/ai_studio_專案來源/gemini-一句話問答)
- [專案目錄｜轉換為Serverless專案/gemini-一句話問答](Serverless_後端/轉換為Serverless專案/gemini-一句話問答)

## 課堂練習（三選一）

提示詞請連同本章情境傳給工具，只在副本練習，保留已通過的功能。

| 情境 | 功能與提示詞 | 完成標準 |
| --- | --- | --- |
| 店長怕誤刊 | 請草稿和原文分開顯示，加入放棄按鈕。 | 放棄後冷泡茶葉仍在。 |
| 店員連按兩次 | 請送出時停用按鈕，失敗也要恢復。 | 網路面板只出現一次請求。 |
| 客服要核對推薦 | 請只接受本機清單存在的商品編號。 | 不存在的編號顯示無推薦。 |

## 自我檢核

- [ ] 我能說明「從一句話問答改為商品草稿」的資料從哪裡來，結果要到哪裡看。
- [ ] 我已測過正常與失敗情境，能說明如何復原練習副本。

[上一條｜用 Express 建立獨立後端](../B-獨立後端/README.md) · [下一條｜管理商品圖片與即時更新](../D-Supabase進階/README.md)
