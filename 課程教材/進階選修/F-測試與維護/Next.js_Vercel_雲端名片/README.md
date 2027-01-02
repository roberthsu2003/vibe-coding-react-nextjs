# 整合挑戰｜雲端名片

替晨光小店做一張線上名片：有照片、瀏覽次數和留言板。這次把選修 A 學過的功能組合成一個完整作品。

**開始前要有**　完成選修 A 的[範例 1](../../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例1-RouteHandlers與Serverless.md)、[範例 2](../../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例2-ImageOptimization.md)、[範例 5](../../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例5-UpstashRedis計數與限流.md)，並有 Vercel 帳號。

**本章位置**　新資料夾 `shop/my-card`

## 你要懂的 20%

整合時最重要的是**先決定每項資料放哪裡**，以及什麼情況會失敗：

| 功能 | 做法 | 要防範的事 |
| --- | --- | --- |
| 大頭照 | `public` 的圖片加上 `<Image>` | 檔案太大 |
| 瀏覽次數 | Redis 的 `incr` | 無 |
| 留言 | 伺服器動作（Server Action）寫入 Redis 清單 | 空白、太長、連續灌水 |

![照片、計數與資料各自的位置](../../../共用資源/images/a-storage-choice.svg)

這張名片**不開放訪客上傳照片**。沒有登入檢查的上傳功能，很快就會被放進不該出現的內容。大頭照由你直接放進專案。

留言使用伺服器動作，不另外開 API，因為只有這個網頁會使用它。

## 由你親手完成

1. 建立專案並安裝套件：

   ```sh
   npx create-next-app@16 my-card --ts --app --src-dir --tailwind --use-npm --no-eslint --no-cache-components --yes
   cd my-card
   npm install @upstash/redis
   ```

2. 放一張正方形照片到 `public/avatar.jpg`。請使用自己有權使用的圖片。
3. 執行 `vercel link` 建立專案，在 `Storage` 連結 Upstash Redis，再執行 `vercel env pull .env.local`。
4. 執行 `git status`，確認沒有 `.env.local`。

## 交給 AI 的 80%

### 第一輪｜名片與瀏覽次數

```text
我已設定 Upstash Redis 的環境變數，請不要讀取 .env.local。
1. 新增 src/lib/redis.ts，用 Redis.fromEnv() 建立連線。
2. 改寫 src/app/page.tsx，這是 Server Component，每次開啟都重新執行：
   用 next/image 顯示 /avatar.jpg、店名「晨光小店」、一句介紹，
   並把 card:views 加一後顯示「已被瀏覽 N 次」。
手機和桌機都要容易閱讀，圖片要有替代文字。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 開啟首頁 | 照片、店名和瀏覽次數 |
| 重新整理兩次 | 次數增加 |
| 查看網路面板 | 照片由 `_next/image` 提供，檔案比原圖小 |

通過後提交「完成名片與計數」。

### 第二輪｜留言板

```text
加入留言功能：
1. src/app/actions.ts：Server Action addMessage，
   名字 1 到 20 字，留言 1 到 200 字，去除前後空白。
   依 IP 限制每分鐘最多 3 則，用 set 搭配 nx 和 ex: 60，再用 incr。
   用 lpush 存入 card:messages，用 ltrim 只保留最新 20 則。
2. src/app/message-form.tsx：用 useActionState 顯示錯誤和送出中狀態。
3. src/app/page.tsx 顯示留言，沒有留言時顯示「還沒有留言」。
留言以純文字顯示，不可以使用 dangerouslySetInnerHTML。
```

| 操作 | 應看到 |
| --- | --- |
| 空白送出 | 顯示欄位說明，沒有新增 |
| 送出三則留言 | 依新到舊排列 |
| 一分鐘內送出第四則 | 「留言太頻繁，請一分鐘後再試」 |
| 留言輸入 `<b>測試</b>` | 顯示原本的文字，沒有變成粗體 |
| 重新啟動開發伺服器 | 留言和次數都還在 |

通過後提交「加入留言板」。

## 發布與驗收

1. 執行 `npm run build`，確認成功。
2. 執行 `vercel` 取得預覽網址，重做驗收表。通過後執行 `vercel --prod`。
3. 用手機開啟正式網址，請一位朋友留言。

> 公開的留言板會收到不適當的內容。分享前先想好如何刪除留言，練習結束後移除專案和 Redis 資料庫。

**不對時這樣說**　「送出留言後要手動重新整理才看得到。請在 addMessage 成功後呼叫 revalidatePath('/')。」

## 換你試試

寫一段作品說明，包含：這個作品解決什麼問題、你做的一個取捨、還沒有完成的部分。請 AI 檢查是否清楚，但內容由你自己寫。

## 確認你懂了

瀏覽次數和留言都放在 Redis，商品與訂單也可以這樣放嗎？

<details>
<summary>看答案</summary>

不建議。商品與訂單需要查詢、關聯和權限，適合放在資料庫。Redis 適合計數、短期資料，或少量簡單的清單。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/app/page.tsx</summary>

```tsx
import Image from 'next/image'
import { redis } from '@/lib/redis'
import { MessageForm } from './message-form'

export const dynamic = 'force-dynamic'

type Message = { id: string; name: string; text: string }

export default async function CardPage() {
  const [views, messages] = await Promise.all([
    redis.incr('card:views'),
    redis.lrange<Message>('card:messages', 0, 19)
  ])
  return <main className="mx-auto max-w-md p-8">
    <Image src="/avatar.jpg" alt="大頭照" width={120} height={120}
      className="rounded-full" />
    <h1 className="text-2xl font-bold">晨光小店</h1>
    <p>每天七點開始供應早餐</p>
    <p>已被瀏覽 {views} 次</p>
    <h2 className="mt-8 text-xl font-bold">留言</h2>
    <MessageForm />
    {messages.length ? <ul>{messages.map(m =>
      <li key={m.id}><b>{m.name}</b>：{m.text}</li>)}</ul>
      : <p>還沒有留言</p>}
  </main>
}
```

</details>

<details>
<summary>參考程式｜src/app/actions.ts</summary>

```ts
'use server'

import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { redis } from '@/lib/redis'

export type Result = { error?: string }

export async function addMessage(_old: Result, form: FormData): Promise<Result> {
  const name = String(form.get('name') ?? '').trim()
  const text = String(form.get('text') ?? '').trim()
  if (!name || name.length > 20 || !text || text.length > 200) {
    return { error: '請填 20 字內的名字和 200 字內的留言' }
  }
  const list = await headers()
  const ip = list.get('x-forwarded-for')?.split(',')[0].trim() || 'local'
  const key = `limit:card:${ip}`
  await redis.set(key, 0, { ex: 60, nx: true })
  if (await redis.incr(key) > 3) return { error: '留言太頻繁，請一分鐘後再試' }

  await redis.lpush('card:messages', { id: crypto.randomUUID(), name, text })
  await redis.ltrim('card:messages', 0, 19)
  revalidatePath('/')
  return {}
}
```

</details>

<details>
<summary>參考程式｜src/app/message-form.tsx</summary>

```tsx
'use client'

import { useActionState } from 'react'
import { addMessage } from './actions'

export function MessageForm() {
  const [state, action, pending] = useActionState(addMessage, {})
  return <form action={action} className="my-4 space-y-2">
    <input name="name" aria-label="名字" placeholder="名字"
      maxLength={20} className="w-full border p-2" />
    <input name="text" aria-label="留言" placeholder="留言"
      maxLength={200} className="w-full border p-2" />
    <button disabled={pending} className="bg-blue-700 px-4 py-2 text-white">
      {pending ? '送出中' : '送出'}
    </button>
    <p role="alert" className="text-red-700">{state.error}</p>
  </form>
}
```

</details>

<details>
<summary>參考程式｜src/lib/redis.ts</summary>

```ts
import { Redis } from '@upstash/redis'

export const redis = Redis.fromEnv()
```

</details>

[返回選修 F](../README.md)
