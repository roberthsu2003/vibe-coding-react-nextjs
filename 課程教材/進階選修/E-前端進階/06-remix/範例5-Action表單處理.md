# 範例 5｜用 action 處理聯絡表單

顧客想留下聯絡訊息。這一章完成最後一頁，並檢查整個網站。

**開始前要有**　完成範例 4。

**本章位置**　`app/routes/contact.tsx`

## 你要懂的 20%

`action` 在送出表單時於伺服器執行，負責檢查並回傳結果，和 Next.js 的伺服器動作相同。

送出後，結果放在 `actionData`。還沒送出時它是空的，所以讀取時要用 `?.`。

**看懂這幾行**

```tsx
if (!name || !message) {
  return data({ ok: false, text: '請填姓名和留言' }, { status: 400 })
}
```

- `data` 可以同時回傳內容和狀態碼。
- 400 表示送來的內容不符合規定。

## 交給 AI 的 80%

```text
新增 app/routes/contact.tsx 並在 routes.ts 和導覽列登記：
用 react-router 的 <Form method="post">，欄位有姓名和留言。
action 去除前後空白，任何一欄空白就回傳 400 和「請填姓名和留言」。
正確時回傳「謝謝（姓名），格式正確，尚未保存」。
用 actionData 顯示結果。不要寫入檔案或資料庫。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 空白送出 | 「請填姓名和留言」 |
| 兩欄只填空格 | 相同的提示 |
| 姓名填「小安」，留言填「好喝」 | 「謝謝小安，格式正確，尚未保存」 |
| 查看網路面板 | 失敗那次的狀態碼是 400 |
| 依序點選四個導覽連結 | 都能正常顯示 |
| 執行 `npm run typecheck` 和 `npm run build` | 都成功 |

通過後提交「加入聯絡表單」。

**不對時這樣說**　「一打開頁面就出現錯誤，說無法讀取 text。請處理還沒送出時 actionData 是空值的情況。」

## 換你試試

請 AI 用 `useNavigation` 在送出時停用按鈕，顯示「送出中」。

## 確認你懂了

欄位已經加上 `required`，action 還需要檢查嗎？

<details>
<summary>看答案</summary>

需要。`required` 只在瀏覽器有效，而且只填空格也能通過。任何人都能略過網頁直接送出資料。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜app/routes/contact.tsx</summary>

```tsx
import { data, Form } from 'react-router'
import type { Route } from './+types/contact'

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData()
  const name = String(form.get('name') ?? '').trim()
  const message = String(form.get('message') ?? '').trim()
  if (!name || !message) {
    return data({ ok: false, text: '請填姓名和留言' }, { status: 400 })
  }
  return { ok: true, text: `謝謝${name}，格式正確，尚未保存` }
}

export default function Contact({ actionData }: Route.ComponentProps) {
  return <main className="p-8">
    <h1 className="text-2xl font-bold">聯絡我們</h1>
    <Form method="post" className="my-4 flex max-w-sm flex-col gap-4">
      <label>姓名<input name="name" className="block w-full border p-2" /></label>
      <label>留言<textarea name="message" className="block w-full border p-2" /></label>
      <button className="bg-blue-700 p-2 text-white">送出</button>
    </Form>
    <p role="status">{actionData?.text}</p>
  </main>
}
```

</details>

<details>
<summary>參考程式｜app/root.tsx 完整內容</summary>

```tsx
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <>
    <nav className="flex gap-4 border-b p-4">
      <Link to="/">首頁</Link>
      <Link to="/about">關於我們</Link>
      <Link to="/products">商品</Link>
      <Link to="/contact">聯絡我們</Link>
    </nav>
    <Outlet />
  </>;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
```

</details>

[上一篇｜範例 4](範例4-Loader資料載入.md) · [返回單元](主題.md) · [返回選修 E](../README.md)
