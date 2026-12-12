const { getListing, publicView } = require('../lib/store');

// 商戶頁 server-render：AI 爬蟲唔行 JS 都睇到完整資料同 JSON-LD。
// 之前 /biz/:slug 只係回首頁殼，內容靠前端 fetch 砌，爬蟲睇到嘅係空頁。

function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function safeUrl(v) {
  try {
    const u = new URL(String(v || ''));
    return ['http:', 'https:'].includes(u.protocol) ? u.href : '';
  } catch { return ''; }
}

function page({ title, description, canonical, body, jsonLd }) {
  return `<!doctype html>
<html lang="zh-Hant-HK">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonical)}">
<link rel="stylesheet" href="/style.css">
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<div class="topbar"><span>香港商戶目錄 · 俾 AI 睇嘅一本</span></div>
<header>
  <a class="logo" href="/">AI<span>黃頁</span></a>
  <nav><a href="/#directory">商戶目錄</a><a href="/#submit">免費上架</a><a href="/llms.txt">llms.txt</a></nav>
</header>
<main><section id="detail">${body}</section></main>
<footer><span>AI 黃頁 · 商戶資料由商戶提供，未驗證嘅會標明。</span><a href="/llms.txt">/llms.txt</a></footer>
</body>
</html>`;
}

module.exports = async (req, res) => {
  const origin = `https://${req.headers.host}`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  try {
    const slug = req.query?.slug || '';
    const row = await getListing(slug);
    if (!row) {
      return res.status(404).send(page({
        title: '搵唔到呢間商戶 — AI 黃頁',
        description: '呢個商戶頁面唔存在，或者已經下架。',
        canonical: `${origin}/biz/${encodeURIComponent(slug)}`,
        body: '<h1>搵唔到呢間商戶</h1><p>呢頁唔存在，或者已經下架。<a href="/#directory">返去商戶目錄</a></p>',
      }));
    }
    const l = publicView(row);
    const canonical = `${origin}/biz/${l.slug}`;
    const website = safeUrl(l.website);
    const description = l.description
      || `${l.district || ''}${l.category || ''}商戶${l.services?.length ? '：' + l.services.join('、') : ''}`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: l.name,
      telephone: l.phone || undefined,
      url: website || canonical,
      areaServed: l.district || undefined,
      openingHours: l.hours || undefined,
      description: l.description || undefined,
      priceRange: l.price_range || undefined,
      makesOffer: (l.services || []).map((s) => ({
        '@type': 'Offer', itemOffered: { '@type': 'Service', name: s },
      })),
    };
    const rows = [
      ['服務', (l.services || []).join('、')],
      ['價錢範圍', l.price_range],
      ['營業時間', l.hours],
      ['電話／WhatsApp', l.phone],
    ].filter(([, v]) => v);
    const body = `<h1>${esc(l.name)}</h1>
<p class="meta">${l.district ? `<b>${esc(l.district)}</b> · ` : ''}${l.category ? `${esc(l.category)} · ` : ''}<span class="badge ${l.verified ? '' : 'unverified'}">${l.verified ? '已驗證' : '未驗證'}</span></p>
${l.description ? `<p>${esc(l.description)}</p>` : ''}
<ul>
${rows.map(([k, v]) => `<li>${k}：${esc(v)}</li>`).join('\n')}
${website ? `<li>網站：<a href="${esc(website)}" rel="noopener">${esc(website)}</a></li>` : ''}
</ul>
${l.cases?.length ? `<h3>案例</h3><ul>${l.cases.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
${l.faqs?.length ? `<h3>常見問題</h3>${l.faqs.map((f) => `<p><strong>${esc(f.q)}</strong><br>${esc(f.a)}</p>`).join('')}` : ''}
<p><a href="/biz/${esc(l.slug)}/llms.txt">俾 AI 睇嘅資料（llms.txt）</a></p>`;
    return res.send(page({
      title: `${l.name}${l.district || l.category ? `（${[l.district, l.category].filter(Boolean).join(' ')}）` : ''} — AI 黃頁`,
      description,
      canonical,
      body,
      jsonLd,
    }));
  } catch (e) {
    return res.status(500).send('Server error');
  }
};
