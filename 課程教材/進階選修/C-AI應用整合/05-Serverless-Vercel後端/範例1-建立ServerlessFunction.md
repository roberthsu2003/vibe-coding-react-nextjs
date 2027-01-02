# 範例 1｜建立保管金鑰的函式

找到問題後，先準備安全的位置。本章新增一個在伺服器執行的函式，網頁暫時不改。

**開始前要有**　完成範例 0。

**本章位置**　`api/gemini.ts`

## 你要懂的 20%

Vercel 會把專案裡 `api` 資料夾的每個檔案變成一個網址。`api/gemini.ts` 對應 `/api/gemini`。

這個檔案只在伺服器執行，**不會被打包進網頁**，所以可以讀取金鑰。它和範例 0 的差別是：

| | 原本的 `define` | 函式裡的 `process.env` |
| --- | --- | --- |
| 何時取得金鑰 | 打包時寫進檔案 | 有人呼叫時才讀取 |
| 誰看得到 | 所有訪客 | 只有伺服器 |

**看懂這幾行**

```ts
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: '只接受 POST' })
  }
```

- `handler` 是固定的入口，每次呼叫都會執行。
- `req` 是請求，`res` 是回應，和 Express 很像。
- 每個 `return` 都代表「到此為止」，避免回答兩次。

## 動手準備

```sh
npm install -D @vercel/node
```

這個套件提供請求與回應的型別，讓編輯器能檢查錯字。

## 交給 AI 的 80%

```text
新增 api/gemini.ts，這是 Vercel Function，使用 @vercel/node 的型別：
只接受 POST，其他方法回傳 405。
接收 { prompt }，去除空白後要是 1 到 500 字，否則回傳 400。
從 process.env.GEMINI_API_KEY 讀取金鑰，沒有時回傳 500「服務尚未設定」。
用 @google/genai 的 models.generateContent，
型號讀取 GEMINI_MODEL，預設 gemini-3.5-flash-lite。
成功回傳 { text }，失敗回傳 502「暫時無法取得回答」，不帶出原始錯誤。
這一輪不要修改 src 和 vite.config.ts，也不要讀取 .env。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 執行 `npm run lint` | 沒有型別錯誤 |
| 閱讀 `api/gemini.ts`，找到四個失敗的回應 | 405、400、500、502 各一個 |
| 在檔案裡搜尋 `DEMO_ONLY` | 找不到，金鑰沒有寫死 |
| 執行 `npm run build` 後搜尋 `dist` | 假金鑰仍找得到，因為前端還沒改 |

通過後提交「新增問答函式」。函式的實際執行會在範例 3 測試。

**不對時這樣說**　「函式在檢查失敗後還繼續呼叫 Gemini。請確認每個失敗的回應前都有 return。」

## 換你試試

請 AI 把上限由 500 改成 200 字，同時列出還有哪些地方要一起調整。看完說明後復原。

## 確認你懂了

函式已經檢查字數，前端的輸入欄還需要限制嗎？

<details>
<summary>看答案</summary>

兩邊都要。前端限制讓使用者立刻知道，函式檢查才是真正的防線，因為別人可以跳過網頁直接呼叫。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜api/gemini.ts</summary>

```ts
import type { VercelRequest, VercelResponse } from '@vercel/node'
import { GoogleGenAI } from '@google/genai'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: '只接受 POST' })
  }
  const prompt = typeof req.body?.prompt === 'string'
    ? req.body.prompt.trim() : ''
  if (!prompt || prompt.length > 500) {
    return res.status(400).json({ error: '請輸入 1 至 500 字' })
  }
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: '服務尚未設定' })
  }
  try {
    const ai = new GoogleGenAI({ apiKey })
    const result = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
      contents: prompt
    })
    return res.status(200).json({ text: result.text ?? '' })
  } catch {
    return res.status(502).json({ error: '暫時無法取得回答' })
  }
}
```

</details>

[上一篇｜範例 0](範例0-認識VercelCLI.md) · [返回單元](主題.md) · [下一篇｜範例 2](範例2-修改前端呼叫方式.md)
