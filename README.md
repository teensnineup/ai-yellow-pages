# AI 黃頁（llms.txt 檢索黃頁）

俾 AI 檢索嘅香港商戶目錄。商戶免註冊上架：提供網站連結或口述／打字資料，
DeepSeek 整理成固定格式，預覽確認後生成黃頁頁面同 `llms.txt`，
並取得編輯密碼管理自己資料。

## 流程
1. 商戶填公司名、電話、網站連結、口述／打字介紹（免註冊）
2. `/api/extract` 抓取公開網站內容（SSRF 防護），DeepSeek 整理入固定欄位；冇 key 時行手動模式
3. 商戶預覽、修改、確認
4. `/api/listings` 上架，生成隨機編輯密碼（只顯示一次，後台存 hash）
5. 生成 `/biz/{slug}` 頁面、`/biz/{slug}/llms.txt`，全站索引 `/llms.txt` 自動更新
6. 商戶用 slug＋編輯密碼喺 `/api/edit` 修改資料

## 環境變數（喺 Vercel 設定，唔好寫入 code）
- `DEEPSEEK_API_KEY`：DeepSeek API key（Kst 手動填）
- `DEEPSEEK_MODEL`：可選，預設 `deepseek-chat`
- `SUPABASE_URL`：Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY`：Supabase service role key（只放 server 端）

冇 Supabase 變數時用記憶體模式（示範用，重啟會唔見資料）。
冇 DeepSeek key 時用手動模式，流程照行，資料原樣帶入預覽。

## 本地開發
```bash
npm run dev   # http://localhost:3000
npm test
```

## 資料庫
喺 Supabase SQL Editor 執行 `supabase/schema.sql`。
