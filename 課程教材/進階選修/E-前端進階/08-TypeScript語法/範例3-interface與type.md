# 範例 3｜interface 與 type

商品同時出現在清單、表單和購物車。規格只寫一次，才不會三個地方各自不同。

**開始前要有**　完成範例 2。

**本章位置**　`src/practice.ts`

## 你要懂的 20%

兩種寫法都能描述物件：

| 寫法 | 適合 |
| --- | --- |
| `interface` | 描述物件，可以用 `extends` 延伸 |
| `type` | 物件也行，另外能描述「幾個選項之一」 |

**描述物件時兩者幾乎相同，跟著專案原本的寫法就好。** 這份課程的作品使用 `type`。

**看懂這幾行**

```ts
type Category = '飲品' | '輕食'

interface Product {
  readonly id: number
  name: string
  category: Category
  note?: string
}

interface SaleProduct extends Product {
  salePrice: number
}
```

- `'飲品' | '輕食'` 表示只能是這兩個，打錯字會出現紅線。
- `readonly` 表示建立後不能更改。
- `extends` 表示「包含前面所有欄位，再加上新的」。

## 交給 AI 的 80%

```text
改寫 src/practice.ts，保留 export {}：
定義 Category 只能是飲品或輕食，定義 Product 包含
唯讀編號、品名、價格、分類，備註可省略。
用 extends 定義 SaleProduct，多一個特價。
建立各一件商品，寫一個函式同時能接收兩種商品並回傳說明文字。
最後用註解放三個錯誤：打錯分類、更改編號、少寫品名。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 執行練習 | 兩件商品都有說明文字 |
| 取消「打錯分類」的註解 | 紅線列出可以使用的值 |
| 取消「更改編號」的註解 | 紅線說明唯讀 |
| 取消「少寫品名」的註解 | 紅線指出缺少 `name` |
| 恢復後執行 `npm run check` | 沒有錯誤 |

**不對時這樣說**　「SaleProduct 重複寫了 Product 的所有欄位。請用 extends，只寫新增的欄位。」

## 換你試試

在 `Category` 加入 `'甜點'`。哪些地方需要修改？執行 `npm run check` 看看。

## 確認你懂了

函式要求 `Product`，為什麼可以傳入 `SaleProduct`？

<details>
<summary>看答案</summary>

TypeScript 看的是欄位。`SaleProduct` 具備 `Product` 需要的所有欄位，多出來的不影響使用。

</details>

## 對照程式

完整示範在 [03-interfaces.ts](tsx-cli/src/03-interfaces.ts)。

[上一篇｜範例 2](範例2-函式與型別.md) · [返回單元](主題.md) · [下一篇｜範例 4](範例4-陣列與泛型入門.md)
