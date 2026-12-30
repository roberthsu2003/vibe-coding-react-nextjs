# 範例 6｜親手把 Next.js 商品型錄發布至 Vercel

[課程總覽](../../../../README.md) › [第 4 階段](主題.md) › 正式發布

同事需要一個關掉你電腦後仍能使用的網址。請接續[範例 5 的表單](範例5-Server-Actions表單處理.md)，準備 Git、GitHub 和 Vercel 帳號。

## 動手做｜在本機檢查正式版本

1. 在 `next-catalog` 開啟 `/products` 和 `/contact`。確認商品和表單可用後，回終端機（Terminal）按 `Ctrl+C` 停止開發服務。
2. 請人工智慧（AI）工具幫你核對設定。

   ```text
   我要把 Next.js 型錄發布到 Vercel，保留伺服器表單驗證。
   請只讀 package.json、next.config.ts 和 src/app/contact。
   說明建置和啟動指令、根目錄，以及怎麼驗證空白留言。
   不讀 .env、不改檔、不執行指令也不上傳。
   ```

3. 在有 `package.json` 的 `next-catalog` 內逐行執行。若某一步失敗，先處理第一個錯誤，再重跑該步。

   ```bash
   npm run lint
   npm run build
   npm start
   ```

4. 核對建置（Build）紀錄包含 `/`、`/about`、`/products` 和 `/contact`。在啟動指令顯示的網址重做表單測試，完成後按 `Ctrl+C`。

| 要確認的項目 | 第 3 階段 Vite | 這一站 Next.js |
| --- | --- | --- |
| 本機產物 | `dist/` | `.next/` |
| 檢查建置結果 | `npm run preview` | `npm start` |
| Vercel 輸出設定 | 靜態檔案目錄 `dist` | 保留 Next.js 框架預設值，讓伺服器動作（Server Action）可執行 |

## 動手做｜從 GitHub 部署到正式環境

1. 在 GitHub 新建空白儲存庫（Repository）`next-catalog`，不要加入其他檔案。複製儲存庫網址。
2. 回到本機 `next-catalog` 執行 `git init`、`git status --short` 和 `git remote -v`。建立工具可能已初始化 Git，請確認目前沒有指向其他作品的遠端網址。

   > 若看到 `.env`、`node_modules/`、`.next/` 或課程其他單元，先停下來檢查所在位置與 `.gitignore`。這個型錄不需要任何私密金鑰（Key）。

3. 確認變更只有型錄的原始檔和設定後，將下方的 `你的儲存庫網址` 換成剛複製的網址。以下適用於尚未設定 `origin` 的新專案（Project）。

   ```bash
   git add .
   git commit -m "完成商品型錄與留言驗證"
   git branch -M main
   git remote add origin 你的儲存庫網址
   git push -u origin main
   ```

4. 在 Vercel 選 `Add New...`、`Project`，選擇剛上傳的 `next-catalog`，按 `Import`。
5. 確認根目錄 `Root Directory` 是 `./`，框架 `Framework Preset` 是 `Next.js`。保留框架的建置與輸出設定。此處使用儲存庫根目錄，因為這一層有型錄的 `package.json`。
6. 按下 `Deploy` 會把網站發布到雲端。確認正式環境（Production）的部署成功，複製正式網域的網址。
7. 本機服務保持關閉，用手機打開正式網址，完成下表並記錄結果。

| 操作 | 預期結果 |
| --- | --- |
| 點「關於我們」再回首頁 | 可開啟兩個頁面，首頁顯示自己的標題 |
| 直接開啟 `/products` 再重新整理 | 商品 A 為 100、商品 B 為 200 |
| 在 `/contact` 填「小明」，留言只填空格 | 顯示「請填寫姓名和留言」 |
| 改填「商品 A 有現貨嗎？」再送出 | 顯示「感謝你的留言！」，這一版不保存留言 |

若顯示舊版，對照 Vercel 部署紀錄和 GitHub 最新提交。若出現 `404`，檢查根目錄及 `src/app` 下的頁面檔名。若表單無法送出，確認使用 Next.js 框架設定，並查看該次部署的執行紀錄。

**換你試試**　在 `src/app/products/page.tsx` 將商品 B 的價格改為 220。重新打包、本機驗收後依序執行以下指令。

```bash
git add src/app/products/page.tsx
git commit -m "更新商品 B 售價"
git push
```

確認正式環境出現新部署後，在同一個網址重新整理。商品 A 仍是 100，商品 B 變為 220。

[下一階段：建立留言介面](../../../進階選修/A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例1-RouteHandlers與Serverless.md) ｜ [Vercel 的 Next.js 部署說明](https://vercel.com/docs/frameworks/full-stack/nextjs)

[返回04-Next.js與Vercel](../../README.md)
