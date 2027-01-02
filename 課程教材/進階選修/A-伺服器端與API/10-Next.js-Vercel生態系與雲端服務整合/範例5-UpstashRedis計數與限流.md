# 範例 5｜用 Redis 計數與限流

店長想知道型錄被看了幾次，也擔心有人用程式一直重新整理。本章用同一個工具解決兩個需求。

**開始前要有**　完成範例 1，並已用 `vercel link` 連結測試專案，做法見範例 4。

**本章位置**　`src/lib/redis.ts` 與 `src/app/counter/page.tsx`

## 你要懂的 20%

Redis 像櫃台上的計數器，特別擅長兩件事：**加一**，以及**時間到自動清掉**。

- 瀏覽次數：每次開啟就加一，不設定期限。
- 限制次數（Rate Limiting）：替每位訪客準備一個 60 秒後消失的計數器，超過 10 次就請他稍候。

![一分鐘內最多放行 10 次](../../../共用資源/images/a-rate-limit.svg)

**看懂這幾行**

```ts
await redis.set(key, 0, { ex: 60, nx: true })
const count = await redis.incr(key)
```

- `ex: 60` 表示 60 秒後消失。
- `nx: true` 表示「不存在才建立」，所以不會每次都重新計時。
- `incr` 讓數字加一，並回傳加完的結果。兩個人同時開啟也不會算錯。

## 由你親手完成

1. 執行 `npm install @upstash/redis`。
2. 在 Vercel 專案的 `Storage` 選擇 Marketplace 裡的 Upstash Redis，建立後連結到測試專案。
3. 執行 `vercel env pull .env.local`。確認檔案裡有 `UPSTASH_REDIS_REST_URL` 和 `UPSTASH_REDIS_REST_TOKEN` 這兩個名稱。

> 舊教學的 `@vercel/kv` 已經停售，現在改用 Marketplace 的服務。

## 交給 AI 的 80%

```text
我已安裝 @upstash/redis 並設定環境變數，請不要讀取 .env.local。
1. 新增 src/lib/redis.ts，用 Redis.fromEnv() 建立連線。
2. 新增 src/app/counter/page.tsx，這是 Server Component，每次開啟都重新執行：
   依訪客 IP（x-forwarded-for 的第一個）建立限流計數。
   先用 set 搭配 ex: 60 和 nx: true，再用 incr 加一。
   超過 10 次只顯示「請稍候再試」，不增加瀏覽次數。
   沒有超過才把 views:counter 加一，顯示總瀏覽次數和這一分鐘的次數。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 開啟 `/counter` | 總瀏覽 1 次，這一分鐘第 1 次 |
| 快速重新整理到第 10 次 | 仍可看到總瀏覽次數 |
| 第 11 次 | 「請稍候再試」 |
| 等 60 秒再開啟 | 恢復正常，總瀏覽次數接著增加 |
| 重新啟動開發伺服器 | 總瀏覽次數沒有歸零 |

開發模式偶爾會多算一次，屬於正常情況。通過後提交「加入瀏覽計數與限流」。

**不對時這樣說**　「等了一分鐘還是顯示請稍候。請確認過期時間只在第一次建立時設定，不要每次請求都重新計時。」

## 換你試試

請 AI 把限制改成「每分鐘 3 次」，驗收後復原。再想想：同一家公司的員工共用一個 IP，會發生什麼事？

<details>
<summary>核對想法</summary>

他們會共用同一個額度，可能互相影響。有會員系統時，改用會員編號計數會更準確。

</details>

## 確認你懂了

為什麼不用程式變數計算瀏覽次數？

<details>
<summary>看答案</summary>

函式重新啟動時變數會歸零，同時執行多份時每份各算各的。Redis 是所有函式共用的同一個計數器。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/app/counter/page.tsx</summary>

```tsx
import { headers } from 'next/headers'
import { redis } from '@/lib/redis'

export const dynamic = 'force-dynamic'

export default async function CounterPage() {
  const list = await headers()
  const ip = list.get('x-forwarded-for')?.split(',')[0].trim() || 'local'
  const key = `limit:counter:${ip}`

  // 第一次建立時就設定 60 秒後消失，再把次數加一。
  await redis.set(key, 0, { ex: 60, nx: true })
  const count = await redis.incr(key)
  if (count > 10) {
    return <main className="p-8">
      <h1>請稍候再試</h1>
      <p>一分鐘內最多 10 次，目前第 {count} 次。</p>
    </main>
  }

  const views = await redis.incr('views:counter')
  return <main className="p-8">
    <h1>總瀏覽 {views} 次</h1>
    <p>這一分鐘第 {count} 次。</p>
  </main>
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

[上一篇｜範例 4](範例4-VercelBlob.md) · [返回單元](主題.md) · [下一篇｜範例 6](範例6-SupabaseDatabase.md)
