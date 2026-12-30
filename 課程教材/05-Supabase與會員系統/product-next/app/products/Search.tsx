'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Product } from './data'

export default function Search({ items }: { items: Product[] }) {
  const [query, setQuery] = useState('')
  const matches = items.filter(p => p.name.includes(query.trim()))
  return <>
    <label>搜尋 <input type="search"
      onChange={e => setQuery(e.target.value)}/></label>
    <main>
      {!matches.length && '找不到商品'}
      {matches.map(p => <article key={p.id}>
        <span>{p.category}</span>
        <h2><Link href={`/products/${p.id}`}>{p.name}</Link></h2>
        {p.price} 元
      </article>)}
    </main>
  </>
}
