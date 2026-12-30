import Link from 'next/link'

export default function Home() {
  return <>
    <h1>今天想吃什麼？</h1>
    <Link href="/products">查看早餐型錄</Link>
  </>
}
