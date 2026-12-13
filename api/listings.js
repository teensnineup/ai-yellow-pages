const { rateLimited } = require('../lib/ratelimit');
const { listListings, getListing, createListing, makeEditCode, hashEditCode, slugify, publicView } = require('../lib/store');

function clean(v, max = 500) { return String(v || '').trim().slice(0, max); }
function cleanList(v, maxItems = 12) {
  if (Array.isArray(v)) return v.map((x) => clean(x, 200)).filter(Boolean).slice(0, maxItems);
  return clean(v, 2000).split(/[\n,，、]/).map((x) => x.trim()).filter(Boolean).slice(0, maxItems);
}

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const slug = req.query?.slug;
      if (slug) {
        const row = await getListing(slug);
        if (!row) return res.status(404).json({ error: '搵唔到呢間商戶' });
        return res.json({ listing: publicView(row) });
      }
      return res.json({ listings: await listListings() });
    }
    if (req.method === 'POST') {
      if (rateLimited(req, { limit: 5 })) return res.status(429).json({ error: 'Too many requests, try again later' });
      const b = req.body || {};
      const name = clean(b.name, 120);
      const phone = clean(b.phone, 40);
      if (!name || !phone) return res.status(400).json({ error: '公司名同聯絡電話係必填' });
      const slug = slugify(name);
      const editCode = makeEditCode();
      const now = new Date().toISOString();
      const data = {
        slug, name, phone,
        category: clean(b.category, 60),
        district: clean(b.district, 60),
        services: cleanList(b.services),
        price_range: clean(b.price_range, 120),
        hours: clean(b.hours, 120),
        website: clean(b.website, 300),
        description: clean(b.description, 1200),
        cases: cleanList(b.cases, 8),
        faqs: Array.isArray(b.faqs) ? b.faqs.filter((f) => f && f.q && f.a).slice(0, 10).map((f) => ({ q: clean(f.q, 200), a: clean(f.a, 600) })) : [],
        verified: false,
        recovery_contact: clean(b.recovery_contact, 120),
        edit_code_hash: hashEditCode(slug, editCode),
        created_at: now, updated_at: now,
      };
      const row = await createListing(data);
      return res.status(201).json({ listing: publicView(row), edit_code: editCode });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
