# 發布到 GitHub Pages

運動會要用雙班計時器。程式已經在 GitHub，就讓 GitHub 直接提供網站，推送後自動更新。

**開始前要有**　GitHub 帳號，做過[Vercel 發布](../static-deploy-vercel/README.md)。專案必須是純前端，不能有後端。

**本章位置**　[雙班計時器](ai_studio_專案來源/dual-competition-timers)的副本 · [完成版](專案完成/dual-competition-timers完成)

## 你要懂的 20%

這裡有兩個新觀念。

**一、網站住在子資料夾。** 網址會多一層儲存庫名稱，`base` 要填相同的名稱，否則會找不到檔案，畫面一片空白。

![沒有設定 base 會找不到檔案](../../../共用資源/images/f-pages-base.svg)

**二、由 GitHub Actions 打包。** 它像一台借來的電腦，依照清單工作：下載程式 → 安裝 → 打包 → 發布。清單寫在 `.github/workflows/deploy.yml`。

**看懂這幾行**

```yaml
on:
  push:
    branches: [main]
permissions:
  pages: write
```

- `on` 說明何時執行：推送到 `main` 時。
- `permissions` 是給這份工作的權限，只給需要的。

## 動手準備

把計時器複製到課程資料夾外，改名為 `timer`，在副本執行：

```sh
git init -b main
npm install
npm run dev
```

確認兩個計時器都能使用，再提交「保留原始計時器」。這次提交要包含 `package-lock.json`，自動安裝時會用到。

## 交給 AI 的 80%

```text
這個 Vite 專案要發布到 GitHub Pages，儲存庫名稱是 timer：
1. 在 vite.config.ts 設定 base 為 '/timer/'，移除沒有使用的金鑰 define，
   保留其他設定。
2. 新增 .github/workflows/deploy.yml：推送到 main 或手動執行時，
   用 Node.js LTS 執行 npm ci 和 npm run build，
   再用 GitHub 官方的 actions 發布 dist 到 Pages。
   權限只給 contents: read、pages: write、id-token: write。
不要推送，也不要把 dist 加入 Git。
```

## 由你親手完成

1. 執行 `npm run build` 和 `npm run preview`，用終端機顯示的 `/timer/` 網址確認正常，再提交「加入自動發布」。
2. 在 GitHub 建立名為 `timer` 的公開儲存庫，不要加入任何檔案。
3. 到儲存庫的 `Settings` → `Pages`，`Source` 選擇 `GitHub Actions`。
4. 依 GitHub 顯示的指令連結遠端並推送。

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 查看儲存庫的 `Actions` 分頁 | 工作出現綠色勾號 |
| 開啟 `https://你的帳號.github.io/timer/` | 看到計時器 |
| 同時啟動兩個計時器，暫停其中一個 | 另一個繼續計時 |
| 修改標題並推送 | 自動重新發布，標題改變 |
| 查看 GitHub 上的檔案 | 沒有 `dist` 和 `node_modules` |

**不對時這樣說**　「網站是空白的，網路面板顯示 .js 檔案 404。請比對 vite.config.ts 的 base 和儲存庫名稱，前後都要有斜線。」

## 換你試試

如果要把 `product-react` 也放到 GitHub Pages，還有一個地方要改。請找出程式裡以 `/` 開頭的網址。

<details>
<summary>核對想法</summary>

`fetch('/products.json')` 會到網域最上層尋找。要改成 `fetch(import.meta.env.BASE_URL + 'products.json')`，才會加上子資料夾。

</details>

## 確認你懂了

為什麼不把打包好的 `dist` 直接提交到 GitHub？

<details>
<summary>看答案</summary>

容易忘記重新打包，網站就和程式不同步。讓自動化每次從原始程式打包，結果一定是最新的。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜.github/workflows/deploy.yml</summary>

```yaml
版本號碼會更新，建立時可以對照[Vite 的部署文件](https://vite.dev/guide/static-deploy)與 [GitHub 的說明](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。
```

</details>

[返回選修 F](../README.md)
