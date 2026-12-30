# 範例 0｜準備一句話問答副本

同事傳來 Google AI Studio 的網站，想知道網頁能否直接發布。先用假金鑰（Key）做一次本機檢查。

## 動手做｜準備環境

1. 在 VS Code 的終端機（Terminal）安裝 Vercel 命令列工具（CLI）。已安裝的人從第二行開始。

   ```bash
   npm install -g vercel
   vercel --version
   vercel login
   ```

2. 按終端機的提示，在瀏覽器登入第 4 站的帳號。回到終端機執行 `vercel whoami`，核對帳號名稱。
3. 在檔案管理員開啟 `05-Serverless-Vercel後端/ai_studio_專案來源/`。將 `gemini-一句話問答` 整個資料夾複製到課程外，將副本改名為 `my-serverless-app`。已下載壓縮檔的人直接使用解壓縮後含有 `package.json` 的那一層。
4. 用 VS Code 開啟副本，確認有 `src/App.tsx`、`vite.config.ts` 和 `.gitignore`。若缺少隱藏檔，請從原資料夾補齊。執行 `npm install`。
5. 請人工智慧（AI）工具協助解讀這個專案（Project）。

   ```text
   這是一句話問答網站，我要確認打包後能不能安全分享。
   只讀 src/App.tsx 與 vite.config.ts，找出 GEMINI_API_KEY。
   請解釋 define 如何讓值進入網頁，教我用假值驗證。
   不讀 .env、不改檔、不執行指令也不上傳。
   ```

6. 對照 `src/App.tsx` 的 `process.env.GEMINI_API_KEY` 與 `vite.config.ts` 的 `define`。打包時，Vite 會把程式裡的這個名稱換成設定的值。

## 動手做｜用假值確認打包風險

> 只在自己的 `my-serverless-app` 副本操作。這一步不使用真正的金鑰，也不要發布這個版本。

1. 在副本根目錄建立 `.env`，只填入下列假值。

   ```dotenv
   GEMINI_API_KEY=DEMO_ONLY_7391
   ```

2. 親手執行 `npm run build`。
3. 在編輯器直接打開 `dist/assets/` 中的 `index-*.js`，搜尋 `DEMO_ONLY_7391`。若找不到，確認開啟的是這次產生的檔案，並檢查 `.env` 是否與 `package.json` 同層。
4. 保留假值，完成前後端改造後再打包比對。

**換你試試**　只改假值的最後一碼再打包。你能找到新值嗎？記下這次搜尋的字串。

[返回第 5 站](主題.md) ｜ [接著建立後端](範例1-建立ServerlessFunction.md)

[返回C-AI應用整合](../README.md)
