import { redirect } from 'next/navigation'
import { parseProduct } from '../validate'

async function preview(data: FormData) {
  'use server'
  // 此階段只驗證，沒有資料寫入。
  redirect(parseProduct(data) ? '/admin?result=ok' : '/admin?result=bad')
}

export default async function Admin({ searchParams }: {
  searchParams: Promise<{ result?: string }>
}) {
  const { result } = await searchParams
  return <>
    <h1>試填商品</h1>
    <form action={preview}>
      <label>品名<input name="name"/></label>
      <label>價格<input name="price" type="number"/></label>
      <button>檢查</button>
    </form>
    {result && <p>{result === 'ok' ? '格式正確，未儲存'
      : '請填 1 至 60 字品名與 1 至 99999 的整數價格'}</p>}
  </>
}
