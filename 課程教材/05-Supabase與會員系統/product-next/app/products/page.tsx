import { readProducts } from './data'
import Search from './Search'

export default async function Products() {
  const items = await readProducts()
  return <><h1>早餐型錄</h1><Search items={items}/></>
}
