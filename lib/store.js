const crypto = require('crypto');

// 資料層：有 Supabase 環境變數就用 Supabase REST，冇就用記憶體（本地／示範模式）。
// 注意：記憶體模式喺 Vercel 上重啟會唔見資料，只係俾未接資料庫前試流程。

const seed = [
  {
    slug: 'demo-shatin-renovation',
    name: '示範：沙田裝修公司',
    category: '裝修',
    district: '沙田',
    services: ['公屋翻新', '廚房翻新', '浴室防水'],
    price_range: 'HK$180,000–350,000',
    hours: '星期一至六 09:00–19:00',
    phone: '9123 4567',
    website: '',
    description: '呢個係示範 listing，俾你睇黃頁頁面同 llms.txt 嘅格式。正式商戶上架後會取代示範資料。',
    cases: ['第一城 400 呎單位全屋翻新，約 HK$260,000，10 星期完成'],
    faqs: [{ q: '400 呎單位裝修要幾耐？', a: '一般約 8–12 星期，視乎工程範圍。' }],
    verified: false,
    demo: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

let memory = global.__ayp_listings || (global.__ayp_listings = [...seed]);

function supabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

async function sb(path, options = {}) {
  const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(options.headers || {}),
    },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

function publicView(row) {
  if (!row) return null;
  const { edit_code_hash, recovery_contact, ...rest } = row;
  return rest;
}

async function listListings() {
  if (supabaseConfigured()) {
    const rows = await sb('listings?select=*&order=created_at.desc');
    return rows.map(publicView);
  }
  return memory.map(publicView);
}

async function getListing(slug) {
  if (supabaseConfigured()) {
    const rows = await sb(`listings?slug=eq.${encodeURIComponent(slug)}&select=*`);
    return rows[0] || null;
  }
  return memory.find((x) => x.slug === slug) || null;
}

async function createListing(data) {
  if (supabaseConfigured()) {
    const rows = await sb('listings', { method: 'POST', body: JSON.stringify(data) });
    return rows[0];
  }
  memory = [data, ...memory];
  global.__ayp_listings = memory;
  return data;
}

async function updateListing(slug, patch) {
  patch.updated_at = new Date().toISOString();
  if (supabaseConfigured()) {
    const rows = await sb(`listings?slug=eq.${encodeURIComponent(slug)}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    return rows[0] || null;
  }
  const i = memory.findIndex((x) => x.slug === slug);
  if (i < 0) return null;
  memory[i] = { ...memory[i], ...patch };
  return memory[i];
}

function makeEditCode() {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const pick = (n) => Array.from(crypto.randomBytes(n), (b) => alphabet[b % alphabet.length]).join('');
  return `HK-${pick(4)}-${pick(4)}`;
}

function hashEditCode(slug, code) {
  return crypto.createHash('sha256').update(`${slug}:${String(code).trim().toUpperCase()}`).digest('hex');
}

function slugify(name) {
  const base = String(name || 'business')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${base || 'business'}-${suffix}`;
}

module.exports = {
  listListings, getListing, createListing, updateListing,
  makeEditCode, hashEditCode, slugify, publicView, supabaseConfigured,
};
