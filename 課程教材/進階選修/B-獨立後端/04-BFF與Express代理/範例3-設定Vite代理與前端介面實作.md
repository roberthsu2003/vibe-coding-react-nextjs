# 範例 3｜做出提問畫面

後端已經會回答，接著讓店員不必打開 Postman 也能使用。

**開始前要有**　完成範例 2。沒有金鑰也能做，會看到「服務尚未設定」。

**本章位置**　`vite.config.ts` 與 `src/App.tsx`

## 你要懂的 20%

前端呼叫 `/api/chat` 時不寫完整網址。開發時由 Vite 代理轉送，正式環境由同一個伺服器接收，程式都不必修改。

呼叫外部服務可能要等好幾秒，所以畫面要準備四種樣子：

| 狀態 | 畫面 |
| --- | --- |
| 還沒送出 | 可以輸入 |
| 等待中 | 按鈕停用，顯示「等待回答」 |
| 成功 | 顯示回答 |
| 失敗 | 顯示原因，輸入的文字還在 |

**看懂這幾行**

```tsx
setBusy(true)
try {
  const response = await fetch('/api/chat', { … })
  if (response.ok) setReply(data.text)
  else setError(data.error)
} catch {
  setError('無法連線，請確認後端已啟動')
} finally {
  setBusy(false)
}
```

- `response.ok` 為否時，後端有回應，但沒有成功。
- `catch` 負責完全連不上的情況。
- `finally` 不論成敗都會執行，按鈕一定會恢復。

## 交給 AI 的 80%

```text
1. 在 vite.config.ts 加入代理，把 /api 轉送到 http://localhost:3000，保留 react 外掛。
2. 改寫 src/App.tsx，做出「一句話問答」：
   多行輸入欄最多 500 字，空白時不能送出。
   用 POST 呼叫 /api/chat，送出 { message }。
   等待時停用按鈕，避免重複送出。
   分開顯示回答和錯誤，失敗時保留原本的問題。
   無法連線時提示「無法連線，請確認後端已啟動」。
前端不可以引用 @google/genai，也不可以出現金鑰名稱。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 執行 `npm run dev:all`，開啟 5173 的網址 | 看到提問畫面 |
| 輸入「什麼是庫存？」並送出 | 按鈕停用，接著出現回答 |
| 查看網路面板的 `/api/chat` | 請求只有問題，沒有金鑰 |
| 只輸入空白 | 按鈕不能按 |
| 只執行 `npm run dev`，再送出問題 | 顯示錯誤，問題文字還在，按鈕恢復 |

通過後提交「加入提問畫面」。

**不對時這樣說**　「後端關閉時按鈕一直停在等待回答。請檢查錯誤發生時有沒有執行 setBusy(false)，並處理回應不是 JSON 的情況。」

## 換你試試

請 AI 加入「換一個問題」按鈕，同時清空問題、回答和錯誤。等待中不能按。

## 確認你懂了

使用者連按三次送出會發生什麼事？本章怎麼避免？

<details>
<summary>看答案</summary>

可能送出三次請求，花三次費用，較慢的回答還會蓋掉較新的。等待時停用按鈕，就只會送出一次。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/App.tsx</summary>

```tsx
import { useState, type FormEvent } from 'react'

export default function App() {
  const [message, setMessage] = useState('')
  const [reply, setReply] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function send(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setReply('')
    setError('')
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      })
      const data = await response.json()
      if (response.ok) setReply(data.text)
      else setError(data.error)
    } catch {
      setError('無法連線，請確認後端已啟動')
    } finally {
      setBusy(false)
    }
  }

  return <main>
    <h1>一句話問答</h1>
    <form onSubmit={send}>
      <textarea aria-label="問題" maxLength={500} value={message}
        onChange={e => setMessage(e.target.value)} />
      <button disabled={busy || !message.trim()}>
        {busy ? '等待回答' : '送出'}
      </button>
    </form>
    <p role="alert">{error}</p>
    <p>{reply}</p>
  </main>
}
```

</details>

<details>
<summary>參考程式｜vite.config.ts</summary>

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:3000' } }
})
```

</details>

[上一篇｜範例 2](範例2-串接GeminiAPI與保護金鑰.md) · [返回單元](主題.md) · [下一篇｜範例 4](範例4-編譯整合與雲端部署準備.md)
