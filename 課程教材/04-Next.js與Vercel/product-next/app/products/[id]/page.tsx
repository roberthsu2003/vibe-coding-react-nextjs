import { notFound } from 'next/navigation'
import { readProducts } from '../data'

export default async function Detail({ params }: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const item = (await readProducts()).find(p => String(p.id) === id)
  if (!item) notFound()
  return <article>
    <h1>{item.name}</h1>
    <span>{item.category} · {item.price} 元</span>
    <p>{item.description}</p>
  </article>
}
