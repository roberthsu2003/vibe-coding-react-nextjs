# 作品規格｜晨光小店

[課程首頁](../../README.md) · [教材導覽](../README.md)

你只需交付一套可操作的商品管理系統。保留前面的網站和報表供比較。每次換技術時，新資料夾與舊資料夾放在 shop 下同一層。教材內兩份 product-next 分別保存第 4、5 階段結果，你自己的工作區只需要一份。

## 商品與資料來源

以[共用資料檔](products.json)為準。價格以新臺幣整數計算，數量從零開始。庫存低於 5 才補貨。

| 編號 | 品名 | 價格 | 分類 | 庫存 | 介紹 |
| --- | --- | ---: | --- | ---: | --- |
| 1 | 美式咖啡 | 60 | 飲品 | 8 | 深焙無糖 |
| 2 | 拿鐵 | 85 | 飲品 | 3 | 鮮奶調和 |
| 3 | 紅茶 | 40 | 飲品 | 5 | 冷泡茶葉 |
| 4 | 三明治 | 75 | 輕食 | 2 | 每日現做 |

| 工作位置 | 新欄位及用途 | 驗收 |
| --- | --- | --- |
| product-web | `id` 識別碼、`name` 品名、`price` 單價、`category` 分類 | 搜尋與分類只影響顯示。美式兩杯加三明治一份為 195 元。 |
| product-node | `stock` 庫存 | 合計 18 件。低庫存為拿鐵、三明治。 |
| product-react | `description` 介紹 | 可新增、修改、刪除、搜尋，重新整理還原。 |
| product-next 第 4 階段 | 沿用六欄，公開型錄排除庫存 | 手機能分享詳細頁。管理表單拒絕負價，不保存資料。 |
| product-next 第 5 階段 | `owner_id` 擁有者、`is_published` 上架狀態、`created_at` 建立時間 | 重整後商品仍在。新商品預設為草稿。 |

## 最終權限驗收

測試對象為甲新增的冷萃。開兩個獨立瀏覽器登入甲、乙，再用未登入視窗作訪客。每次變更都重新整理。四筆展示資料無擁有者，請另建測試品。

| 動作 | 訪客 | 甲 | 乙 |
| --- | --- | --- | --- |
| 公開頁看上架品 | 可 | 可 | 可 |
| 管理頁看甲的草稿 | 導向登入 | 可 | 不可 |
| 建立自己的商品 | 不可 | 可 | 可 |
| 修改甲的商品 | 不可 | 可 | 不可 |
| 刪除甲的商品 | 不可 | 可 | 不可 |

1. 核對公開清單與詳細頁都僅顯示上架品，查詢只回傳編號、品名、價格、分類與介紹。
2. 在[多帳號測試](../05-Supabase與會員系統/5-17.md)驗證直接操作資料仍受限制。按鈕隱藏不足以證明安全。
3. 正式網站另測註冊信、登入、重新整理、登出、直接開啟管理頁及窄螢幕。用不存在的編號測試找不到商品。
4. 交付正式網址與版本位置。每項結果填一列，失敗要附上可重現的步驟。勿交密碼、登入憑證或環境設定檔。

| 版本與環境 | 身分 | 商品編號 | 操作 | 預期 | 實際 | 通過與否 |
| --- | --- | --- | --- | --- | --- | --- |
| 填入提交編號與網址 | 乙 | 填甲的編號 | 嘗試改價 | 影響零筆 | 待填 | 待測 |

> 此練習允許已驗證會員管理自己的商品。若商店要限制只有聘用的店員能發布，還需增加店員審核與授權政策。不要直接用來收集真實客戶資料。

## 人工智慧（AI）協作提示詞

將方括號換成目前練習的內容。送出前先用 Git 存檔，也不要放入密碼、金鑰或真實個資。

**請 AI 製作**

```text
現況：我在 [資料夾]，目前已有 [功能]。
目標：[要做出什麼]。
範圍：只修改 [檔案]，不要安裝其他套件，不要上傳或部署。
保留：[原本行為] 不能改變。
完成標準：[操作] 後應看到 [結果]，[邊界情況] 時應看到 [結果]。
完成後說明改了哪些檔案，以及我該先檢查哪裡。
```

**請 AI 修正**

```text
操作：[依序做了什麼]。
預期：[應看到什麼]。
實際：[看到什麼]。
錯誤訊息：[完整訊息、檔名和行號]。
請先說明原因和證據，再只修改造成問題的地方。
```

**請 AI 解說**

```text
請解釋 [檔案] 的這幾行，不要修改檔案。
我沒有程式背景，請用早餐店的例子說明資料從哪裡來、在哪裡改變、最後顯示在哪裡。
最後出一題檢查我是否理解。
```

## 圖解索引

| 單元 | 圖解 |
| --- | --- |
| 開始之前 | [需求與驗收](images/0.svg) · [20% 與 80% 分工](images/0-1-division.svg) · [相對路徑](images/0-3-path.svg) · [提示詞五個部分](images/0-5-prompt.svg) · [存檔與復原](images/0-7-git-loop.svg) |
| 第 1 階段 | [取得網頁](images/1-1-request.svg) · [HTML 結構](images/1-2-html.svg) · [盒模型](images/1-3-box-model.svg) · [響應式版面](images/1-4-responsive.svg) · [事件](images/1-6-event.svg) · [陣列與物件](images/1-7-data.svg) · [模組](images/1-9-modules.svg) · [點餐資料](images/1.svg) |
| 第 2 階段 | [執行環境](images/2-1-runtime.svg) · [npm](images/2-5-npm.svg) · [filter、map、reduce](images/2-8-array.svg) · [Git 四個位置](images/2-9-git-areas.svg) · [補貨](images/2.svg) |
| 第 3 階段 | [狀態與畫面](images/3.svg) · [Props](images/3-6-props.svg) · [State](images/3-7-state.svg) · [表單](images/3-10-form.svg) · [載入狀態](images/3-12-loading.svg) · [開發與建置](images/3-13-build.svg) |
| 第 4 階段 | [型錄與表單](images/4.svg) · [路由](images/4-3-routes.svg) · [共用版面](images/4-4-layout.svg) · [伺服器與瀏覽器](images/4-6-boundary.svg) · [Server Action](images/4-9-action.svg) · [部署](images/4-13-deploy.svg) |
| 第 5 階段 | [資料表](images/5-1-table.svg) · [驗證與授權](images/5-7-auth.svg) · [登入狀態](images/5-10-cookie.svg) · [RLS](images/5-12-rls.svg) · [上下架](images/5-16-publish.svg) · [資料權限](images/5.svg) |
| 選修總覽 | [六條路線](images/x-routes.svg) |
| 選修 A | [狀態碼](images/a-http-status.svg) · [圖片最佳化](images/a-image.svg) · [選擇儲存服務](images/a-storage-choice.svg) · [限流](images/a-rate-limit.svg) |
| 選修 B、C | [後端保管金鑰](images/b-bff.svg) · [開發代理](images/b-proxy.svg) · [金鑰外洩](images/c-key-leak.svg) · [審核 AI 草稿](images/c-draft-review.svg) |
| 選修 D | [圖片路徑與權限](images/d-photo-policy.svg) |
| 選修 E | [網址狀態](images/e-url-state.svg) · [TypeScript 轉換](images/e-tsc.svg) · [型別窄化](images/e-narrowing.svg) · [Ref 與 State](images/e-ref-state.svg) · [Context](images/e-context.svg) · [memo](images/e-memo.svg) · [loader 與 action](images/e-remix.svg) · [拆分打包](images/e-chunk.svg) |
| 選修 F | [邊界測試](images/f-boundary.svg) · [模擬回應](images/f-mock.svg) · [網站子路徑](images/f-pages-base.svg) |
