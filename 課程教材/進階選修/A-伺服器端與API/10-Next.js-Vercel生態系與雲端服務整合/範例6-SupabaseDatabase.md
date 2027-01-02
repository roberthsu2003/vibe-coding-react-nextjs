# 範例 6｜從 Supabase 讀取店內公告

店長每天要更新公告，不可能每次都請人改程式。本章把公告放進資料庫，網站每次開啟都讀最新內容。

**開始前要有**　完成範例 1，並讀過[資料表與權限](../../../05-Supabase與會員系統/README.md)。

**本章位置**　`src/lib/supabase.ts` 與 `src/app/notes/page.tsx`

## 你要懂的 20%

這個練習只有一張表、一條規則：**所有人可以讀，沒有人可以從網站寫入**。

資料列層級安全性（Row Level Security，RLS）像門禁。開啟之後，沒有寫規則的動作一律禁止。所以只要寫「可以讀」，新增、修改、刪除就自動關閉。

| 環境變數 | 可以出現在瀏覽器嗎 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | 可以，這是專案網址 |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | 可以，它受到 RLS 限制 |
| `service_role` 或 `sb_secret_` 開頭的金鑰 | **絕對不行**，它會跳過所有規則 |

## 由你親手完成

1. 在 Supabase 建立**獨立的測試專案**，不要使用第 5 階段的商品專案。
2. 先讀過下面的 SQL，確認看得懂，再到 `SQL Editor` 按 `Run`。

```sql
create table public.notes (
  id bigint generated always as identity primary key,
  content text not null check (char_length(content) between 1 and 200)
);

alter table public.notes enable row level security;
grant select on public.notes to anon, authenticated;

create policy notes_read on public.notes
  for select to anon, authenticated using (true);

insert into public.notes (content) values ('新品上市'), ('明天公休');
```

3. 執行 `npm install @supabase/supabase-js`。
4. 從專案的 `Connect` 複製網址和可公開金鑰，填入 `.env.local`：

```dotenv
NEXT_PUBLIC_SUPABASE_URL=你的專案網址
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=你的可公開金鑰
```

5. 重新啟動 `npm run dev`。

## 交給 AI 的 80%

```text
Supabase 有一張 notes 表，欄位是 id 和 content，只開放讀取。
我已安裝 @supabase/supabase-js 並設定環境變數，請不要讀取 .env.local。
1. 新增 src/lib/supabase.ts，匯出 createDb()，
   使用 NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY。
2. 新增 src/app/notes/page.tsx，這是 Server Component，每次開啟都重新讀取。
   依 id 由新到舊顯示。讀取失敗和沒有公告要顯示不同文字。
不要加入新增或刪除功能。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 開啟 `/notes` | 「明天公休」在「新品上市」上面 |
| 在 Supabase 的 Table Editor 新增「咖啡第二杯半價」，重新整理 | 新公告出現在最上面 |
| 在 Table Editor 刪除全部公告 | 「目前沒有公告」 |
| 暫時把網址改錯並重新啟動 | 「公告暫時無法讀取」，改回後恢復 |

通過後提交「從資料庫讀取公告」。

**不對時這樣說**　「頁面顯示目前沒有公告，但 Table Editor 看得到資料。請說明如何檢查 RLS 的讀取政策，只給我查詢用的 SQL，不要關閉 RLS。」

## 換你試試

請 AI 在頁面暫時加一段新增公告的程式，按下後觀察錯誤，再復原。應該看到權限不足的錯誤，資料表沒有增加。

## 確認你懂了

可公開金鑰會出現在瀏覽器，為什麼仍然安全？

<details>
<summary>看答案</summary>

它只代表「一般訪客」，能做什麼由 RLS 決定。這張表只開放讀取，所以拿到金鑰也不能寫入。如果沒有開啟 RLS，它就不安全了。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/lib/supabase.ts</summary>

```ts
import { createClient } from '@supabase/supabase-js'

export function createDb() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!)
}
```

</details>

<details>
<summary>參考程式｜src/app/notes/page.tsx</summary>

```tsx
import { createDb } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export default async function NotesPage() {
  const { data, error } = await createDb().from('notes')
    .select('id, content').order('id', { ascending: false })
  if (error) return <main className="p-8">公告暫時無法讀取</main>
  return <main className="p-8">
    <h1 className="text-2xl font-bold">店內公告</h1>
    {data.length ? <ul>{data.map(n => <li key={n.id}>{n.content}</li>)}</ul>
      : <p>目前沒有公告</p>}
  </main>
}
```

</details>

[上一篇｜範例 5](範例5-UpstashRedis計數與限流.md) · [返回單元](主題.md) · [下一篇｜範例 7](範例7-SupabaseStorage.md)
