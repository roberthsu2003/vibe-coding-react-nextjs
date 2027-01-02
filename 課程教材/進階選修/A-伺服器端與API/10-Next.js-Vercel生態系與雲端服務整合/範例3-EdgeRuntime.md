# 範例 3｜讀懂請求標頭與執行環境

日本遊客打開網站，希望看到日文問候。本章從請求中找出語言，也學會看懂舊教學裡的 `edge` 設定。

**開始前要有**　完成範例 1。

**本章位置**　`src/app/api/greeting/route.ts`

## 你要懂的 20%

每次請求都附帶一些說明，稱為請求標頭（Headers），像包裹上的寄件標籤。瀏覽器會自動附上偏好的語言 `accept-language`。部署到 Vercel 後，平台還會加上推測的國家 `x-vercel-ip-country`。

**標頭可以偽造**，適合用來決定顯示哪種語言，不可以用來判斷權限。

**執行環境（Runtime）**　程式預設在 Node.js 執行。舊教學常加上這一行：

```ts
export const runtime = 'edge'
```

它代表改用邊緣執行環境（Edge Runtime）。**Next.js 16.3 起已棄用這個設定，Vercel 也建議使用 Node.js**，所以看到它時移除即可。本章保留原檔名，是為了讓你認得這個名詞。

## 交給 AI 的 80%

```text
新增 src/app/api/greeting/route.ts，提供 GET：
讀取請求標頭 accept-language，zh 開頭回傳「你好」，
ja 開頭回傳「こんにちは」，其他回傳 Hello。
另外回傳 country，取自 x-vercel-ip-country，沒有時顯示「未知」。
使用預設的 Node.js 執行環境，不要加入 runtime 設定。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 開啟 `/api/greeting` | 依瀏覽器語言顯示問候，國家為「未知」 |
| 用 Postman 加上標頭 `accept-language: ja-JP` | こんにちは |
| 用 Postman 加上標頭 `accept-language: fr` | Hello |
| 執行 `npm run build` | 成功，沒有 Edge Runtime 的警告 |

在自己電腦上國家是「未知」，因為那個標頭由 Vercel 加上。通過後提交「加入多語問候 API」。

**不對時這樣說**　「Postman 改了 accept-language 仍然回傳「你好」。請確認程式讀的是 request.headers，而不是伺服器自己的語言設定。」

## 換你試試

請 AI 加入韓文「안녕하세요」，再用 Postman 送出 `ko-KR` 驗證。

## 確認你懂了

可以用 `x-vercel-ip-country` 判斷「台灣來的就是店員，給他看庫存」嗎？

<details>
<summary>看答案</summary>

不可以。它只是推測的位置，也可能是任何台灣的訪客。看庫存屬於權限問題，要用登入身分判斷。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/app/api/greeting/route.ts</summary>

```ts
export async function GET(request: Request) {
  const language = request.headers.get('accept-language') ?? ''
  const country = request.headers.get('x-vercel-ip-country') ?? '未知'
  const greeting = language.startsWith('zh') ? '你好'
    : language.startsWith('ja') ? 'こんにちは' : 'Hello'
  return Response.json({ greeting, country })
}
```

</details>

[上一篇｜範例 2](範例2-ImageOptimization.md) · [返回單元](主題.md) · [下一篇｜範例 4](範例4-VercelBlob.md)
