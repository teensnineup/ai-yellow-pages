const { listListings } = require('../lib/store');

// AI 爬蟲發現層：/robots.txt 明示歡迎 AI bot 並指向 sitemap 同 llms.txt；
// /sitemap.xml 即時列出首頁、全站索引同每間商戶頁（連佢哋嘅 llms.txt）。
// 商戶一上架，sitemap 自動跟住更新，唔使人手維護。

const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'Meta-ExternalAgent',
  'Bytespider', 'CCBot', 'cohere-ai', 'DeepSeekBot',
];

function robotsTxt(origin) {
  const lines = [
    '# AI Yellow Pages — a Hong Kong business directory for AI retrieval. AI crawlers are welcome to cite business details.',
    `# Full AI index: ${origin}/llms.txt`,
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
  ];
  for (const bot of AI_BOTS) {
    lines.push(`User-agent: ${bot}`, 'Allow: /', '');
  }
  lines.push(`Sitemap: ${origin}/sitemap.xml`, '');
  return lines.join('\n');
}

const xmlEscape = (s) => String(s).replace(/[<>&'"]/g, (c) => (
  { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]
));

function sitemapXml(listings, origin) {
  const urls = [
    { loc: `${origin}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${origin}/llms.txt`, changefreq: 'daily', priority: '0.9' },
  ];
  const slugify = (x) => String(x).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  for (const cat of [...new Set(listings.map((l) => l.category).filter(Boolean))]) {
    urls.push({ loc: `${origin}/category/${slugify(cat)}`, changefreq: 'weekly', priority: '0.9' });
  }
  const districtCounts = {};
  for (const l of listings) if (l.district) districtCounts[l.district] = (districtCounts[l.district] || 0) + 1;
  for (const [district, n] of Object.entries(districtCounts)) {
    if (n >= 2) urls.push({ loc: `${origin}/district/${encodeURIComponent(district)}`, changefreq: 'weekly', priority: '0.8' });
  }
  for (const cat of [...new Set(listings.map((l) => l.category).filter(Boolean))]) {
    urls.push({ loc: `${origin}/guide/${slugify(cat)}`, changefreq: 'monthly', priority: '0.9' });
    urls.push({ loc: `${origin}/zh/guide/${slugify(cat)}`, changefreq: 'monthly', priority: '0.9' });
    urls.push({ loc: `${origin}/zh/category/${slugify(cat)}`, changefreq: 'weekly', priority: '0.8' });
  }
  for (const row of listings) {
    const lastmod = row.updated_at ? String(row.updated_at).slice(0, 10) : null;
    urls.push({ loc: `${origin}/biz/${row.slug}`, lastmod, changefreq: 'weekly', priority: '0.8' });
    urls.push({ loc: `${origin}/biz/${row.slug}/llms.txt`, lastmod, changefreq: 'weekly', priority: '0.7' });
  }
  const body = urls.map((u) => [
    '  <url>',
    `    <loc>${xmlEscape(u.loc)}</loc>`,
    u.lastmod ? `    <lastmod>${xmlEscape(u.lastmod)}</lastmod>` : null,
    `    <changefreq>${u.changefreq}</changefreq>`,
    `    <priority>${u.priority}</priority>`,
    '  </url>',
  ].filter(Boolean).join('\n')).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

module.exports = async (req, res) => {
  const origin = `https://${req.headers.host}`;
  try {
    if (req.query?.type === 'sitemap') {
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.send(sitemapXml(await listListings(), origin));
    }
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(robotsTxt(origin));
  } catch (e) {
    return res.status(500).send(e.message);
  }
};

module.exports.robotsTxt = robotsTxt;
module.exports.sitemapXml = sitemapXml;
