# 選修 C｜用人工智慧（AI）撰寫商品介紹

店員想替紅茶寫一段吸引人的介紹。AI 可以寫草稿，但價格和成分不能亂編，服務故障時顧客也要看得到原本的介紹。

**開始前要有**　先完成下方「學習順序」的範例 0 到 3，得到可以問答的 `my-serverless-app`。沒有金鑰也能做，會看到失敗時的畫面。

**本章位置**　`my-serverless-app/src/ProductDraft.tsx`

## 你要懂的 20%

把 AI 當成寫得很快、但沒看過菜單的工讀生。你要做兩件事：**給它正確的資料**，以及**發布前親自核對**。

![AI 產生草稿，店員核對後決定採用或放棄](../../共用資源/images/c-draft-review.svg)

所以畫面要有兩段獨立的文字：「目前介紹」與「待審草稿」。草稿沒有被採用前，不會影響目前的介紹。

**看懂這幾行**

```tsx
const prompt = [
  '依下列商品資料撰寫 30 字內的介紹。',
  '不要加上折扣或未提供的成分。',
  JSON.stringify(product)
].join('\n')
```

- 前兩行是規則，最後一行是事實。AI 只能根據你給的資料發揮。
- 這裡沒有放入庫存和會員資料，因為寫介紹用不到。

## 交給 AI 的 80%

```text
這個專案已有 POST /api/gemini，接收 { prompt }，成功回傳 { text }。
新增 src/ProductDraft.tsx，並顯示在 App 的問答區下方：
商品固定為紅茶、40 元、介紹「冷泡茶葉」。
按「請 AI 寫草稿」時送出商品資料，要求 30 字內，
不可加入折扣或沒有提供的成分。
草稿和目前介紹分開顯示，提供「採用」和「放棄」。
等待時停用按鈕。失敗時顯示提示，目前介紹保持不變。
不要修改 api/gemini.ts，也不要寫入資料庫。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 不設定金鑰，按「請 AI 寫草稿」 | 顯示無法產生，目前介紹仍是「冷泡茶葉」 |
| 設定金鑰並重啟後再按 | 出現待審草稿，目前介紹沒有改變 |
| 逐字核對草稿 | 沒有折扣、沒有多出的成分，價格若出現必須是 40 元 |
| 按「放棄」 | 草稿消失，目前介紹還是「冷泡茶葉」 |
| 再產生一次並按「採用」 | 目前介紹換成草稿 |

通過後提交「加入商品介紹草稿」。

**不對時這樣說**　「草稿一出現就蓋掉原本的介紹。請把兩段文字分開保存，只有按下採用才更新目前介紹。」

## 換你試試

請 AI 加上「超過 30 字就顯示字數提醒」。字數由程式計算，不要再問一次 AI。

## 確認你懂了

已經在提示詞寫了「不要加折扣」，為什麼還要人工核對？

<details>
<summary>看答案</summary>

提示詞只能降低機率，無法保證。AI 仍可能寫出不實的內容，而對顧客負責的是店家。

</details>

## 學習順序

| 單元 | 類型 | 完成後你會有 |
| --- | --- | --- |
| [用 Vercel 函式保管金鑰](05-Serverless-Vercel後端/主題.md) | 先完成，五個範例 | 安全的一句話問答 |
| 本頁的商品草稿 | 商品實作 | 由店員審核的 AI 介紹 |
| [Serverless 還是 Express？](Serverless_後端/serverless_functions_說明.md) | 核心觀念 | 選擇後端的判斷方式 |
| [整合挑戰](Serverless_後端/README.md) | 整合驗收 | 獨立完成一次安全改造 |

> 公開使用前，還要加上登入、次數限制與費用提醒。限流做法見[選修 A 範例 5](../A-伺服器端與API/10-Next.js-Vercel生態系與雲端服務整合/範例5-UpstashRedis計數與限流.md)。

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/ProductDraft.tsx</summary>

```tsx
import { useState } from 'react'

const product = { name: '紅茶', price: 40, description: '冷泡茶葉' }

export function ProductDraft() {
  const [shown, setShown] = useState(product.description)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function write() {
    const prompt = [
      '依下列商品資料撰寫 30 字內的介紹。',
      '不要加上折扣或未提供的成分。',
      JSON.stringify(product)
    ].join('\n')
    setBusy(true)
    setError('')
    setDraft('')
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })
      if (!response.ok) throw new Error()
      const { text } = await response.json()
      if (!text) throw new Error()
      setDraft(text)
    } catch {
      setError('暫時無法產生草稿，原本的介紹不受影響')
    } finally {
      setBusy(false)
    }
  }

  return <section>
    <h2>{product.name} {product.price} 元</h2>
    <p>目前介紹：{shown}</p>
    <button onClick={write} disabled={busy}>
      {busy ? '撰寫中' : '請 AI 寫草稿'}
    </button>
    <p role="alert">{error}</p>
    {draft && <div>
      <p>待審草稿：{draft}</p>
      <button onClick={() => { setShown(draft); setDraft('') }}>採用</button>
      <button onClick={() => setDraft('')}>放棄</button>
    </div>}
  </section>
}
```

</details>

[上一條｜選修 B](../B-獨立後端/README.md) · [返回選修總覽](../README.md) · [下一條｜選修 D](../D-Supabase進階/README.md)
