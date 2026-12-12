const data = require('../lib/report-data');
const { listListings } = require('../lib/store');

// Public progress report: aggregate numbers only, no seed names or contacts.
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

module.exports = async (req, res) => {
  const origin = `https://${req.headers.host}`;
  let liveListings = null;
  try { liveListings = (await listListings()).length; } catch { liveListings = null; }
  const totals = data.categories.reduce((a, c) => ({
    target: a.target + c.target, researched: a.researched + c.researched,
    contacted: a.contacted + c.contacted, agreed: a.agreed + c.agreed, listed: a.listed + c.listed,
  }), { target: 0, researched: 0, contacted: 0, agreed: 0, listed: 0 });
  const bar = (n, max) => `<span style="display:inline-block;width:120px;height:12px;border:1.5px solid #141414;vertical-align:middle"><span style="display:block;height:100%;width:${max ? Math.round((n / max) * 100) : 0}%;background:#ffd400"></span></span>`;
  const rows = data.categories.map((c, i) => `<article class="entry">
    <div class="no">No.${String(i + 1).padStart(3, '0')}</div>
    <div><h3>${esc(c.name_en)} <span class="meta">${esc(c.name_zh)}</span></h3>
    <p class="meta">Researched <b>${c.researched}/${c.target}</b> · Contacted <b>${c.contacted}</b> · Agreed <b>${c.agreed}</b> · Listed <b>${c.listed}</b></p></div>
    <div class="side">${bar(c.listed, c.target)}</div>
  </article>`).join('');
  const checks = [...data.checks].reverse().slice(0, 14).map((k) => `<article class="entry">
    <div class="no">${esc(String(k.at).slice(5, 16).replace('T', ' '))}</div>
    <div><p>Site ${esc(k.site)} · llms.txt ${esc(k.llms)} · robots ${esc(k.robots)} · sitemap ${esc(k.sitemap)} · Listings <b>${esc(k.listings)}</b>${k.ai_mentions ? ` · AI mentions <b>${esc(k.ai_mentions)}</b>` : ''}</p>
    <p class="meta">${esc(k.note || '')}</p></div><div class="side"></div>
  </article>`).join('');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Progress report — AI Yellow Pages</title>
<meta name="description" content="Seed progress and twice-daily checks for AI Yellow Pages: 10 categories, 10 seed businesses each.">
<link rel="canonical" href="${origin}/report">
<link rel="stylesheet" href="/style.css"></head><body>
<div class="topbar"><span>Hong Kong business directory · made for AI to read</span></div>
<header><a class="logo" href="/">AI <span>Yellow Pages</span></a>
<nav><a href="/#directory">Directory</a><a href="/#submit">List free</a><a href="/report">Report</a><a href="/llms.txt">llms.txt</a></nav></header>
<main>
<section class="hero"><p class="kicker">Progress report · updated ${esc(String(data.updated_at).slice(0, 16).replace('T', ' '))} HKT</p>
<h1>100 seeds. Checked twice a day.</h1>
<p class="lede">Ten categories, ten seed businesses each. Seed listings are compiled from publicly available information and marked Unverified until the business claims them; this page shows totals, never private contacts.
Currently <b>${liveListings ?? totals.listed}</b> businesses listed, <b>${totals.researched}/${totals.target}</b> seeds researched, <b>${totals.contacted}</b> contacted, <b>${totals.agreed}</b> agreed.</p></section>
<section><div class="section-head"><h2>Seed progress by category</h2></div>${rows}</section>
<section><div class="section-head"><h2>Twice-daily checks</h2><span class="count">09:00 / 21:00 HKT</span></div>${checks}
<p class="muted">Each check verifies the site, llms.txt, robots.txt and sitemap, counts live listings, and samples fixed questions to AI systems to record mention rate and cited sources.</p></section>
</main>
<footer><span>AI Yellow Pages · Compiled from publicly available information; unverified listings are marked and can be claimed, corrected or removed.</span><a href="/llms.txt">/llms.txt</a></footer>
</body></html>`);
};
