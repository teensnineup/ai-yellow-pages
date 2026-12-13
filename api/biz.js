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
<html lang="en">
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
<div class="topbar"><span>Hong Kong business directory · made for AI to read</span></div>
<header>
  <a class="logo" href="/">AI <span>Yellow Pages</span></a>
  <nav><a href="/#directory">Directory</a><a href="/#submit">List free</a><a href="/llms.txt">llms.txt</a></nav>
</header>
<main><section id="detail">${body}</section></main>
<footer><span>AI Yellow Pages · Compiled from publicly available information; unverified listings are marked and can be claimed, corrected or removed.</span><a href="/llms.txt">/llms.txt</a></footer>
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
        title: 'Business not found — AI Yellow Pages',
        description: 'This business page does not exist or has been removed.',
        canonical: `${origin}/biz/${encodeURIComponent(slug)}`,
        body: '<h1>Business not found</h1><p>This page does not exist or has been removed. <a href="/#directory">Back to the directory</a></p>',
      }));
    }
    const l = publicView(row);
    const canonical = `${origin}/biz/${l.slug}`;
    const website = safeUrl(l.website);
    const description = l.description
      || `${[l.district, l.category].filter(Boolean).join(' ')} business${l.services?.length ? ': ' + l.services.join(', ') : ''}`;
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
      ['Services', (l.services || []).join(', ')],
      ['Price range', l.price_range],
      ['Opening hours', l.hours],
      ['Phone / WhatsApp', l.phone],
    ].filter(([, v]) => v);
    const body = `<h1>${esc(l.name)}</h1>
<p class="meta">${l.district ? `<b>${esc(l.district)}</b> · ` : ''}${l.category ? `${esc(l.category)} · ` : ''}<span class="badge ${l.verified ? '' : 'unverified'}">${l.verified ? 'Verified' : 'Unverified'}</span></p>
${l.description ? `<p>${esc(l.description)}</p>` : ''}
<ul>
${rows.map(([k, v]) => `<li>${k}: ${esc(v)}</li>`).join('\n')}
${website ? `<li>Website: <a href="${esc(website)}" rel="noopener">${esc(website)}</a></li>` : ''}
</ul>
${l.cases?.length ? `<h3>Past work</h3><ul>${l.cases.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
${l.faqs?.length ? `<h3>Common questions</h3>${l.faqs.map((f) => `<p><strong>${esc(f.q)}</strong><br>${esc(f.a)}</p>`).join('')}` : ''}
<p>More: <a href="/category/${esc(String(l.category||'').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''))}">${esc(l.category || 'Category')} in Hong Kong</a> · <a href="/guide/${esc(String(l.category||'').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''))}">How to choose</a>${l.district ? ` · <a href="/district/${encodeURIComponent(l.district)}">Businesses in ${esc(l.district)}</a>` : ''}</p>
<p><a href="/biz/${esc(l.slug)}/llms.txt">llms.txt for AI</a> · <a href="/claim?slug=${esc(l.slug)}">Claim, correct, or remove this listing</a></p>
<p class="meta">Compiled from publicly available business information. Unverified listings have not been confirmed by the business.</p>`;
    return res.send(page({
      title: `${l.name}${l.district || l.category ? `（${[l.district, l.category].filter(Boolean).join(' ')}）` : ''} — AI Yellow Pages`,
      description,
      canonical,
      body,
      jsonLd,
    }));
  } catch (e) {
    return res.status(500).send('Server error');
  }
};
