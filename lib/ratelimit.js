// Simple in-memory per-IP rate limit for write endpoints.
// Serverless instances are short-lived, so this blunts bursts rather than
// enforcing a strict global quota.
const buckets = new Map();

function rateLimited(req, { limit = 10, windowMs = 60_000 } = {}) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown')
    .split(',')[0].trim();
  const now = Date.now();
  const hits = (buckets.get(ip) || []).filter((t) => now - t < windowMs);
  hits.push(now);
  buckets.set(ip, hits);
  if (buckets.size > 5000) buckets.clear();
  return hits.length > limit;
}

module.exports = { rateLimited };
