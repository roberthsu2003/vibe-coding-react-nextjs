# 範例 1｜用 Tailwind 做商品卡片

店長說：「卡片再寬鬆一點，手機要上下排。」看懂類別名稱，你就能準確告訴 AI 要改哪裡。

**開始前要有**　VS Code 與 Live Server。

**本章位置**　新資料夾 `shop/tailwind-card/index.html`

## 你要懂的 20%

一般 CSS 先取名字，再到另一個檔案寫樣式。Tailwind 把樣式做成很多小標籤，直接貼在元素上。

類別名稱可以拆開來讀：

| 類別 | 讀法 |
| --- | --- |
| `p-4` | 內距（padding）第 4 級，等於 16px |
| `mt-2` | 上方外距（margin-top）第 2 級，等於 8px |
| `text-xl` | 文字特大 |
| `bg-blue-700` | 藍色背景，數字越大越深 |
| `md:flex` | 螢幕寬度 768px **以上**才左右排列 |
| `hover:bg-blue-800` | 滑鼠移過去時變深 |

**沒有前綴的樣式先套用到手機**，再用 `md:` 補上大螢幕的樣子。

## 交給 AI 的 80%

```text
建立一個 index.html，用 Tailwind CSS 做一張早餐商品卡片：
在 head 載入 https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4
內容是紅茶、40 元、「冷泡茶葉」和「加入」按鈕，左側放一塊色塊代替照片。
手機上下排列，768px 以上左右排列。
按鈕要有滑鼠移過和鍵盤聚焦的樣式。只用 Tailwind 類別，不要另外寫 CSS。
完成後用表格解釋你用到的每一種類別。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 用 Live Server 開啟 | 卡片有圓角、陰影和間距 |
| 把視窗縮到手機寬度 | 色塊在上，文字在下 |
| 把視窗拉寬 | 左右排列 |
| 按 `Tab` 移到按鈕 | 看得到聚焦的外框 |
| 親手把 `p-6` 改成 `p-10` | 內部變寬鬆，其他不變 |

通過後保留這個檔案。

**不對時這樣說**　「手機也變成左右排列。請讓沒有前綴的類別負責手機版，只用 md: 設定大螢幕。」

## 換你試試

不看答案，先寫出你要的類別，再請 AI 檢查：「文字置中、上方外距 24px、大螢幕才顯示。」

<details>
<summary>核對想法</summary>

`text-center mt-6 hidden md:block`。一級是 4px，所以 24px 是第 6 級。

</details>

## 確認你懂了

這個網頁可以直接用 CDN 版本正式上線嗎？

<details>
<summary>看答案</summary>

不建議。CDN 版本會在瀏覽器即時產生樣式，官方只提供開發使用。正式專案要安裝 Tailwind，打包時只留下用到的樣式。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜index.html</summary>

```
<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>商品卡片</title>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
</head>
<body class="bg-slate-100 p-4">
  <article class="mx-auto max-w-2xl overflow-hidden rounded-xl bg-white shadow md:flex">
    <div class="h-40 bg-amber-700 md:h-auto md:w-48"></div>
    <div class="p-6">
      <h1 class="text-xl font-bold">紅茶</h1>
      <p class="mt-2 text-slate-700">冷泡茶葉</p>
      <p class="mt-4 text-lg">40 元</p>
      <button class="mt-4 rounded bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">加入</button>
    </div>
  </article>
</body>
</html>
```

</details>

[返回單元](README.md) · [返回選修 E](../README.md)
