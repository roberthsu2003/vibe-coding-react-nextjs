import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function session(writable = false) {
  const jar = await cookies()
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
      cookies: {
        getAll: () => jar.getAll(),
        setAll(values) {
          // 頁面只讀取，登入與登出動作才寫入。
          if (writable) for (const v of values) {
            jar.set(v.name, v.value, v.options)
          }
        }
      }
    })
}

export async function requireUser(writable = false) {
  const db = await session(writable)
  const { data: { user } } = await db.auth.getUser()
  if (!user) redirect('/login')
  return { db, user }
}
