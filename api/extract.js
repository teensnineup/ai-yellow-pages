const { rateLimited } = require('../lib/ratelimit');
const dns = require('dns').promises;
const net = require('net');

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254);
  }
  const s = ip.toLowerCase();
  return s === '::1' || s.startsWith('fe80:') || s.startsWith('fc') || s.startsWith('fd');
}

async function fetchPublicText(rawUrl) {
  let url = new URL(rawUrl);
  for (let hop = 0; hop < 4; hop++) {
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error('只支援 http/https 網站');
    if (['localhost'].includes(url.hostname) || url.hostname.endsWith('.local')) throw new Error('唔可以抓取內部地址');
    const records = await dns.lookup(url.hostname, { all: true }).catch(() => []);
    if (records.some((r) => isPrivateIp(r.address))) throw new Error('唔可以抓取內部地址');
    const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(8000), headers: { 'User-Agent': 'AIYellowPagesBot/0.1' } });
    if ([301, 302, 303, 307, 308].includes(res.status)) {
      url = new URL(res.headers.get('location'), url);
      continue;
    }
    if (!res.ok) throw new Error(`網站回應 ${res.status}`);
    const html = (await res.text()).slice(0, 300000);
    return html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 9000);
  }
  throw new Error('網站跳轉太多');
}

async function deepseekExtract(input) {
  const res = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}` },
    body: JSON.stringify({
      model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: '你係香港商戶資料整理員。只可以根據用戶提供嘅資料填欄位，冇資料就留空字串或空陣列，唔好作。輸出 JSON，欄位：name, category, district, services(array), price_range, hours, phone, website, description, cases(array), faqs(array of {q,a})。用香港繁體中文。' },
        { role: 'user', content: input },
      ],
    }),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error(`DeepSeek ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = await res.json();
  return JSON.parse(data.choices[0].message.content);
}

function heuristicExtract({ name, phone, website, description }) {
  return {
    name: name || '', category: '', district: '', services: [],
    price_range: '', hours: '', phone: phone || '', website: website || '',
    description: String(description || '').slice(0, 1200), cases: [], faqs: [],
  };
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (rateLimited(req, { limit: 10 })) return res.status(429).json({ error: 'Too many requests, try again later' });
  try {
    const b = req.body || {};
    let siteText = '';
    let siteError = '';
    if (b.website) {
      try { siteText = await fetchPublicText(b.website); } catch (e) { siteError = e.message; }
    }
    const input = [
      `公司名：${b.name || ''}`,
      `聯絡電話：${b.phone || ''}`,
      `網站：${b.website || ''}`,
      `客戶口述／打字資料：${String(b.description || '').slice(0, 4000)}`,
      siteText ? `網站內容摘錄：${siteText}` : '',
    ].filter(Boolean).join('\n');
    if (process.env.DEEPSEEK_API_KEY) {
      const draft = await deepseekExtract(input);
      return res.json({ draft, source: 'deepseek', site_error: siteError || undefined });
    }
    return res.json({ draft: heuristicExtract(b), source: 'manual', note: '未填 DeepSeek API key，而家係手動模式：資料會原樣帶入預覽俾你修改。', site_error: siteError || undefined });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
