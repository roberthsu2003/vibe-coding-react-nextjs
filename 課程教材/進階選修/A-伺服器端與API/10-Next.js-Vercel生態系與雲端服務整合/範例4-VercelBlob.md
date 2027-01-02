# 範例 4｜把照片存進 Vercel Blob

店員想從網頁上傳商品照片。檔案不適合放進程式碼或資料表，本章把它存進檔案儲存服務。

**開始前要有**　完成範例 2，並有 Vercel 帳號。[第 4 階段的部署](../../../04-Next.js與Vercel/README.md)已做過更好。

**本章位置**　`src/app/api/upload/route.ts` 與 `src/app/upload/page.tsx`

## 你要懂的 20%

Vercel Blob 像雲端倉庫：交出檔案，拿回一個網址。之後資料表只要記住這個網址。

上傳前伺服器一定要檢查三件事，因為瀏覽器端的限制很容易繞過：

| 檢查 | 為什麼 |
| --- | --- |
| 檔案類型 | 避免把網頁或程式當成照片放上來 |
| 檔案大小 | 透過函式上傳有 4.5 MB 的上限，本章限制 4 MB |
| 檔名由伺服器決定 | 避免覆蓋別人的檔案 |

選擇 `public` 時，**任何拿到網址的人都能開啟**，適合商品照片，不適合證件或草稿。

**看懂這幾行**

```ts
const blob = await put('photos/photo.jpg', file, {
  access: 'public', addRandomSuffix: true
})
return Response.json({ url: blob.url }, { status: 201 })
```

- `put` 就是「放進倉庫」，放好後由 `blob.url` 取得網址。
- `addRandomSuffix` 在檔名後加亂碼，同名檔案才不會衝突。

## 由你親手完成

1. 安裝工具並登入：

   ```sh
   npm install @vercel/blob
   npm install -g vercel@latest
   vercel login
   vercel link
   ```

   `vercel link` 會詢問要連結的專案，選擇建立新的測試專案。
2. 在 Vercel 網站開啟這個專案，進入 `Storage`，建立公開（Public）的 Blob 儲存空間並連結到專案。
3. 回到終端機執行 `vercel env pull .env.local`，把憑證抓到自己的電腦。
4. 執行 `git status`，**確認清單裡沒有 `.env.local`**。

不要把 `.env.local` 的內容貼給 AI。

## 交給 AI 的 80%

```text
我已安裝 @vercel/blob 並準備好環境變數，請不要讀取 .env.local。
1. 新增 src/app/api/upload/route.ts：POST 接收表單欄位 photo。
   只接受 1 位元組到 4 MB 的 PNG、JPEG、WebP，不符合回傳 400。
   檔名由伺服器決定，使用 access: 'public' 和 addRandomSuffix: true。
   服務失敗回傳 500 和固定的中文訊息。
2. 新增 src/app/upload/page.tsx：選擇檔案、上傳中停用按鈕、
   顯示錯誤，成功後用 next/image 顯示照片。
3. 在 next.config.ts 的 images.remotePatterns 加入
   *.public.blob.vercel-storage.com，保留檔案中其他設定。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 上傳一張小照片 | 顯示剛上傳的照片 |
| 再上傳同一張 | 成功，網址和第一次不同 |
| 用 Postman 上傳一個文字檔 | 400 |
| 上傳超過 4 MB 的照片 | 顯示大小限制，照片沒有上傳 |
| 在 Vercel 的 Blob 頁面查看 | 只有成功的那兩張 |

通過後提交「加入照片上傳」，並在 Blob 頁面刪除測試照片。

> 這個頁面沒有登入檢查，**只在自己的電腦練習，不要公開部署**。正式使用前要先加入第 5 階段的會員驗證。

**不對時這樣說**　「照片上傳成功，但畫面出現 hostname is not configured。請檢查 next.config.ts 的 remotePatterns，並提醒我重新啟動開發伺服器。」

## 換你試試

請 AI 說明：如果上傳的是「尚未公開的新品照片」，`access` 應該選什麼？頁面還能直接用網址顯示嗎？先讓它說明，不改檔。

## 確認你懂了

輸入欄已經寫了 `accept="image/png"`，為什麼伺服器還要再檢查一次？

<details>
<summary>看答案</summary>

`accept` 只影響選檔視窗。任何人都能用 Postman 直接呼叫 API，完全不經過你的網頁。

</details>

## 參考資料

- [Vercel Blob 伺服器端上傳](https://vercel.com/docs/vercel-blob/server-upload)

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/app/api/upload/route.ts</summary>

```ts
import { put } from '@vercel/blob'

const types: Record<string, string> = {
  'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp'
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null)
  const file = form?.get('photo')
  if (!(file instanceof File) || !types[file.type]
    || file.size < 1 || file.size > 4_000_000) {
    return Response.json({ error: '請選 4 MB 以內的 PNG、JPEG 或 WebP' },
      { status: 400 })
  }
  try {
    // 檔名由伺服器決定，隨機字尾避免覆蓋舊圖。
    const blob = await put(`photos/photo.${types[file.type]}`, file, {
      access: 'public', addRandomSuffix: true
    })
    return Response.json({ url: blob.url }, { status: 201 })
  } catch {
    return Response.json({ error: '暫時無法上傳' }, { status: 500 })
  }
}
```

</details>

<details>
<summary>參考程式｜src/app/upload/page.tsx</summary>

```tsx
'use client'

import Image from 'next/image'
import { useState, type FormEvent } from 'react'

export default function UploadPage() {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/upload', { method: 'POST', body })
      const data = await response.json()
      if (response.ok) setUrl(data.url)
      else setError(data.error)
    } catch {
      setError('上傳失敗，請檢查網路')
    } finally {
      setBusy(false)
    }
  }

  return <main className="mx-auto max-w-md space-y-4 p-8">
    <h1 className="text-2xl font-bold">上傳商品照片</h1>
    <form onSubmit={send} className="space-y-4">
      <input type="file" name="photo" aria-label="照片" required
        accept="image/png,image/jpeg,image/webp" />
      <button disabled={busy} className="bg-blue-700 px-4 py-2 text-white">
        {busy ? '上傳中' : '上傳'}
      </button>
    </form>
    <p role="alert" className="text-red-700">{error}</p>
    {url && <div className="relative aspect-video">
      <Image src={url} alt="剛上傳的照片" fill className="object-contain"
        sizes="(max-width: 768px) 100vw, 448px" />
    </div>}
  </main>
}
```

</details>

[上一篇｜範例 3](範例3-EdgeRuntime.md) · [返回單元](主題.md) · [下一篇｜範例 5](範例5-UpstashRedis計數與限流.md)
