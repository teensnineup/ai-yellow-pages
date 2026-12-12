-- AI 黃頁 listings 資料表
-- 喺 Supabase SQL Editor 執行。API 用 service role key 存取，前端唔直接連資料庫。
create table if not exists public.listings (
  slug text primary key,
  name text not null,
  category text default '',
  district text default '',
  services jsonb default '[]'::jsonb,
  price_range text default '',
  hours text default '',
  phone text not null,
  website text default '',
  description text default '',
  cases jsonb default '[]'::jsonb,
  faqs jsonb default '[]'::jsonb,
  verified boolean default false,
  recovery_contact text default '',
  edit_code_hash text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.listings enable row level security;
-- 唔開任何 public policy：只有 server 端 service role 可以讀寫。
