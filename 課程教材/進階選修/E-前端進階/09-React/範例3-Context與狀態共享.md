# 範例 3｜用 Context 分享全站設定

夜間模式的按鈕在頁首深處，整個網站卻都要知道目前的主題。一層一層傳遞，中間的元件會很困擾。

**開始前要有**　完成範例 4。

**本章位置**　`src/components/ThemeDemo.tsx`

## 你要懂的 20%

![Props 逐層傳遞，Context 直接取用](../../../共用資源/images/e-context.svg)

Context 像店內廣播：上層負責播放，任何一層都能直接聽到。使用時分成三步：

1. **建立**：`createContext`。
2. **提供**：用 Provider 包住需要的範圍。
3. **取用**：底層用 `useContext` 讀取。

適合主題、語言、登入者這類**很多地方都要用，而且不常改變**的資料。只傳一兩層時，Props 更清楚。

**看懂這幾行**

```tsx
const value = useContext(ThemeContext)
if (!value) throw new Error('useTheme 要放在 ThemeProvider 裡面')
```

- 沒有被 Provider 包住時，拿到的是空值。
- 直接說明原因，比之後出現看不懂的錯誤好。

## 交給 AI 的 80%

```text
新增 src/components/ThemeDemo.tsx 並顯示在 App：
用 createContext 建立主題，內容有 theme（light 或 dark）和 toggle。
ThemeProvider 負責保存狀態，useTheme 負責讀取，
沒有放在 Provider 裡面時要顯示清楚的錯誤。
結構是 ThemeProvider → Header → ThemeButton，
Header 不可以接收或傳遞任何主題相關的 Props。
按鈕顯示「目前：白天」或「目前：夜間」。
```

## 你來驗收

| 操作 | 應看到 |
| --- | --- |
| 按主題按鈕 | 在白天和夜間之間切換 |
| 查看 `Header` 的程式 | 沒有 `theme` 或 `toggle` |
| 把 `ThemeDemo` 裡的 `ThemeProvider` 暫時移除 | 顯示你寫的錯誤說明 |
| 復原後執行 `npm run build` | 成功 |

通過後提交「加入主題 Context」。

**不對時這樣說**　「Header 還是收到 theme 再傳給按鈕。請讓 ThemeButton 自己用 useTheme 讀取。」

## 換你試試

判斷下面的資料該用 Props 還是 Context：商品卡片的價格、目前登入者、搜尋欄的文字、網站語言。

<details>
<summary>核對想法</summary>

Props、Context、Props、Context。卡片和搜尋只有附近的元件需要，登入者和語言則到處都會用到。

</details>

## 確認你懂了

把所有狀態都放進 Context，就不用傳 Props 了，這樣好嗎？

<details>
<summary>看答案</summary>

不好。Context 改變時，所有取用它的元件都會重新繪製，也很難看出資料從哪裡來。只放真正需要全站共用的資料。

</details>

## 卡住時對照

先試著請 AI 修正，仍無法通過驗收再打開。

<details>
<summary>參考程式｜src/components/ThemeDemo.tsx</summary>

```tsx
import { createContext, useContext, useState, type ReactNode } from 'react'

type Theme = 'light' | 'dark'
type ThemeValue = { theme: Theme; toggle: () => void }

const ThemeContext = createContext<ThemeValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')
  const toggle = () => setTheme(t => t === 'light' ? 'dark' : 'light')
  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>
}

function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme 要放在 ThemeProvider 裡面')
  return value
}

function ThemeButton() {
  const { theme, toggle } = useTheme()
  return <button onClick={toggle}>目前：{theme === 'light' ? '白天' : '夜間'}</button>
}

// 中間這一層完全不需要知道主題。
function Header() {
  return <header><h2>晨光小店</h2><ThemeButton /></header>
}

export function ThemeDemo() {
  return <ThemeProvider><Header /></ThemeProvider>
}
```

</details>

[上一篇｜範例 4](範例4-自訂Hooks.md) · [返回單元](主題.md) · [下一篇｜範例 7](範例7-memo與列表效能.md)
