import items from '../../products.json'

export type Product = Pick<typeof items[number],
  'id' | 'name' | 'price' | 'description' | 'category'>

export async function readProducts(): Promise<Product[]> {
  // 明確挑出顧客可以看見的欄位。
  return items.map(({ id, name, price, description, category }) =>
    ({ id, name, price, description, category }))
}
