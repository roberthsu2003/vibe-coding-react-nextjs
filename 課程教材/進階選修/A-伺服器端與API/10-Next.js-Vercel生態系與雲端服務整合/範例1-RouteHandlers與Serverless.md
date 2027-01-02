# 範例 1｜用 Route Handler 做留言 API

顧客想留下「少冰」、「加蛋」等意見。本章做出能讀取也能新增的 API，並接上畫面。

**開始前要有**　[單元首頁](主題.md)建立好的 `cloud-features`，正在執行 `npm run dev`。

**本章位置**　`src/app/api/` 與 `src/app/message-board/page.tsx`

## 你要懂的 20%

部署到 Vercel 後，每個 `route.ts` 會成為一個函式（Function）：有人呼叫才執行，不必自己管理一台主機。這種方式稱為無伺服器（Serverless），伺服器仍然存在，只是由平台負責。

因為它隨時可能重新啟動或同時開好幾份，**寫在程式變數裡的資料會消失**。本章先用變數練習，後面的範例再換成真正的儲存服務。

**看懂這幾行**

```ts
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  …
  return Response.json(message, { status: 201 })
}
```

- 函式名稱 `GET`、`POST` 就是它接受的方法。
- `request.json()` 讀取對方送來的內容。對方可能送來壞掉的格式，所以要準備 `.catch`。
- 201 表示「已經新增」。

## 交給 AI 的 80%

### 第一輪｜先做 API

```text
在 src/app 新增兩個 Route Handler：
1. api/hello：GET 回傳一句問候的 JSON。
2. api/messages：GET 回傳全部留言，POST 接收 { text } 並新增。
留言先存在模組變數裡，並用註解說明重新啟動會消失。
text 去除空白後要是 1 到 200 字，否則回傳 400 和中文訊息。
JSON 格式錯誤也要回傳 400，不可以變成 500。新增成功回傳 201。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 開啟 `/api/hello` | 一句問候 |
| 開啟 `/api/messages` | `messages` 是空陣列 |
| 用 Postman 以 `POST` 送出 `{"text":"少冰"}` | 201，編號 1 |
| 用 Postman 送出 `{"text":"  "}` | 400 和中文訊息 |

通過後提交「新增留言 API」。

### 第二輪｜再接畫面

```text
新增 src/app/message-board/page.tsx，這是 Client Component。
開啟時用 fetch('/api/messages') 讀取留言，並提供輸入欄和送出按鈕。
送出成功就把新留言加到清單並清空輸入欄；失敗時顯示 API 回傳的訊息。
網址一律用 /api/messages，不要寫 http://localhost:3000。
```

| 操作 | 應看到 |
| --- | --- |
| 在 `/message-board` 送出「加蛋」 | 清單多一筆，輸入欄清空 |
| 只輸入空白再送出 | 顯示「請輸入 1 至 200 字」 |
| 重新整理頁面 | 留言還在 |
| 停止並重新執行 `npm run dev` | 留言消失，這是預期結果 |

通過後提交「加入留言頁」。

**不對時這樣說**　「按下送出後網路面板顯示 400，畫面卻沒有任何提示。請先檢查 response.ok，失敗時顯示 API 回傳的 error。」

## 換你試試

請 AI 幫每則留言加上時間。時間應該由瀏覽器送出，還是由伺服器產生？

<details>
<summary>核對想法</summary>

由伺服器產生。瀏覽器送來的時間可以被任意修改，也可能因為電腦時鐘不準而出錯。

</details>

## 確認你懂了

在自己電腦上留言一直都在，部署後卻時有時無，最可能的原因是什麼？

<details>
<summary>看答案</summary>

留言存在函式的記憶體。平台會關閉閒置的函式，也會同時執行多份，每一份的變數各自獨立。需要保留的資料要放進資料庫或 Redis。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/app/api/messages/route.ts</summary>

```ts
type Message = { id: number; text: string }

// 先放在記憶體，重新啟動就會消失。
const messages: Message[] = []

export async function GET() {
  return Response.json({ messages })
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const text = typeof body?.text === 'string' ? body.text.trim() : ''
  if (!text || text.length > 200) {
    return Response.json({ error: '請輸入 1 至 200 字' }, { status: 400 })
  }
  const message = { id: messages.length + 1, text }
  messages.push(message)
  return Response.json(message, { status: 201 })
}
```

</details>

<details>
<summary>參考程式｜src/app/message-board/page.tsx</summary>

```tsx
'use client'

import { useEffect, useState, type FormEvent } from 'react'

type Message = { id: number; text: string }

export default function MessageBoard() {
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/messages')
      .then(r => r.json())
      .then(data => setMessages(data.messages))
      .catch(() => setError('讀取失敗，請重新整理'))
  }, [])

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const text = new FormData(form).get('text')
    setError('')
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      })
      const data = await response.json()
      if (!response.ok) return setError(data.error)
      setMessages(old => [...old, data])
      form.reset()
    } catch {
      setError('送出失敗，請稍後再試')
    }
  }

  return <main className="mx-auto max-w-md p-8">
    <h1 className="text-2xl font-bold">顧客留言</h1>
    <form onSubmit={send} className="my-4 flex gap-2">
      <input name="text" aria-label="留言" className="flex-1 border p-2" />
      <button className="bg-blue-700 px-4 text-white">送出</button>
    </form>
    <p role="alert" className="text-red-700">{error}</p>
    <ul>{messages.map(m => <li key={m.id}>{m.text}</li>)}</ul>
  </main>
}
```

</details>

[返回單元](主題.md) · [下一篇｜範例 2](範例2-ImageOptimization.md)
