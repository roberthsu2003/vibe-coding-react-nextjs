export function parseProduct(data: FormData) {
  const name = String(data.get('name') ?? '').trim()
  const price = Number(data.get('price'))
  if (!name || name.length > 60 || !Number.isInteger(price)
    || price < 1 || price > 99999) return null
  return { name, price }
}
