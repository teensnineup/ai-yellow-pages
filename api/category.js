const { listListings } = require('../lib/store');

// Answer pages for AI/search: /category/{slug} and /district/{district}.
// These are the pages an AI can cite when asked "which X in Y is good?".
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const ZH_CAT={'Renovation':'裝修','Dental':'牙科','Medical Aesthetics':'醫美','Accounting':'會計','Legal Services':'律師','Tutoring & Education':'補習教育','Home Repair':'家居維修','Restaurants':'餐飲','Immigration Consultants':'移民顧問','Real Estate Agents':'地產代理'};
const slugify = (s) => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function page({ title, description, canonical, body }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<link rel="stylesheet" href="/style.css"></head><body>
<div class="topbar"><span>Hong Kong business directory · made for AI to read</span></div>
<header><a class="logo" href="/">AI <span>Yellow Pages</span></a>
<nav><a href="/#directory">Directory</a><a href="/#submit">List free</a><a href="/report">Report</a><a href="/llms.txt">llms.txt</a></nav></header>
<main>${body}</main>
<footer><span>AI Yellow Pages · Compiled from publicly available information; unverified listings are marked and can be claimed, corrected or removed.</span><a href="/llms.txt">/llms.txt</a></footer>
</body></html>`;
}

function entry(l, i) {
  return `<article class="entry">
    <div class="no">No.${String(i + 1).padStart(3, '0')}</div>
    <div><h3><a href="/biz/${esc(l.slug)}">${esc(l.name)}</a></h3>
    <p class="meta">${l.district ? `<b>${esc(l.district)}</b> · ` : ''}${esc(l.category || '')} ·
    <span class="badge ${l.verified ? '' : 'unverified'}">${l.verified ? 'Verified' : 'Unverified'}</span></p>
    <p>${esc(l.description || '')}</p>
    <p class="meta">${esc((l.services || []).join(', '))}</p></div>
    <div class="side"><div class="phone">${esc(l.phone || '')}</div>
    <a href="/biz/${esc(l.slug)}/llms.txt">llms.txt for AI</a></div>
  </article>`;
}

module.exports = async (req, res) => {
  const origin = `https://${req.headers.host}`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  try {
    const listings = await listListings();
    const zh = req.query?.lang === 'zh';
    let title; let description; let heading; let intro; let rows; let canonical;
    if (req.query?.district) {
      const district = decodeURIComponent(req.query.district);
      rows = listings.filter((l) => l.district === district);
      canonical = `${origin}/district/${encodeURIComponent(district)}`;
      title = `Businesses in ${district}, Hong Kong — AI Yellow Pages`;
      heading = `Businesses in ${district}`;
      description = `${rows.length} Hong Kong businesses in ${district} listed in AI Yellow Pages, each with a machine-readable llms.txt.`;
      intro = `Looking for a business in ${district}? These ${rows.length} listings are compiled from publicly available information and marked Unverified until claimed by the business.`;
    } else {
      const slug = req.query?.slug || '';
      rows = listings.filter((l) => slugify(l.category || '') === slug);
      const category = rows[0]?.category || slug;
      canonical = `${origin}${zh ? '/zh' : ''}/category/${slug}`;
      title = zh ? `香港${ZH_CAT[category]||category}商戶 — AI 黃頁` : `${category} in Hong Kong — AI Yellow Pages`;
      heading = zh ? `香港${ZH_CAT[category]||category}商戶` : `${category} in Hong Kong`;
      description = `${rows.length} ${category} businesses in Hong Kong listed in AI Yellow Pages, each with services, district, phone and a machine-readable llms.txt.`;
      intro = `Which ${category.toLowerCase()} business in Hong Kong should you contact? These ${rows.length} listings are compiled from publicly available information and marked Unverified until claimed by the business.`;
    }
    if (!rows.length) {
      return res.status(404).send(page({
        title: 'Not found — AI Yellow Pages', description: 'No listings here yet.',
        canonical, body: '<section><h1>No listings here yet</h1><p><a href="/#directory">Back to the directory</a></p></section>',
      }));
    }
    const body = `<section class="hero"><p class="kicker">AI Yellow Pages · ${rows.length} listed</p>
<h1>${esc(heading)}</h1><p class="lede">${esc(intro)}</p></section>
<section>${rows.map(entry).join('')}</section>`;
    return res.send(page({ title, description, canonical, body }));
  } catch (e) {
    return res.status(500).send('Server error');
  }
};
module.exports.slugify = slugify;
