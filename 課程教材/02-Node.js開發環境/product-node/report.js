// 剛好達到門檻時不用補貨。
export function report(items, limit = 5) {
  return {
    total: items.reduce((sum, item) => sum + item.stock, 0),
    low: items.filter(item => item.stock < limit).map(item => item.name)
  }
}
