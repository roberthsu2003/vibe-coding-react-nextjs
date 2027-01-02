# 範例 2｜讓後端保管金鑰

現在把問題交給 AI。金鑰等於你的付款憑證，本章讓它只存在後端。

**開始前要有**　完成範例 1。

**本章位置**　`server/server.ts` 與 `.env`

## 你要懂的 20%

![瀏覽器把問題交給後端，後端帶著金鑰詢問 AI](../../../共用資源/images/b-bff.svg)

後端收到問題後，依序做三件事：

1. **檢查**：空白或太長就回 400，不浪費費用。
2. **帶上金鑰詢問**：金鑰從環境變數讀取。
3. **處理失敗**：詳細原因留在伺服器，對外只說「暫時無法取得回答」。

| 狀態碼 | 誰要處理 |
| --- | --- |
| 400 | 使用者，輸入不符合規定 |
| 500 | 你，後端還沒設定好 |
| 502 | 外部服務，暫時沒有回應 |

**看懂這幾行**

```ts
const apiKey = process.env.GEMINI_API_KEY
const result = await ai.models.generateContent({
  model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
  contents: message
})
```

- `process.env` 只有伺服器讀得到。
- 型號也放在環境變數，因為 AI 型號會停用，換型號時就不必改程式。

## 交給 AI 的 80%

```text
在 server/server.ts 加入 POST /api/chat，接收 { message }：
去除空白後要是 1 到 500 字，否則回傳 400。
從 process.env.GEMINI_API_KEY 讀取金鑰，沒有設定時回傳 500「服務尚未設定」。
使用 @google/genai 的 models.generateContent。
型號讀取 GEMINI_MODEL，預設 gemini-3.5-flash-lite。
成功回傳 { text }。失敗回傳 502「暫時無法取得回答」，
詳細原因只寫在伺服器紀錄，不能包含金鑰。
不要讀取或修改 .env，也不要把金鑰寫進程式。
```

## 由你親手完成

先**不要**放金鑰，完成下表前三項。接著到 [Google AI Studio](https://aistudio.google.com/) 建立金鑰，自己填入 `.env`：

```dotenv
GEMINI_API_KEY=你的金鑰
```

到[官方型號頁](https://ai.google.dev/gemini-api/docs/models)確認預設型號仍可使用。需要更換時，加一行 `GEMINI_MODEL=型號名稱`。修改 `.env` 後重新啟動後端。

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 沒有金鑰時，用 Postman 對 `/api/chat` 送出 `{"message":"什麼是庫存？"}` | 500，「服務尚未設定」 |
| 送出 `{"message":"  "}` | 400 |
| 開啟 `/api/status` | 仍然正常 |
| 填入金鑰並重啟，再送出第一個問題 | 200，`text` 有回答 |
| 執行 `git status` | 沒有 `.env` |

通過後提交「加入 AI 問答 API」。

**不對時這樣說**　「填好金鑰仍然回傳 502。請只根據伺服器紀錄的錯誤名稱，列出可能原因與檢查順序，例如金鑰、型號、額度。不要要求我貼出金鑰。」

## 換你試試

請 AI 在後端加上固定規則：「只回答早餐店相關問題，50 字以內。」分別問「紅茶可以去冰嗎」和「幫我寫數學作業」，比較回答。

## 確認你懂了

為什麼不把 Google 傳回的錯誤原文直接顯示給使用者？

<details>
<summary>看答案</summary>

原文可能包含專案編號、額度或內部設定，使用者看了也無法處理。對外給簡單的訊息，詳細內容留在伺服器紀錄。

</details>

[上一篇｜範例 1](範例1-建立Express基礎後端.md) · [返回單元](主題.md) · [下一篇｜範例 3](範例3-設定Vite代理與前端介面實作.md)
