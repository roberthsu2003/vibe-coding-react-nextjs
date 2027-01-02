# 發布靜態網站到 Vercel

倉管同事要用手機清點庫存，可是 `localhost` 只有你的電腦打得開。本章把作品放到網路上，拿到一個能分享的網址。

**開始前要有**　第 3 階段完成的 `product-react`，以及 GitHub、Vercel 帳號。推送的方法見 [2-10](../../../02-Node.js開發環境/2-10.md)。沒有自己的作品，可以用[雙班計時器](ai_studio_專案來源/dual-competition-timers)。

**本章位置**　作品資料夾與 Vercel 網站，不需要修改程式

## 你要懂的 20%

靜態網站就是一組做好的檔案，誰來拿都一樣，不需要伺服器計算。

你推送的是**原始程式**，Vercel 會在雲端重新打包一次，所以只要告訴它三件事：

| 設定 | 這份作品的值 | 意思 |
| --- | --- | --- |
| Root Directory | `./` | `package.json` 在哪一層 |
| Build Command | `npm run build` | 怎麼打包 |
| Output Directory | `dist` | 打包結果放在哪裡 |

Vite 專案通常會自動填好，你負責核對。連結 GitHub 之後，**每次推送都會自動重新發布**。

## 交給 AI 的 80%

### 發布前檢查

```text
我要把這個 Vite 專案發布到 Vercel，請檢查但不要改檔、不要部署：
1. package.json 在哪一層，打包指令和輸出資料夾是什麼。
2. .gitignore 有沒有排除 node_modules、dist、.env。
3. 程式裡有沒有 localhost、金鑰，或只存在我電腦上的路徑。
4. 有沒有必須由伺服器執行的功能。
列出問題和建議，不要讀取 .env。
```

## 由你親手完成

1. 執行 `npm run build` 和 `npm run preview`，操作一次主要功能。
2. 執行 `git status`，確認都已提交，再推送到 GitHub。
3. 在 Vercel 選 `Add New` → `Project`，匯入這個儲存庫。
4. 核對上面的三項設定，按 `Deploy`。**按下之後網站就會公開。**

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 用手機的行動網路開啟網址 | 看到完整作品 |
| 操作搜尋與數量 | 和本機相同 |
| 修改網頁標題，提交並推送 | Vercel 自動開始新的部署，完成後標題改變 |
| 在 Vercel 對照部署紀錄的提交名稱 | 和 GitHub 最新一筆相同 |

**不對時這樣說**　「本機正常，Vercel 卻說找不到檔案。請比對 import 路徑和實際檔名的大小寫，雲端的 Linux 會區分大小寫。」

## 有多個網址的單頁網站

如果作品使用 React Router，直接開啟 `/about` 可能出現 404，因為雲端沒有這個檔案。請 AI 在專案根目錄新增 `vercel.json`，把所有網址交給 `index.html`：

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

`product-react` 只有一個網址，不需要這個檔案。

## 換你試試

到 Vercel 的部署清單，找到前一版並查看它的網址。請 AI 說明如何回復到前一版，以及回復後 Git 的內容會不會跟著改變。

## 確認你懂了

作品沒有上傳 `dist`，Vercel 怎麼會有網頁檔案？

<details>
<summary>看答案</summary>

它下載你的原始程式，執行 `npm install` 和 `npm run build`，在雲端產生自己的 `dist`。所以打包指令正確，比上傳 `dist` 更重要。

</details>

## 對照作品

想比較清理前後的差異，可以看[計時器完成版](專案完成/dual-competition-timers完成)。AI Studio 匯出的專案常有用不到的套件和金鑰設定，發布前請 AI 先列出來，再決定是否移除。

[返回選修 F](../README.md)
