import { redirect } from 'next/navigation'
import { session } from '../session'

async function login(form: FormData) {
  'use server'
  const db = await session(true)
  const email = String(form.get('email') ?? '').trim()
  const password = String(form.get('password') ?? '')
  if (!email || !password) redirect('/login?status=error')
  if (form.get('mode') === 'register') {
    const { error } = await db.auth.signUp({ email, password })
    redirect(error ? '/login?status=error' : '/login?status=mail')
  }
  const { error } = await db.auth.signInWithPassword({ email, password })
  redirect(error ? '/login?status=error' : '/admin')
}

export default async function Login({ searchParams }: {
  searchParams: Promise<{ status?: string }>
}) {
  const { status } = await searchParams
  return <>
    <h1>店員登入</h1>
    <form action={login}>
      <label>信箱<input name="email" type="email" required/></label>
      <label>密碼<input name="password" type="password" autoComplete="current-password" required/></label>
      <button>登入</button>
      <button name="mode" value="register">註冊</button>
    </form>
    {status && <p>{status === 'mail' ? '請查看信箱，完成驗證後回來登入'
      : '操作失敗，請檢查帳密與信箱驗證狀態'}</p>}
  </>
}
