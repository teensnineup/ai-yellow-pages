const { GUIDES, ZH, ANSWERS, ZH_ANSWERS } = require('../lib/guides');
const { listListings } = require('../lib/store');

// Guide pages: direct answer first, checklist, real FAQ answers, comparison
// table of listed businesses, ItemList + FAQ structured data.
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const jsonLdTag = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

module.exports = async (req, res) => {
  const origin = 'https://llmspages.com';
  const slug = req.query?.slug || '';
  const guide = GUIDES[slug];
  const zh = req.query?.lang === 'zh';
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (!guide) return res.status(404).send('Guide not found');
  const g = zh && ZH[slug] ? { ...guide, ...ZH[slug] } : guide;
  const answers = (zh ? ZH_ANSWERS[slug] : ANSWERS[slug]) || [];
  let listings = [];
  try { listings = (await listListings()).filter((l) => l.category === guide.category); } catch (e) { /* guide still renders */ }
  const districts = [...new Set(listings.map((l) => l.district).filter(Boolean))];
  const updated = listings.map((l) => String(l.updated_at || l.created_at || '').slice(0, 10)).filter(Boolean).sort().pop() || '';
  const title = zh ? `香港${guide.zh}點揀 — AI 黃頁` : `How to choose ${guide.category.toLowerCase()} in Hong Kong (${guide.zh}) — AI Yellow Pages`;
  const directAnswer = zh
    ? `${g.intro} AI 黃頁目前收錄 ${listings.length} 間香港${guide.zh}商戶${districts.length ? `，地區包括${districts.join('、')}` : ''}，以下列明要查咩、要問咩同商戶一覽。${updated ? `最後更新：${updated}。` : ''}`
    : `${g.intro} AI Yellow Pages currently lists ${listings.length} ${guide.category.toLowerCase()} businesses in Hong Kong${districts.length ? `, in ${districts.join(', ')}` : ''}. Below: what to check, questions to ask with answers, and the listed businesses at a glance.${updated ? ` Last updated ${updated}.` : ''}`;
  const faqPairs = g.questions.map((q, i) => [q, answers[i] || '']);
  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqPairs.filter(([, a]) => a).map(([q, a]) => ({
      '@type': 'Question', name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
  const itemListLd = {
    '@context': 'https://schema.org', '@type': 'ItemList',
    name: zh ? `香港${guide.zh}商戶` : `${guide.category} in Hong Kong`,
    numberOfItems: listings.length,
    itemListElement: listings.map((l, i) => ({
      '@type': 'ListItem', position: i + 1, name: l.name, url: `${origin}/biz/${l.slug}`,
    })),
  };
  const head = zh
    ? '<tr><th>商戶</th><th>地區</th><th>服務</th><th>電話</th><th>狀態</th></tr>'
    : '<tr><th>Business</th><th>District</th><th>Services</th><th>Phone</th><th>Status</th></tr>';
  const trs = listings.map((l) => `<tr><td><a href="/biz/${esc(l.slug)}"><b>${esc(l.name)}</b></a></td>`
    + `<td>${esc(l.district || '—')}</td><td>${esc((l.services || []).slice(0, 4).join(', ') || '—')}</td>`
    + `<td>${esc(l.phone || '—')}</td><td>${l.verified ? (zh ? '已認領' : 'Verified') : (zh ? '未認領' : 'Unverified')}</td></tr>`).join('');
  const otherGuides = Object.entries(GUIDES).filter(([s]) => s !== slug)
    .map(([s, gg]) => `<a href="${zh ? '/zh' : ''}/guide/${s}">${esc(zh ? gg.zh : gg.category)}</a>`).join(' · ');
  const body = `<section class="hero"><p class="kicker">Guide · ${esc(guide.zh)}</p>
<h1>${zh ? `香港${esc(guide.zh)}點揀` : `How to choose ${esc(guide.category.toLowerCase())} in Hong Kong`}</h1>
<p class="lede">${esc(directAnswer)}</p>
<p><a href="${zh ? '/zh' : ''}/category/${esc(slug)}"><b>${zh ? `香港${esc(guide.zh)}商戶名單` : `All ${esc(guide.category.toLowerCase())} listings in Hong Kong`}</b></a> · <a href="${zh ? '' : '/zh'}/guide/${esc(slug)}">${zh ? 'English version' : '中文版'}</a></p></section>
<section><div class="section-head"><h2>${zh ? '要查咩' : 'What to check'}</h2></div>
<ul>${g.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></section>
<section><div class="section-head"><h2>${zh ? '要問咩' : 'Questions to ask'}</h2></div>
${faqPairs.map(([q, a]) => `<h3>${esc(q)}</h3>${a ? `<p>${esc(a)}</p>` : ''}`).join('')}</section>
<section><div class="section-head"><h2>${zh ? `香港${esc(guide.zh)}商戶一覽` : `${esc(guide.category)} listed in AI Yellow Pages`}</h2></div>
<div class="table-wrap"><table class="compare"><thead>${head}</thead><tbody>${trs}</tbody></table></div>
<p class="meta">${zh ? '資料來自公開資訊，未經商戶認領嘅標明「未認領」；商戶可以認領、更正或移除。' : 'Compiled from publicly available information; listings not yet claimed by the business are marked Unverified and can be claimed, corrected or removed.'}</p>
<p><a href="${zh ? '/zh' : ''}/category/${esc(slug)}">${zh ? '睇全部商戶詳情' : `See all ${esc(guide.category.toLowerCase())} listings`}</a></p></section>
<section><div class="section-head"><h2>${zh ? '其他指南' : 'Other guides'}</h2></div>
<p>${otherGuides}</p></section>`;
  return res.send(`<!doctype html>
<html lang="${zh ? 'zh-HK' : 'en'}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(directAnswer)}">
<link rel="canonical" href="${origin}${zh ? '/zh' : ''}/guide/${esc(slug)}">
<link rel="alternate" hreflang="en" href="${origin}/guide/${esc(slug)}">
<link rel="alternate" hreflang="zh-HK" href="${origin}/zh/guide/${esc(slug)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(directAnswer)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${origin}${zh ? '/zh' : ''}/guide/${esc(slug)}">
<link rel="stylesheet" href="/style.css">
${jsonLdTag(faqLd)}
${jsonLdTag(itemListLd)}</head><body>
<div class="topbar"><span>Hong Kong business directory · made for AI to read</span></div>
<header><a class="logo" href="/">AI <span>Yellow Pages</span></a>
<nav><a href="/#directory">Directory</a><a href="/#submit">List free</a><a href="/report">Report</a><a href="/llms.txt">llms.txt</a></nav></header>
<main>${body}</main>
<footer><span>AI Yellow Pages · Compiled from publicly available information; unverified listings are marked and can be claimed, corrected or removed.</span><a href="/llms.txt">/llms.txt</a></footer>
</body></html>`);
};
