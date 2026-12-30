import Link from 'next/link'
import './style.css'

export const metadata = { title: '晨光小店', icons: { icon: 'data:,' } }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-Hant"><body>
    <nav>
      <Link href="/">晨光小店</Link>
      <Link href="/products">商品</Link>
      <Link href="/admin">管理</Link>
    </nav>
    {children}
  </body></html>
}
