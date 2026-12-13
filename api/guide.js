const { GUIDES, ZH } = require('../lib/guides');
const { listListings } = require('../lib/store');

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

module.exports = async (req, res) => {
  const origin = `https://${req.headers.host}`;
  const slug = req.query?.slug || '';
  const guide = GUIDES[slug];
  const zh = req.query?.lang === 'zh';
  const g = zh && ZH[slug] ? { ...guide, ...ZH[slug] } : guide;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (!guide) return res.status(404).send('Guide not found');
  let listings = [];
  try { listings = (await listListings()).filter((l) => l.category === guide.category).slice(0, 10); } catch (e) { /* guide still renders */ }
  const title = zh ? `香港${guide.zh}點揀 — AI 黃頁` : `How to choose ${guide.category.toLowerCase()} in Hong Kong (${guide.zh}) — AI Yellow Pages`;
  const faq = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: g.questions.map((q) => ({
      '@type': 'Question', name: q,
      acceptedAnswer: { '@type': 'Answer', text: `Ask this before you commit. Compare answers across the ${guide.category.toLowerCase()} listings in AI Yellow Pages and get key terms in writing.` },
    })),
  };
  const body = `<section class="hero"><p class="kicker">Guide · ${esc(guide.zh)}</p>
<h1>${zh ? `香港${esc(guide.zh)}點揀` : `How to choose ${esc(guide.category.toLowerCase())} in Hong Kong`}</h1>
<p class="lede">${esc(g.intro)}</p></section>
<section><div class="section-head"><h2>${zh ? '要查咩' : 'What to check'}</h2></div>
${g.checks.map((c) => `<p>• ${esc(c)}</p>`).join('')}</section>
<section><div class="section-head"><h2>${zh ? '要問咩' : 'Questions to ask'}</h2></div>
${g.questions.map((q) => `<p>• ${esc(q)}</p>`).join('')}</section>
<section><div class="section-head"><h2>${esc(guide.category)} listed in AI Yellow Pages</h2></div>
${listings.map((l) => `<p><a href="/biz/${esc(l.slug)}"><b>${esc(l.name)}</b></a>${l.district ? ` · ${esc(l.district)}` : ''} · ${esc(l.phone || '')}</p>`).join('')}
<p><a href="/category/${esc(slug)}">See all ${esc(guide.category.toLowerCase())} listings</a></p></section>`;
  return res.send(`<!doctype html>
<html lang="${zh ? 'zh-HK' : 'en'}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(g.intro)}">
<link rel="canonical" href="${origin}${zh ? '/zh' : ''}/guide/${esc(slug)}">
<link rel="alternate" hreflang="en" href="${origin}/guide/${esc(slug)}">
<link rel="alternate" hreflang="zh-HK" href="${origin}/zh/guide/${esc(slug)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(g.intro)}">
<meta property="og:type" content="article">
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify(faq)}</script></head><body>
<div class="topbar"><span>Hong Kong business directory · made for AI to read</span></div>
<header><a class="logo" href="/">AI <span>Yellow Pages</span></a>
<nav><a href="/#directory">Directory</a><a href="/#submit">List free</a><a href="/report">Report</a><a href="/llms.txt">llms.txt</a></nav></header>
<main>${body}</main>
<footer><span>AI Yellow Pages · Compiled from publicly available information; unverified listings are marked and can be claimed, corrected or removed.</span><a href="/llms.txt">/llms.txt</a></footer>
</body></html>`);
};
