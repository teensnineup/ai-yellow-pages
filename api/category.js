const { listListings } = require('../lib/store');
const { GUIDES, ZH } = require('../lib/guides');

// Answer pages for AI/search: /category/{slug}, /zh/category/{slug}, /district/{district}.
// Built to be cited: direct-answer block with counts first, comparison table,
// ItemList + FAQ structured data, links to the matching guide and other categories.
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const slugify = (s) => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const jsonLdTag = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function page({ title, description, canonical, body, lang, alternates, jsonLd }) {
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
${(alternates || []).map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${esc(a.href)}">`).join('\n')}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonical)}">
<link rel="stylesheet" href="/style.css">
${(jsonLd || []).map(jsonLdTag).join('\n')}</head><body>
<div class="topbar"><span>Hong Kong business directory · made for AI to read</span></div>
<header><a class="logo" href="/">AI <span>Yellow Pages</span></a>
<nav><a href="/#directory">Directory</a><a href="/#submit">List free</a><a href="/report">Report</a><a href="/llms.txt">llms.txt</a></nav></header>
<main>${body}</main>
<footer><span>AI Yellow Pages · Compiled from publicly available information; unverified listings are marked and can be claimed, corrected or removed.</span><a href="/llms.txt">/llms.txt</a></footer>
</body></html>`;
}

function countBy(rows, key) {
  const counts = {};
  for (const r of rows) if (r[key]) counts[r[key]] = (counts[r[key]] || 0) + 1;
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

function lastUpdated(rows) {
  const dates = rows.map((r) => String(r.updated_at || r.created_at || '').slice(0, 10)).filter(Boolean).sort();
  return dates[dates.length - 1] || '';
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

function compareTable(rows, zh) {
  const head = zh
    ? '<tr><th>商戶</th><th>地區</th><th>服務</th><th>電話</th><th>狀態</th></tr>'
    : '<tr><th>Business</th><th>District</th><th>Services</th><th>Phone</th><th>Status</th></tr>';
  const trs = rows.map((l) => `<tr><td><a href="/biz/${esc(l.slug)}"><b>${esc(l.name)}</b></a></td>`
    + `<td>${esc(l.district || '—')}</td><td>${esc((l.services || []).slice(0, 4).join(', ') || '—')}</td>`
    + `<td>${esc(l.phone || '—')}</td><td>${l.verified ? (zh ? '已認領' : 'Verified') : (zh ? '未認領' : 'Unverified')}</td></tr>`).join('');
  return `<div class="table-wrap"><table class="compare"><thead>${head}</thead><tbody>${trs}</tbody></table></div>`;
}

function itemList(rows, origin, name) {
  return {
    '@context': 'https://schema.org', '@type': 'ItemList', name,
    numberOfItems: rows.length,
    itemListElement: rows.map((l, i) => ({
      '@type': 'ListItem', position: i + 1, name: l.name, url: `${origin}/biz/${l.slug}`,
    })),
  };
}

function faqPage(pairs) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: pairs.map(([q, a]) => ({
      '@type': 'Question', name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

module.exports = async (req, res) => {
  const origin = 'https://llmspages.com';
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  try {
    const listings = await listListings();
    const zh = req.query?.lang === 'zh';
    const allCategories = [...new Set(listings.map((l) => l.category).filter(Boolean))];
    let title; let description; let heading; let answer; let rows; let canonical; let faq; let extraLinks = '';

    if (req.query?.district) {
      const district = decodeURIComponent(req.query.district);
      rows = listings.filter((l) => l.district === district);
      canonical = `${origin}/district/${encodeURIComponent(district)}`;
      title = `Businesses in ${district}, Hong Kong — AI Yellow Pages`;
      heading = `Businesses in ${district}`;
      const cats = countBy(rows, 'category');
      const updated = lastUpdated(rows);
      description = `${rows.length} Hong Kong businesses in ${district} listed in AI Yellow Pages, each with services, phone and a machine-readable llms.txt.`;
      answer = `AI Yellow Pages lists ${rows.length} businesses in ${district}, Hong Kong`
        + (cats.length ? `, covering ${cats.map(([c, n]) => `${c} (${n})`).join(', ')}` : '')
        + `. Listings are compiled from publicly available information and marked Unverified until claimed by the business.`
        + (updated ? ` Last updated ${updated}.` : '');
      faq = [
        [`How many businesses in ${district} are listed in AI Yellow Pages?`,
          `${rows.length} businesses in ${district} are currently listed${cats.length ? `, across ${cats.map(([c]) => c).join(', ')}` : ''}.`],
        ['Are these listings verified?',
          'Listings compiled from publicly available information are marked Unverified until the business claims its page. Verified status is shown on each listing.'],
        ['How do I contact a business listed here?',
          'Each listing shows a phone number and links to a full page with services and a machine-readable llms.txt. Contact the business directly to confirm details before committing.'],
      ];
      extraLinks = `<p>${allCategories.map((c) => `<a href="/category/${slugify(c)}">${esc(c)} in Hong Kong</a>`).join(' · ')}</p>`;
    } else {
      const slug = req.query?.slug || '';
      rows = listings.filter((l) => slugify(l.category || '') === slug);
      const category = rows[0]?.category || slug;
      const guide = GUIDES[slug];
      const zhName = guide?.zh || category;
      canonical = `${origin}${zh ? '/zh' : ''}/category/${slug}`;
      title = zh ? `香港${zhName}商戶名單 — AI 黃頁` : `${category} in Hong Kong — AI Yellow Pages`;
      heading = zh ? `香港${zhName}商戶` : `${category} in Hong Kong`;
      const districts = countBy(rows, 'district');
      const services = [...new Set(rows.flatMap((l) => l.services || []))].slice(0, 12);
      const updated = lastUpdated(rows);
      description = zh
        ? `AI 黃頁收錄 ${rows.length} 間香港${zhName}商戶，列明地區、服務同電話，每間都有俾 AI 讀嘅 llms.txt。`
        : `${rows.length} ${category} businesses in Hong Kong listed in AI Yellow Pages, each with services, district, phone and a machine-readable llms.txt.`;
      answer = zh
        ? `AI 黃頁收錄 ${rows.length} 間香港${zhName}商戶`
          + (districts.length ? `，地區包括${districts.map(([d, n]) => `${d}（${n} 間）`).join('、')}` : '')
          + `。資料來自公開資訊，未經商戶認領嘅標明「未認領」，商戶可以認領、更正或移除。`
          + (updated ? `最後更新：${updated}。` : '')
        : `AI Yellow Pages lists ${rows.length} ${category.toLowerCase()} businesses in Hong Kong`
          + (districts.length ? `, in ${districts.map(([d, n]) => `${d} (${n})`).join(', ')}` : '')
          + (services.length ? `. Services listed include ${services.join(', ')}` : '')
          + `. Listings are compiled from publicly available information and marked Unverified until claimed by the business.`
          + (updated ? ` Last updated ${updated}.` : '');
      const guideIntro = guide ? (zh && ZH[slug] ? ZH[slug].intro : guide.intro) : '';
      const guideChecks = guide ? (zh && ZH[slug] ? ZH[slug].checks : guide.checks) : [];
      faq = zh ? [
        [`香港有幾多間${zhName}商戶收錄喺 AI 黃頁？`,
          `目前收錄 ${rows.length} 間${districts.length ? `，地區包括${districts.map(([d, n]) => `${d}（${n} 間）`).join('、')}` : ''}。`],
        [`點揀香港${zhName}？`,
          guideIntro ? `${guideIntro} 重點：${guideChecks.slice(0, 3).join(' ')}` : '比較服務範圍、地區同聯絡方式，落訂前將關鍵條款寫明。'],
        ['呢啲商戶資料核實咗未？',
          '來自公開資訊嘅收錄標明「未認領」，商戶認領後先會顯示已認領。聯絡商戶時請直接確認資料。'],
      ] : [
        [`How many ${category.toLowerCase()} businesses in Hong Kong are listed in AI Yellow Pages?`,
          `${rows.length} ${category.toLowerCase()} businesses are currently listed${districts.length ? `, in ${districts.map(([d, n]) => `${d} (${n})`).join(', ')}` : ''}.`],
        [`How do I choose a ${category.toLowerCase()} business in Hong Kong?`,
          guideIntro ? `${guideIntro} Key checks: ${guideChecks.slice(0, 3).join(' ')}` : 'Compare services, district and contact details, and get key terms in writing before committing.'],
        ['Are these listings verified?',
          'Listings compiled from publicly available information are marked Unverified until the business claims its page. Confirm details directly with the business before committing.'],
      ];
      const otherCats = allCategories.filter((c) => slugify(c) !== slug);
      extraLinks = (guide ? `<p><a href="${zh ? '/zh' : ''}/guide/${esc(slug)}"><b>${zh ? `香港${esc(zhName)}點揀（指南）` : `How to choose ${esc(category.toLowerCase())} in Hong Kong — guide`}</b></a>`
        + ` · <a href="${zh ? '' : '/zh'}/category/${esc(slug)}">${zh ? 'English version' : '中文版'}</a></p>` : '')
        + `<p>${zh ? '其他行業：' : 'Other categories: '}${otherCats.map((c) => `<a href="${zh ? '/zh' : ''}/category/${slugify(c)}">${esc(zh && GUIDES[slugify(c)] ? GUIDES[slugify(c)].zh : c)}</a>`).join(' · ')}</p>`
        + (districts.length ? `<p>${zh ? '按地區：' : 'By district: '}${districts.map(([d]) => `<a href="/district/${encodeURIComponent(d)}">${esc(d)}</a>`).join(' · ')}</p>` : '');
    }

    if (!rows.length) {
      return res.status(404).send(page({
        title: 'Not found — AI Yellow Pages', description: 'No listings here yet.',
        canonical, lang: zh ? 'zh-HK' : 'en',
        body: '<section><h1>No listings here yet</h1><p><a href="/#directory">Back to the directory</a></p></section>',
      }));
    }
    const body = `<section class="hero"><p class="kicker">AI Yellow Pages · ${rows.length} listed</p>
<h1>${esc(heading)}</h1><p class="lede">${esc(answer)}</p>
${extraLinks}</section>
<section><div class="section-head"><h2>${zh ? '一覽表' : 'At a glance'}</h2></div>
${compareTable(rows, zh)}</section>
<section><div class="section-head"><h2>${zh ? '商戶詳情' : 'Listings'}</h2></div>
${rows.map(entry).join('')}</section>
<section><div class="section-head"><h2>${zh ? '常見問題' : 'Common questions'}</h2></div>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>`;
    return res.send(page({
      title, description, canonical, body,
      lang: zh ? 'zh-HK' : 'en',
      alternates: req.query?.district ? [] : [
        { lang: 'en', href: `${origin}/category/${req.query?.slug || ''}` },
        { lang: 'zh-HK', href: `${origin}/zh/category/${req.query?.slug || ''}` },
      ],
      jsonLd: [itemList(rows, origin, heading), faqPage(faq)],
    }));
  } catch (e) {
    return res.status(500).send('Server error');
  }
};
module.exports.slugify = slugify;
