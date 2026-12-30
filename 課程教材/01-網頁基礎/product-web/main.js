import { products } from './products.js'

const query = document.querySelector('#query')
const category = document.querySelector('#category')
const list = document.querySelector('main')
const counts = {}

function render() {
  list.replaceChildren()
  for (const p of products) {
    if (!p.name.includes(query.value.trim())) continue
    if (category.value && category.value !== p.category) continue
    const count = counts[p.id] ?? 0
    const card = document.createElement('article')
    // 只插入固定的版面，商品文字另外填入。
    card.innerHTML = `
      <div role="img"></div><h2></h2><p></p>
      <button>減少</button> <strong></strong> <button>增加</button>`
    const icon = card.querySelector('div')
    icon.textContent = p.category === '飲品' ? '☕' : '🥪'
    icon.setAttribute('aria-label', p.category)
    card.querySelector('h2').textContent = p.name
    card.querySelector('p').textContent = p.price + ' 元'
    card.querySelector('strong').textContent = count
    const [minus, plus] = card.querySelectorAll('button')
    minus.disabled = count === 0
    minus.onclick = () => change(p.id, -1)
    plus.onclick = () => change(p.id, 1)
    list.append(card)
  }
  if (!list.children.length) list.textContent = '找不到商品'
  // 搜尋只改變畫面，合計仍包含隱藏的品項。
  document.querySelector('output').value = products.reduce(
    (sum, p) => sum + p.price * (counts[p.id] ?? 0), 0
  )
}

function change(id, delta) {
  counts[id] = Math.max(0, (counts[id] ?? 0) + delta)
  render()
}

query.oninput = category.onchange = render
render()
