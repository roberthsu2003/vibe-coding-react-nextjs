# 選修 E｜保留商品搜尋條件

[選修總覽](../README.md) · [動手做](#動手做讓關鍵字跟著網址走) · [延伸講義](#延伸講義) · [課堂練習](#課堂練習三選一)

店員查到紅茶後重新整理，輸入欄卻變空。你要讓同事打開分享網址時看到相同的搜尋結果。

**開始前要有**　第 3 階段 product-react 的練習副本。執行 `npm install` 和 `npm run dev`，先保留四筆商品。

## 你要理解的 20%

狀態（State）負責當前輸入，網址查詢參數（Query Parameter）讓重新整理後能還原。只有公開搜尋字詞適合放在網址，庫存筆記和會員資料都不要放進去。

## 動手做｜讓關鍵字跟著網址走

1. 在 `src/App.tsx` 找到 `query` 的宣告和搜尋輸入欄。搜尋紅茶並重新整理，觀察原本會還原四張卡片。
2. 將下列提示詞交給人工智慧（AI）工具。請先讀懂計畫，操作只限練習副本。

```text
我正在做商品管理系統的練習副本。
只修改 src/App.tsx，讓搜尋欄從網址 q 取得初值。
輸入時同步網址，不要清掉其他參數或新增瀏覽紀錄。
保留分類、件數與合計邏輯。
請先說明修改位置和測試步驟，不改檔也不上傳。
```

3. 以以下局部程式取代 `query` 宣告，放在元件（Component）的頂層。

```tsx
const [query, setQuery] = useState(() =>
  new URL(window.location.href).searchParams.get('q') ?? ''
)

function search(value: string) {
  setQuery(value)
  const url = new URL(window.location.href)
  if (value) url.searchParams.set('q', value)
  else url.searchParams.delete('q')
  window.history.replaceState(window.history.state, '', url)
}
```

4. 用下方片段取代原本有 `aria-label="搜尋"` 的輸入欄。這是受控元件（Controlled Component），顯示值來自狀態。

```tsx
<input aria-label="搜尋" placeholder="搜尋" value={query}
  onChange={e => search(e.target.value)}/>
```

5. 先開 `/?from=menu`，輸入紅茶，複製網址到新分頁。確認輸入欄保留紅茶，只剩售價 40 的卡片。清空後應保留 `from=menu`。再執行 `npm run build`。
6. 如要把這段邏輯搬到共用介面，先閱讀下方自訂掛鉤（Hook）與共用狀態範例。若改用 React Router，請用框架的 `useSearchParams` 管理網址，以免兩套程式同時更新。

> **常見問題**　這段程式只適用瀏覽器中的 Vite 範例。若在 Next.js 伺服器端讀取 window，請改由頁面參數取得初值。

**換你試試**　把分類也存入 category，搜尋紅茶再選輕食，新分頁仍應顯示找不到商品。

## 延伸講義

以下講義可獨立操作。先看各自的起始檔和套件設定。凡是以 `cd 課程教材/` 開頭的指令，都從儲存庫根目錄執行。

### [00 - HTML + Tailwind CSS 入門](00-HTML-TailwindCSS/README.md)

- [範例1-Tailwind-CDN入門](00-HTML-TailwindCSS/範例1-Tailwind-CDN入門.md)

### [00 - HTML + CSS + Node.js + TypeScript](00-HTML-CSS-Node-TypeScript/README.md)

- [範例1-tsc編譯與瀏覽器](00-HTML-CSS-Node-TypeScript/範例1-tsc編譯與瀏覽器.md)
- [專案目錄｜範例/tsc-專案](00-HTML-CSS-Node-TypeScript/範例/tsc-專案)

### [03 - TypeScript 環境配置](03-TypeScript配置/主題.md)

- [範例1-認識tsconfig](03-TypeScript配置/範例1-認識tsconfig.md)
- [範例2-ts與tsx的差異](03-TypeScript配置/範例2-ts與tsx的差異.md)
- [範例3-基本型別](03-TypeScript配置/範例3-基本型別.md)

### [08 - TypeScript 語法](08-TypeScript語法/主題.md)

- [範例0-建立練習專案](08-TypeScript語法/範例0-建立練習專案.md)
- [範例1-變數與基本型別](08-TypeScript語法/範例1-變數與基本型別.md)
- [範例2-函式與型別](08-TypeScript語法/範例2-函式與型別.md)
- [範例3-interface與type](08-TypeScript語法/範例3-interface與type.md)
- [範例4-陣列與泛型入門](08-TypeScript語法/範例4-陣列與泛型入門.md)
- [範例5-聯合型別與型別窄化](08-TypeScript語法/範例5-聯合型別與型別窄化.md)
- [範例6-工具型別與型別斷言](08-TypeScript語法/範例6-工具型別與型別斷言.md)
- [專案目錄｜examples/01-basics](08-TypeScript語法/examples/01-basics)
- [專案目錄｜examples/02-functions](08-TypeScript語法/examples/02-functions)
- [專案目錄｜examples/03-interfaces](08-TypeScript語法/examples/03-interfaces)
- [專案目錄｜examples/04-arrays-generics](08-TypeScript語法/examples/04-arrays-generics)
- [專案目錄｜examples/05-unions](08-TypeScript語法/examples/05-unions)
- [專案目錄｜tsx-cli](08-TypeScript語法/tsx-cli)

### [09 - React 單元（進階）](09-React/主題.md)

- [範例0-建立進階練習專案](09-React/範例0-建立進階練習專案.md)
- [範例1-useRef與DOM](09-React/範例1-useRef與DOM.md)
- [範例2-useMemo與useCallback](09-React/範例2-useMemo與useCallback.md)
- [範例3-Context與狀態共享](09-React/範例3-Context與狀態共享.md)
- [範例4-自訂Hooks](09-React/範例4-自訂Hooks.md)
- [範例5-表單與受控元件進階](09-React/範例5-表單與受控元件進階.md)
- [範例6-children與組合模式](09-React/範例6-children與組合模式.md)
- [範例7-memo與列表效能](09-React/範例7-memo與列表效能.md)

### [Vite 進階配置與優化](Vite進階與優化/主題.md)

- [範例1-環境變數管理](Vite進階與優化/範例1-環境變數管理.md)
- [範例2-路徑別名](Vite進階與優化/範例2-路徑別名.md)
- [範例3-跨域代理](Vite進階與優化/範例3-跨域代理.md)
- [範例4-建置優化與Chunk分割](Vite進階與優化/範例4-建置優化與Chunk分割.md)
- [專案目錄｜vite-advanced-demo](Vite進階與優化/vite-advanced-demo)

### [06 - Remix 與 React Router v7](06-remix/主題.md)

- [範例0-建立專案](06-remix/範例0-建立專案.md)
- [範例1-React與Remix的關係](06-remix/範例1-React與Remix的關係.md)
- [範例2-認識專案結構](06-remix/範例2-認識專案結構.md)
- [範例3-路由與頁面](06-remix/範例3-路由與頁面.md)
- [範例4-Loader資料載入](06-remix/範例4-Loader資料載入.md)
- [範例5-Action表單處理](06-remix/範例5-Action表單處理.md)
- [專案目錄｜examples](06-remix/examples)

## 課堂練習（三選一）

提示詞請連同本章情境傳給工具，只在副本練習，保留已通過的功能。

| 情境 | 功能與提示詞 | 完成標準 |
| --- | --- | --- |
| 店員要一鍵清除 | 請加按鈕同時清空搜尋欄與 q。 | 四張卡片回來，from 仍在。 |
| 同事常輸入空白 | 請讓只有空白的搜尋不寫入網址。 | 網址沒有 q，商品仍有四筆。 |
| 兩頁要共享條件 | 請將搜尋邏輯抽成自訂掛鉤，不改編輯表單。 | 新分頁和原頁的搜尋結果一致。 |

## 自我檢核

- [ ] 我能說明「讓關鍵字跟著網址走」的資料從哪裡來，結果要到哪裡看。
- [ ] 我已測過正常與失敗情境，能說明如何復原練習副本。

[上一條｜管理商品圖片與即時更新](../D-Supabase進階/README.md) · [下一條｜用測試守住補貨規則](../F-測試與維護/README.md)
