# 範例 2｜讓商品照片變輕

手機拍的早餐照片有好幾 MB，顧客用行動網路要等很久。本章讓每種螢幕只下載適合的大小。

**開始前要有**　完成範例 1，並準備一張自己拍的大照片。

**本章位置**　`public/photo.jpg` 與 `src/app/image-demo/page.tsx`

## 你要懂的 20%

![原始照片經過最佳化後送往手機與桌機](../../../共用資源/images/a-image.svg)

`<Image>` 元件會替你做三件事：縮小尺寸、轉成較小的格式、先留好位置。你要告訴它的只有兩件：

- **圖片的形狀**：給寬和高，或用 `fill` 填滿外框。
- **圖片在畫面上多寬**：`sizes` 說明各種螢幕下的寬度，它才能挑對大小。

**看懂這幾行**

```tsx
<div className="relative aspect-video">
  <Image src="/photo.jpg" alt="早餐照片" fill
    sizes="(max-width: 768px) 100vw, 50vw" />
</div>
```

- `fill` 填滿最近的定位外框，所以外層要有 `relative` 和固定比例。
- `sizes` 讀作：「螢幕小於 768 像素時占滿寬度，其他情況占一半。」

## 交給 AI 的 80%

```text
我已放好 public/photo.jpg。請新增 src/app/image-demo/page.tsx 做比較頁：
左邊用原生 <img>，右邊用 next/image 的 <Image> 搭配 fill。
兩張都顯示同一張照片，手機上下排列，桌機左右排列。
<Image> 外框固定 16:9，並依版面寫正確的 sizes。
兩張圖都要有替代文字。不要更改 next.config.ts。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 開啟 `/image-demo`，在網路面板篩選「圖片」 | 有兩個請求，`_next/image` 的檔案小很多 |
| 點選 `_next/image` 那一筆看類型 | 通常是 `image/webp` 或 `image/avif` |
| 用手機尺寸開新的無痕視窗 | 下載的寬度比桌機小 |
| 重新整理並觀察文字 | 照片載入時，文字不會突然往下跳 |

把兩個檔案的大小記下來。通過後提交「加入圖片最佳化比較頁」。

**不對時這樣說**　「Image 的照片沒有顯示。請檢查外層是否有 relative 定位和高度，並確認檔案在 public 資料夾、路徑以 / 開頭。」

## 換你試試

請 AI 把 `sizes` 整行拿掉，用手機尺寸再量一次檔案大小，然後復原。少了 `sizes`，瀏覽器會假設圖片占滿整個螢幕，桌機可能因此下載過大的版本。

> 網路文章常見的 `priority` 屬性，在 Next.js 16 已改名為 `preload`。只有一打開就看得到的主要照片才需要它。

## 確認你懂了

把圖片的 CSS 寬度設成 200px，下載量就會變小嗎？

<details>
<summary>看答案</summary>

不會。CSS 只改變顯示大小，瀏覽器仍然下載原始檔。要讓伺服器送出較小的檔案，才會真的減少下載量。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/app/image-demo/page.tsx</summary>

```tsx
import Image from 'next/image'

export default function ImageDemo() {
  return <main className="grid gap-8 p-8 md:grid-cols-2">
    <section>
      <h2>一般 img</h2>
      {/* 保留原生標籤，用來比較下載大小。 */}
      <img src="/photo.jpg" alt="早餐照片（原圖）" className="w-full" />
    </section>
    <section>
      <h2>Next.js Image</h2>
      <div className="relative aspect-video">
        <Image src="/photo.jpg" alt="早餐照片（最佳化）" fill
          sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
    </section>
  </main>
}
```

</details>

[上一篇｜範例 1](範例1-RouteHandlers與Serverless.md) · [返回單元](主題.md) · [下一篇｜範例 3](範例3-EdgeRuntime.md)
