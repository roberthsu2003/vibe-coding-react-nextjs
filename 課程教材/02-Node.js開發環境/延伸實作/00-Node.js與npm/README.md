# 第 2 階段｜建立 Node.js 開發環境

上一階段，你在瀏覽器按下按鈕，看到計數器更新。現在同事交給你一個只有 `index.js` 和 `package.json` 的資料夾。沒有網頁可以開，怎麼確認程式能跑？

Node.js 讓你在電腦上直接執行 JavaScript。套件管理工具（npm）用來安裝專案（Project）需要的套件，也能執行作者寫好的指令。這一階段先用 VS Code 和終端機（Terminal），暫時用不到 Live Server。

## 動手做｜安裝並確認環境

1. 在 VS Code 選「終端機」中的「新增終端機」，逐行輸入下列指令。若兩行都顯示版本號，直接到下一節。

   ```bash
   node -v
   npm -v
   ```

2. 若找不到指令，前往 [Node.js 下載頁](https://nodejs.org/en/download)，選擇長期支援版（LTS）。Windows 選 `.msi`，macOS 選 `.pkg`。開啟符合你電腦的安裝檔，保留 npm 安裝選項，依畫面完成安裝。
3. 完全退出 VS Code，再重新開啟。新增終端機，重跑上面兩行，記下各自的版本號。

> 如果 Windows 提示無法執行 `npm.ps1`，在終端機旁的下拉選單選 `Command Prompt`，再執行 `npm -v`。如果兩個指令都找不到，先確認安裝已完成，並重新開啟終端機。

## 動手做｜讓同一支程式跑兩次

1. 用 VS Code 的「開啟資料夾」選擇[最小專案](範例/最小專案/)。新開終端機，執行 `node index.js`，應看到 `Hello from Node.js`。
2. 把以下提示詞貼給人工智慧（AI）工具。

   ```text
   我用 node index.js 看到了 Hello from Node.js。
   請只讀這個資料夾的 package.json 和 index.js。
   幫我找出 npm start 會執行哪一行，預測會印出什麼。
   請說明我可以怎麼核對，不改檔、不執行指令也不上傳。
   ```

3. 在 `package.json` 找到 `scripts` 裡的 `"start": "node index.js"`。左邊是指令名稱，右邊是實際執行的內容。
4. 親手輸入 `npm start`。對照最後一行，應與第 1 步相同。這個範例沒有額外套件，可以直接執行。

**換你試試**　找出 `hello` 對應的指令，先猜結果，再執行 `npm run hello`。需要逐行說明時看[範例 1](範例1-認識Node與npm.md)。

## 動手做｜接手另一個專案

1. 把[練習專案](範例/練習專案/)整個複製到自己的工作區，用 VS Code 開啟副本。後面的安裝與修改都在副本進行。
2. 依[範例 2](範例2-認識package.json.md)查看 `package.json`，確認 `name` 是 `npm-lab`。開新終端機，執行 `npm run`，應列出 `start`、`dev`、`build`。
3. 將這段貼給 AI 工具。

   ```text
   我已換到 npm-lab，想自己安裝套件並啟動程式。
   只讀 package.json 和 index.js，說明 dev 和 build 各做什麼。
   請預測會不會有網址或打包檔，告訴我怎麼驗證。
   不改檔、不安裝、不執行指令也不上傳。
   ```

4. 執行 `npm install`，再執行 `npm run dev`。畫面應印出「npm-lab：請依範例 2～3 在此專案內操作」。這裡的 `dev` 只執行一次 `index.js`，印完就結束。
5. 執行 `npm run build`。你會看到「教學用：尚未設定真實建置流程」。這個指令只印出文字，等到 Vite 單元才會產生 `dist/`。
6. 接續[範例 3](範例3-常用npm指令與安裝套件.md)步驟 3～7，親手安裝 `axios` 和 `eslint`。對照下表確認變化。

| 到哪裡看 | 要找到什麼 |
| --- | --- |
| `package.json` | `dependencies` 中的 `axios` 和 `devDependencies` 中的 `eslint` |
| 鎖定檔（Lockfile）`package-lock.json` | 安裝時解析出的套件版本 |
| `node_modules/` | 實際下載的套件資料夾 |

如果看到 `Missing script: dev`，先執行 `npm run`。若列出 `hello`，表示你還在最小專案，請回到副本重新開啟終端機。

**換你試試**　關閉 VS Code，重新開啟副本。只看 `package.json` 找出啟動指令，執行後對照目前的 `index.js`。如果已改成查詢資料的版本，輸出也會跟著改變。

[回到第 1 階段](../../../01-網頁基礎/延伸實作/00-HTML-CSS-JavaScript/README.md) ｜ [課程首頁](../../../../README.md) ｜ [選讀：範例 4 認識 ESLint](範例4-認識ESLint.md) ｜ [第 3 階段：使用 Vite 與 React](../../../03-Vite與React/延伸實作/01-環境建置/主題.md)

[返回02-Node.js開發環境](../../README.md)
