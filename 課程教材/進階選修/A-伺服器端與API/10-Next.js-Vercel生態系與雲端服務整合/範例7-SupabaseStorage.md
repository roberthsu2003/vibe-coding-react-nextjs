# 範例 7｜用規則管理上傳的圖片

範例 4 由伺服器程式負責把關。本章改用 Supabase 儲存空間，把規則直接寫在資料庫，並整合前面學過的檢查。

**開始前要有**　完成範例 6，繼續使用同一個測試專案。

**本章位置**　`src/app/upload-supabase/` 的 `actions.ts` 與 `page.tsx`

## 你要懂的 20%

檔案儲存（Storage）裡的每個分區叫儲存桶（Bucket）。它有兩道關卡：

1. **儲存桶設定**：限制檔案大小和類型。
2. **政策（Policy）**：決定誰能對哪個儲存桶做什麼，寫法和資料表的 RLS 相同。

畫面使用 `useActionState`，把伺服器動作（Server Action）的結果帶回表單。這和第 4 階段表單驗證的做法相同。

**看懂這幾行**

```tsx
const [state, action, pending] = useActionState(upload, {})
```

- `state` 是上一次的結果，例如錯誤訊息或圖片網址。
- `action` 交給表單使用。
- `pending` 表示正在處理，可以用來停用按鈕。

## 由你親手完成

1. 在 `Storage` 建立公開的儲存桶 `menu-photos`，檔案上限設為 1 MB，允許類型填 `image/png, image/jpeg`。
2. 讀過下面的 SQL，確認它只允許「新增」，再按 `Run`。

```sql
create policy menu_photo_practice on storage.objects
  for insert to anon
  with check (bucket_id = 'menu-photos');
```

> **這條規則允許沒有登入的人上傳，只供短時間練習。** 驗收後立刻執行 `drop policy menu_photo_practice on storage.objects;` 刪除它。

## 交給 AI 的 80%

```text
沿用 src/lib/supabase.ts 的 createDb()，新增 src/app/upload-supabase：
1. actions.ts：Server Action upload，接收表單欄位 photo。
   只接受 1 MB 內的 PNG、JPEG，檔名用隨機 UUID。
   上傳到 menu-photos，成功回傳 { url }，失敗回傳 { error }。
2. page.tsx：用 useActionState 顯示錯誤、上傳中狀態和查看照片的連結。
不要使用 service_role 金鑰，也不要更改資料庫政策。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 上傳一張小的 PNG | 出現「查看照片」，點開能看到 |
| 選一張超過 1 MB 的照片 | 顯示大小限制，儲存桶沒有新檔案 |
| 在 Storage 頁面查看檔名 | 是亂數名稱，不是原本的檔名 |
| 刪除練習政策後再上傳 | 顯示上傳失敗 |
| 再次點開先前的照片 | 仍然看得到，因為儲存桶是公開的 |

通過後提交「加入圖片上傳與權限規則」，再清除測試照片。

**不對時這樣說**　「上傳一直失敗。請列出檢查順序：儲存桶名稱、檔案類型與大小、政策對象是不是 anon。不要建議我關閉 RLS 或改用 service_role。」

## 換你試試

比較範例 4 和範例 7，請填完這張表：

| 比較 | Vercel Blob | Supabase Storage |
| --- | --- | --- |
| 誰負責檢查權限 |  |  |
| 適合已經使用哪個服務的作品 |  |  |

<details>
<summary>核對想法</summary>

Blob 主要由你的伺服器程式檢查，適合只用 Vercel 的作品。Supabase 可以用政策檢查，適合已經有 Supabase 會員與資料表的作品。

</details>

## 確認你懂了

刪除上傳政策後，為什麼舊照片還能開啟？

<details>
<summary>看答案</summary>

政策管的是上傳。讀取由「公開儲存桶」決定，只要儲存桶是公開的，有網址就能看。需要限制讀取時，要使用私人儲存桶，做法在[選修 D](../../D-Supabase進階/README.md)。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/app/upload-supabase/actions.ts</summary>

```ts
'use server'

import { createDb } from '@/lib/supabase'

export type UploadState = { error?: string; url?: string }

const types: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg' }

export async function upload(
  _old: UploadState, form: FormData
): Promise<UploadState> {
  const file = form.get('photo')
  if (!(file instanceof File) || !types[file.type]
    || file.size < 1 || file.size > 1_000_000) {
    return { error: '請選 1 MB 以內的 PNG 或 JPEG' }
  }
  const path = `${crypto.randomUUID()}.${types[file.type]}`
  const bucket = createDb().storage.from('menu-photos')
  const { error } = await bucket.upload(path, file, { contentType: file.type })
  if (error) return { error: '上傳失敗，請檢查儲存桶與政策' }
  return { url: bucket.getPublicUrl(path).data.publicUrl }
}
```

</details>

<details>
<summary>參考程式｜src/app/upload-supabase/page.tsx</summary>

```tsx
'use client'

import { useActionState } from 'react'
import { upload } from './actions'

export default function UploadPage() {
  const [state, action, pending] = useActionState(upload, {})
  return <main className="mx-auto max-w-md space-y-4 p-8">
    <h1 className="text-2xl font-bold">上傳菜單照片</h1>
    <form action={action} className="space-y-4">
      <input type="file" name="photo" aria-label="照片" required
        accept="image/png,image/jpeg" />
      <button disabled={pending} className="bg-blue-700 px-4 py-2 text-white">
        {pending ? '上傳中' : '上傳'}
      </button>
    </form>
    <p role="alert" className="text-red-700">{state.error}</p>
    {state.url && <a href={state.url} className="underline">查看照片</a>}
  </main>
}
```

</details>

[上一篇｜範例 6](範例6-SupabaseDatabase.md) · [返回單元](主題.md) · [返回選修 A](../README.md)
