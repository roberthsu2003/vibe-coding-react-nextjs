# 選修 D｜管理商品圖片與即時更新

甲替還沒上架的新品上傳照片。乙就算猜到檔名，也不可以下載或覆蓋。甲同時開著兩個視窗時，改價後另一個視窗也要自動更新。

**開始前要有**　第 5 階段 `product-next` 的練習副本、**獨立的 Supabase 測試專案**、甲和乙兩個測試帳號。請先在測試專案依序執行第 5 階段的 SQL，並通過權限測試。

**本章位置**　`app/admin/photo.ts`、`app/admin/page.tsx`、`app/admin/live.tsx`

## 你要懂的 20%

商品資料表的權限**管不到圖片**。檔案儲存（Storage）要另外寫政策（Policy），判斷的依據就是檔案路徑。

![用路徑的每一段判斷誰能存取](../../共用資源/images/d-photo-policy.svg)

把會員編號放在第一段，資料庫就能比對「登入的人」和「路徑的主人」是不是同一個。

即時更新（Realtime）只負責**通知「有東西變了」**。收到通知後，網頁重新向伺服器要資料，權限照樣檢查一次。

**看懂這幾行**

```sql
bucket_id = 'product-drafts'
and (storage.foldername(name))[1] = auth.uid()::text
```

- 第一行：只管這個儲存桶。
- 第二行：路徑的第一段，必須是目前登入者的編號。
- 兩個條件都成立才放行，其他人一律拒絕。

## 由你親手完成

1. 在 Supabase 的 `Storage` 建立儲存桶（Bucket）`product-drafts`，**Public 保持關閉**，檔案上限 1 MB，允許類型 `image/png`。
2. 查看 `storage.objects` 的政策。如果有「允許所有人」的舊政策，先確認用途再處理。
3. 請 AI 逐行解釋下面的 SQL，看懂後貼到 `SQL Editor` 按 `Run`，只執行一次。

```sql
begin;
create policy draft_photo_read on storage.objects
for select to authenticated using (
  bucket_id = 'product-drafts'
  and (storage.foldername(name))[1] = auth.uid()::text
);
create policy draft_photo_add on storage.objects
for insert to authenticated with check (
  bucket_id = 'product-drafts'
  and (storage.foldername(name))[1] = auth.uid()::text
  and exists (
    select 1 from public.products p
    where p.owner_id = auth.uid()
      and p.id::text = (storage.foldername(storage.objects.name))[2]
  )
);
commit;
```

第二條多檢查一件事：路徑第二段的商品，必須是本人的商品。這裡沒有寫更新與刪除，所以兩者都會被拒絕。

## 交給 AI 的 80%

### 第一輪｜上傳草稿圖片

```text
這是 Next.js + Supabase 商品後台，已有 requireUser(true) 可取得登入者和連線。
Storage 有私人儲存桶 product-drafts，政策已設定好。
1. 新增 app/admin/photo.ts，Server Action upload 接收 id 和 photo。
   只接受 1 MB 內的 PNG，先查詢商品確實屬於登入者。
   存到「會員編號/商品編號/cover.png」，不可覆寫舊圖。
   成功導向 /admin?status=ok，失敗導向 /admin?status=error。
2. 在 app/admin/page.tsx 每件商品的編輯區後面加入上傳表單，
   不可以放進另一個 form 裡面。
使用登入者自己的連線，不要使用 service_role，也不要修改 SQL。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 用甲登入，替自己的商品上傳小張 PNG | 顯示成功，Storage 出現 `甲的編號/商品編號/cover.png` |
| 再上傳一次 | 失敗，舊圖沒有被覆蓋 |
| 上傳 JPEG 或超過 1 MB 的檔案 | 失敗，沒有新檔案 |
| 用乙登入，竄改表單的商品編號為甲的商品 | 失敗 |
| 不登入，直接開啟圖片的公開網址 | 無法讀取 |

在控制台看得到檔案，是因為你是管理者，**不能當作會員測試的結果**。通過後提交「加入草稿圖片上傳」。

### 第二輪｜兩個視窗同步

```text
新增 app/admin/live.tsx，這是 Client Component，接收 userId：
用 @supabase/ssr 的 createBrowserClient 和公開金鑰建立連線。
訂閱 public.products 的 UPDATE 事件，只限 owner_id 等於 userId。
收到通知時呼叫 router.refresh()，不要直接使用通知裡的資料。
離開頁面時用 removeChannel 清除訂閱。
在 app/admin/page.tsx 放入這個元件，傳入目前登入者的編號。
```

第二輪驗收前，先讀過並執行這一行，讓商品表會發出變更通知：

```sql
alter publication supabase_realtime add table public.products;
```

如果顯示資料表已經加入，代表先前設定過，可以繼續。

| 操作 | 應看到 |
| --- | --- |
| 甲開兩個視窗，在第一個改價 | 第二個視窗自動顯示新價格 |
| 乙同時停在自己的後台 | 看不到甲的商品 |
| 離開後台再回來，改價一次 | 只重新整理一次 |

通過後提交「加入即時更新」。

**不對時這樣說**　「甲第一次上傳就失敗。請依序檢查儲存桶名稱、路徑第一段的會員編號、第二段的商品編號，以及檔案類型。不要用公開儲存桶或 service_role 避開問題。」

## 換你試試

請 AI 用 `createSignedUrl` 替甲顯示草稿圖片，網址 60 秒後失效。用甲登入看得到，60 秒後再開同一個網址就失效。

## 確認你懂了

商品上架後，這張草稿圖片會自動公開嗎？

<details>
<summary>看答案</summary>

不會。商品是否上架記錄在資料表，圖片由儲存桶和政策控制，兩者各自獨立。要公開圖片，必須另外複製到公開儲存桶，或產生有期限的網址。

</details>

## 延伸講義

商品實作有困難時，先用獨立的待辦專案練習單一功能，再回來整合。

| 順序 | 講義 | 先學會什麼 |
| --- | --- | --- |
| 1 | [用 Supabase 管理待辦事項](../../05-Supabase與會員系統/延伸實作/11-Supabase生態系與應用/主題.md) | 專案與登入 |
| 2 | [Storage 檔案儲存](../../05-Supabase與會員系統/延伸實作/11-Supabase生態系與應用/範例4-Storage.md) | 上傳與讀取檔案 |
| 3 | [Realtime 即時同步](../../05-Supabase與會員系統/延伸實作/11-Supabase生態系與應用/範例5-Realtime.md) | 訂閱與清除 |
| 4 | [Supabase 全端專案整合](../../05-Supabase與會員系統/延伸實作/11-Supabase生態系與應用/README.md) | 合併成一個作品 |

想先練習簡單的公開圖片，可以做選修 A 的[範例 6](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例6-SupabaseDatabase.md)和[範例 7](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例7-SupabaseStorage.md)。**公開圖片的設定不可以沿用到草稿。**

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜app/admin/photo.ts</summary>

```ts
'use server'

import { requireUser } from '../session'
import { redirect } from 'next/navigation'

export async function upload(form: FormData) {
  const { db, user } = await requireUser(true)
  const file = form.get('photo')
  const id = Number(form.get('id'))
  const fail = '/admin?status=error'
  if (!(file instanceof File) || file.type !== 'image/png'
    || file.size < 1 || file.size > 1_000_000
    || !Number.isSafeInteger(id) || id < 1) redirect(fail)

  const { data } = await db.from('products').select('id')
    .eq('id', id).eq('owner_id', user.id).single()
  if (!data) redirect(fail)

  const key = `${user.id}/${id}/cover.png`
  const { error } = await db.storage.from('product-drafts')
    .upload(key, file, { contentType: 'image/png', upsert: false })
  redirect(error ? fail : '/admin?status=ok')
}
```

</details>

<details>
<summary>參考程式｜app/admin/page.tsx（放在 Editor 後面、刪除表單前面）</summary>

```tsx
<form action={upload}>
  <input type="hidden" name="id" value={p.id}/>
  <input type="file" name="photo" accept="image/png" required/>
  <button>上傳草稿圖片</button>
</form>
```

</details>

<details>
<summary>參考程式｜app/admin/live.tsx</summary>

```tsx
'use client'

import { createBrowserClient } from '@supabase/ssr'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function Live({ userId }: { userId: string }) {
  const router = useRouter()

  useEffect(() => {
    const db = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!)
    const channel = db.channel('my-products').on('postgres_changes', {
      event: 'UPDATE', schema: 'public', table: 'products',
      filter: `owner_id=eq.${userId}`
    }, () => router.refresh()).subscribe()

    // 離開頁面就取消訂閱，避免重複通知。
    return () => { void db.removeChannel(channel) }
  }, [router, userId])

  return null
}
```

</details>

[上一條｜選修 C](../C-AI應用整合/README.md) · [返回選修總覽](../README.md) · [下一條｜選修 E](../E-前端進階/README.md)
