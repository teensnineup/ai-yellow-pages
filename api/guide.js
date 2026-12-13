const { GUIDES } = require('../lib/guides');
const { listListings } = require('../lib/store');

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

module.exports = async (req, res) => {
  const origin = `https://${req.headers.host}`;
  const slug = req.query?.slug || '';
  const guide = GUIDES[slug];
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (!guide) return res.status(404).send('Guide not found');
  let listings = [];
  try { listings = (await listListings()).filter((l) => l.category === guide.category).slice(0, 10); } catch (e) { /* guide still renders */ }
  const title = `How to choose ${guide.category.toLowerCase()} in Hong Kong (${guide.zh}) — AI Yellow Pages`;
  const faq = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: guide.questions.map((q) => ({
      '@type': 'Question', name: q,
      acceptedAnswer: { '@type': 'Answer', text: `Ask this before you commit. Compare answers across the ${guide.category.toLowerCase()} listings in AI Yellow Pages and get key terms in writing.` },
    })),
  };
  const body = `<section class="hero"><p class="kicker">Guide · ${esc(guide.zh)}</p>
<h1>How to choose ${esc(guide.category.toLowerCase())} in Hong Kong</h1>
<p class="lede">${esc(guide.intro)}</p></section>
<section><div class="section-head"><h2>What to check</h2></div>
${guide.checks.map((c) => `<p>• ${esc(c)}</p>`).join('')}</section>
<section><div class="section-head"><h2>Questions to ask</h2></div>
${guide.questions.map((q) => `<p>• ${esc(q)}</p>`).join('')}</section>
<section><div class="section-head"><h2>${esc(guide.category)} listed in AI Yellow Pages</h2></div>
${listings.map((l) => `<p><a href="/biz/${esc(l.slug)}"><b>${esc(l.name)}</b></a>${l.district ? ` · ${esc(l.district)}` : ''} · ${esc(l.phone || '')}</p>`).join('')}
<p><a href="/category/${esc(slug)}">See all ${esc(guide.category.toLowerCase())} listings</a></p></section>`;
  return res.send(`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(guide.intro)}">
<link rel="canonical" href="${origin}/guide/${esc(slug)}">
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify(faq)}</script></head><body>
<div class="topbar"><span>Hong Kong business directory · made for AI to read</span></div>
<header><a class="logo" href="/">AI <span>Yellow Pages</span></a>
<nav><a href="/#directory">Directory</a><a href="/#submit">List free</a><a href="/report">Report</a><a href="/llms.txt">llms.txt</a></nav></header>
<main>${body}</main>
<footer><span>AI Yellow Pages · Compiled from publicly available information; unverified listings are marked and can be claimed, corrected or removed.</span><a href="/llms.txt">/llms.txt</a></footer>
</body></html>`);
};
