const { rateLimited } = require('../lib/ratelimit');
// Claim / removal requests for listings created from public data.
// Stored privately in Supabase claim_requests; never shown publicly.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (rateLimited(req, { limit: 5 })) return res.status(429).json({ error: 'Too many requests, try again later' });
  const { slug, type, contact, message } = req.body || {};
  if (!slug || !['claim', 'removal', 'correction'].includes(type) || !contact) {
    return res.status(400).json({ error: 'slug, type (claim/removal/correction) and contact are required' });
  }
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(503).json({ error: 'Not configured' });
  }
  const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/claim_requests`, {
    method: 'POST',
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      slug: String(slug).slice(0, 120),
      type,
      contact: String(contact).slice(0, 200),
      message: String(message || '').slice(0, 2000),
    }),
  });
  if (!r.ok) return res.status(502).json({ error: 'Could not save request, please retry' });
  return res.status(201).json({ ok: true });
};
