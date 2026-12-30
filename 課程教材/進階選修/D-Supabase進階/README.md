# 選修 D｜管理商品圖片與即時更新

[選修總覽](../README.md) · [動手做](#動手做限制草稿圖片的讀寫) · [延伸講義](#延伸講義) · [課堂練習](#課堂練習三選一)

甲替草稿上傳圖片，乙就算知道檔名也不能下載或覆蓋。甲在兩個視窗操作時，還希望能看到改價結果。

**開始前要有**　第 5 階段的 product-next 副本、獨立的 Supabase 測試專案、甲乙兩個測試帳號。先完成第 5 階段的四份查詢檔和權限測試。

## 你要理解的 20%

資料表政策保護商品列，檔案儲存（Storage）另有政策。商品編號用來關聯圖片，登入者識別碼用來限定目錄。即時更新（Realtime）只通知你資料變動，讀取時仍要重新驗證權限。

## 動手做｜限制草稿圖片的讀寫

1. 進入 Supabase 的 Storage，建立私人儲存桶（Bucket）`product-drafts`，保持 Public 關閉。先檢查 storage.objects 沒有允許所有會員讀寫的舊政策。
2. 將下列提示詞交給人工智慧（AI）工具。請先讀懂計畫，操作只限練習副本。

```text
我正在做商品管理系統的練習副本。
只在測試副本新增圖片表單和 app/admin/photo.ts。
沿用 requireUser(true)，確認商品屬於登入者，再用本人的連線上傳。
只接受 1 MB 內的 PNG，不覆寫舊圖。
先列出甲、乙與未登入時的預期結果，不操作雲端。
請先說明修改位置和測試步驟，不改檔也不上傳。
```

3. 在自己的空白練習環境，將下列完整政策貼進 SQL Editor 執行一次。這兩條政策只開放新增與讀取。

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

`storage.objects.name` 指向檔案路徑。子查詢中的 `p.name` 是商品名稱，省略資料表名稱可能導致檢查錯誤。

4. 在 `app/admin/photo.ts` 新增以下伺服器動作（Server Action）。將儲存桶的檔案上限也設為 1 MB，允許的媒體類型設為 `image/png`。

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
    || file.size < 1 || file.size > 1000000
    || !Number.isSafeInteger(id) || id < 1) redirect(fail)
  const { data } = await db.from('products').select('id')
    .eq('id', id).eq('owner_id', user.id).single()
  if (!data) redirect(fail)
  const key = `${user.id}/${id}/cover.png`
  const { error } = await db.storage.from('product-drafts')
    .upload(key, file, { upsert: false })
  redirect(error ? fail : '/admin?status=ok')
}
```

5. 在 `app/admin/page.tsx` 頂端加入 `import { upload } from './photo'`，在每件商品的 `<Editor .../>` 後方、刪除表單之前插入這段內容。

```tsx
<form action={upload}>
  <input type="hidden" name="id" value={p.id}/>
  <input type="file" name="photo" accept="image/png" required/>
  <button>上傳草稿圖片</button>
</form>
```

6. 甲上傳一張小圖，再上傳同一張應失敗。用本人連線呼叫 `db.storage.from('product-drafts').download(key)`，以同一條甲的路徑分別測試甲、乙與匿名連線。只有甲可以下載。控制台管理者的結果不能代替會員測試。
7. 先跟下方即時更新講義，在獨立的待辦專案測試兩個視窗。移植到商品副本時，將訂閱表改為 `products`，只訂閱本人的更新事件。瀏覽器端用 `createBrowserClient` 與可公開金鑰建立連線，收到通知後呼叫 `router.refresh()`。離開頁面時用 `removeChannel` 移除訂閱。用甲的兩個視窗核對改價，乙的畫面不得出現甲的草稿。

> 這裡的圖片只供草稿使用。商品上架不會自動公開圖片。若另加審核員角色，請在受保護的會員角色表維護授權，不接受前端自行傳入角色。刪除商品前另行清理測試圖片。

> **常見問題**　若甲第一次上傳也失敗，核對儲存桶名稱、路徑第一段的甲帳號和第二段的商品編號。

**換你試試**　建立第二件商品，上傳不同封面，核對兩條路徑只差商品編號。

## 延伸講義

以下講義可獨立操作。先看各自的起始檔和套件設定。凡是以 `cd 課程教材/` 開頭的指令，都從儲存庫根目錄執行。

請在私人待辦專案中依序完成下列練習。頭像範例採公開讀取，切勿把這項設定沿用到草稿圖片。

- [第 5 階段｜用 Supabase 管理每個人的待辦事項](../../05-Supabase與會員系統/延伸實作/11-Supabase生態系與應用/主題.md)
- [範例 4：Storage (雲端檔案儲存)](../../05-Supabase與會員系統/延伸實作/11-Supabase生態系與應用/範例4-Storage.md)
- [範例 5：Realtime (即時資料同步)](../../05-Supabase與會員系統/延伸實作/11-Supabase生態系與應用/範例5-Realtime.md)
- [實戰：Supabase 全端專案整合](../../05-Supabase與會員系統/延伸實作/11-Supabase生態系與應用/README.md)
- [範例 6：Supabase Database — 關聯式資料庫整合](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例6-SupabaseDatabase.md)
- [範例 7：Supabase Storage — 雲端檔案儲存](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例7-SupabaseStorage.md)

## 課堂練習（三選一）

提示詞請連同本章情境傳給工具，只在副本練習，保留已通過的功能。

| 情境 | 功能與提示詞 | 完成標準 |
| --- | --- | --- |
| 店員誤傳大圖 | 請加入前端檔案大小檢查，保留後端限制。 | 超過上限時不送出。 |
| 甲想預覽草稿 | 請只用本人的登入連線讀取封面並顯示。 | 乙和訪客拿不到甲的圖片。 |
| 同事要同步改價 | 請測試兩視窗更新並清理舊訂閱。 | 離開再進入，單次改價只刷新一次。 |

## 自我檢核

- [ ] 我能說明「限制草稿圖片的讀寫」的資料從哪裡來，結果要到哪裡看。
- [ ] 我已測過正常與失敗情境，能說明如何復原練習副本。

[上一條｜用人工智慧（AI）撰寫商品介紹](../C-AI應用整合/README.md) · [下一條｜保留商品搜尋條件](../E-前端進階/README.md)
