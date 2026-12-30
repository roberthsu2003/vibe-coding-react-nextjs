# 範例 4：建置優化與 Chunk 分割

## 目標

了解如何分割打包檔案，避免單一檔案過大，提升網頁首次載入速度。

---

## 步驟 1：為什麼要分割 Chunk？

這份練習使用 Vite 8 和 Rolldown。把變動較少的套件拆成獨立區塊（Chunk），當你只修改商品名稱時，瀏覽器有機會重用先前下載的套件。請比較建置結果，確認拆分是否符合需求。

## 動手做｜核對程式碼分割

1. 在 `vite-advanced-demo` 執行 `npm install`，再開啟 `vite.config.ts`。
2. 找到 `visualizer({ open: false, filename: 'stats.html' })`。建置後會產生分析報告，請手動打開。
3. 對照 `build.rolldownOptions.output` 中的局部片段。

```ts
manualChunks(id) {
  if (id.includes('/node_modules/lucide-react/')) return 'lucide'
  if (/node_modules\/(react|react-dom)\//.test(id)) return 'vendor'
},
```

函式讀取每一個模組的路徑，把圖示套件和 React 分別分到兩個檔案，其他模組交由工具決定。

4. 執行 `npm run lint` 和 `npm run build`。在 `dist/assets` 找到以 `vendor-`、`lucide-` 開頭的檔名。尾端字串會隨內容變化。
5. 開啟專案根目錄的 `stats.html`，比對哪一組佔用較多空間。

> **💡 如何看懂這個圖表（視覺化分析圖）？**
>
> 雖然有時這被俗稱為雷達圖，但它通常呈現為**彩色方塊圖（Treemap）**或**同心圓（Sunburst）**。你只需要掌握一個核心觀念：**「區塊的面積越大，代表這個套件佔用的檔案容量越大」**。
> - **揪出肥大套件**：如果某個套件佔據了一半以上的圖表，這就代表它太過肥大，可能會導致網頁載入緩慢。
> - **優化依據**：藉由觀察這張圖表，我們可以找出佔用空間最多的程式碼，進而決定是否要替換更輕量的套件或是使用「延遲載入（Lazy Loading）」進行優化。

---

## 完成

只改畫面上的一段文字後再建置，比對 vendor 和 lucide 的檔名。若檔名沒變，代表這次調整沒有改到那兩份套件內容。

[上一範例：範例 3 - 跨域代理](範例3-跨域代理.md) | [回到主題](主題.md)

[返回E-前端進階](../README.md)
