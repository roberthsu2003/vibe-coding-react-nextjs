import { createClient } from '@supabase/supabase-js'
import { connection } from 'next/server'

export type Product = {
  id: number
  name: string
  price: number
  category: string
  description: string
}

export async function readProducts(): Promise<Product[]> {
  // 每次請求都重新查詢，避免打包時固定上架狀態。
  await connection()
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!)
  const { data, error } = await db.rpc('catalog').returns<Product[]>()
  if (error || !Array.isArray(data)) throw new Error('型錄讀取失敗')
  return data
}
