const { rateLimited } = require('../lib/ratelimit');
const { getListing, updateListing, hashEditCode, publicView } = require('../lib/store');

function clean(v, max = 500) { return String(v || '').trim().slice(0, max); }
function cleanList(v, maxItems = 12) {
  if (Array.isArray(v)) return v.map((x) => clean(x, 200)).filter(Boolean).slice(0, maxItems);
  return clean(v, 2000).split(/[\n,，、]/).map((x) => x.trim()).filter(Boolean).slice(0, maxItems);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (rateLimited(req, { limit: 20 })) return res.status(429).json({ error: 'Too many requests, try again later' });
  try {
    const b = req.body || {};
    const slug = clean(b.slug, 120);
    const row = await getListing(slug);
    if (!row) return res.status(404).json({ error: '搵唔到呢間商戶' });
    if (!row.edit_code_hash || row.edit_code_hash !== hashEditCode(slug, b.edit_code || '')) {
      return res.status(401).json({ error: '編輯密碼唔啱' });
    }
    if (b.action === 'load') return res.json({ listing: publicView(row) });
    const patch = {
      name: clean(b.name, 120) || row.name,
      category: clean(b.category, 60),
      district: clean(b.district, 60),
      services: cleanList(b.services),
      price_range: clean(b.price_range, 120),
      hours: clean(b.hours, 120),
      phone: clean(b.phone, 40) || row.phone,
      website: clean(b.website, 300),
      description: clean(b.description, 1200),
      cases: cleanList(b.cases, 8),
    };
    const updated = await updateListing(slug, patch);
    return res.json({ listing: publicView(updated) });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
