# 範例 1｜把提問交給後端（Backend）

同事只需送出問題。由伺服器（Server）讀取金鑰（Key），呼叫 Gemini 的應用程式介面（API），再將回答交回網頁。

## 動手做｜建立接收問題的函式（Function）

1. 延續範例 0 的 `my-serverless-app`。確認 `.env` 仍是假值，`.gitignore` 有 `.env*`。在終端機（Terminal）親手執行 `npm install -D @vercel/node`，讓 TypeScript 能檢查輸入與回應。
2. 將下列提示詞及下方完整程式貼給人工智慧（AI）工具。

   ```text
   我想把問答功能移到後端，請只新增 api/gemini.ts。
   使用下方完整程式，不讀取 .env，不改前端也不安裝套件。
   說明哪些輸入會被拒絕、成功時傳回哪個欄位。
   不執行指令也不上傳。
   ```

3. 開啟根目錄下的 `api/gemini.ts`，比對完整內容。若手動建立，請將以下程式整段貼入一次。

```typescript
// api/gemini.ts
import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * Vercel Serverless Function - Gemini API 代理
 *
 * 🔐 安全原則：
 * - 前端只需呼叫 /api/gemini，完全不需要知道 GEMINI_API_KEY
 * - API Key 儲存在 Vercel 的環境變數中，只有這個函式可以讀取
 * - 函式接收前端傳來的 prompt，轉發給 Gemini API，再將結果回傳給前端
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // ① 只允許 POST 方法（防止不當呼叫）
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  // ② 讀取伺服器端環境變數（前端完全無法存取！）
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "服務尚未設定" });
  }

  // ③ 取得前端傳來的 prompt
  const prompt = req.body?.prompt;
  if (typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({ error: "缺少 prompt 參數" });
  }

  try {
    // ④ 在伺服器端安全地呼叫 Gemini API（Key 不會外洩）
    const geminiRes = await fetch(
      "https://generativelanguage.googleapis.com/v1/models/" +
        "gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey, // ← Key 只在這裡使用，不會傳到前端
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    if (!geminiRes.ok) {
      return res.status(502).json({ error: "暫時無法取得回答" });
    }

    const data = await geminiRes.json();

    // ⑤ 取出 Gemini 回覆的文字內容並回傳給前端
    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      "AI 沒有回傳內容。";

    return res.status(200).json({ text });
  } catch {
    return res.status(500).json({ error: "呼叫 Gemini API 時發生錯誤" });
  }
}
```

4. 找到 `req.body?.prompt`。它讀取提問，缺少文字時回傳 `400`。只有通過檢查才會呼叫 Gemini，成功時網頁收到 `text`。
5. 執行 `npm run lint`。這個專案用它檢查型別（Type），成功時沒有錯誤訊息。若找不到 `@vercel/node`，確認安裝位置。

**換你試試**　預測只送空白會得到哪個狀態碼（Status Code），到範例 3 實測。先保留原本的 `@google/genai`，前端（Frontend）仍在使用它。

[返回第 5 站](主題.md) ｜ [上一步](範例0-認識VercelCLI.md) ｜ [下一步](範例2-修改前端呼叫方式.md)

[返回C-AI應用整合](../README.md)
