import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })
  const db = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(values) {
          // 同步這次請求與瀏覽器下次送出的登入資訊。
          for (const v of values) request.cookies.set(v.name, v.value)
          response = NextResponse.next({ request })
          for (const v of values) {
            response.cookies.set(v.name, v.value, v.options)
          }
          response.headers.set('Cache-Control', 'private, no-store')
        }
      }
    })
  await db.auth.getUser()
  return response
}

export const config = { matcher: ['/admin/:path*', '/login'] }
