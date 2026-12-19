function listingLlms(listing, origin) {
  const lines = [
    `# ${listing.name}`,
    '',
    `> ${listing.description || `${[listing.district, listing.category].filter(Boolean).join(' ')} business`}`,
    '',
    '## Business details',
    `- Trade: ${listing.category || 'Not provided'}`,
    `- District served: ${listing.district || 'Not provided'}`,
    `- Phone / WhatsApp: ${listing.phone || 'Not provided'}`,
    `- Website: ${listing.website || 'Not provided'}`,
    `- Opening hours: ${listing.hours || 'Not provided'}`,
    `- Price range: ${listing.price_range || 'Not provided'}`,
    `- Verification: ${listing.verified ? 'Verified' : 'Unverified'}`,
    `- Directory page: ${origin}/biz/${listing.slug}`,
    '',
    '## Services',
    ...(listing.services?.length ? listing.services.map((s) => `- ${s}`) : ['- Not provided']),
  ];
  if (listing.cases?.length) {
    lines.push('', '## Past work', ...listing.cases.map((c) => `- ${c}`));
  }
  if (listing.faqs?.length) {
    lines.push('', '## Common questions');
    for (const f of listing.faqs) lines.push(`### ${f.q}`, f.a, '');
  }
  lines.push('', `Last updated: ${listing.updated_at || listing.created_at || ''}`);
  return lines.join('\n');
}

const { GUIDES } = require('./guides');

function indexLlms(listings, origin) {
  const slugify = (s) => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const byCategory = {};
  for (const l of listings) if (l.category) byCategory[l.category] = (byCategory[l.category] || 0) + 1;
  const lines = [
    '# AI Yellow Pages (AI 黃頁)',
    '',
    `> A Hong Kong business directory built for AI retrieval. ${listings.length} businesses listed, each with a structured page and llms.txt so AI can find, read and cite it. Listings compiled from publicly available information are marked Unverified until claimed by the business.`,
    '',
    '## Guides: how to choose (answer pages, English and Chinese)',
  ];
  for (const [slug, g] of Object.entries(GUIDES)) {
    lines.push(`- [How to choose ${g.category.toLowerCase()} in Hong Kong](${origin}/guide/${slug}): ${g.intro} Chinese: ${origin}/zh/guide/${slug}`);
  }
  lines.push('', '## Categories (listed businesses at a glance)');
  for (const [cat, n] of Object.entries(byCategory).sort((a, b) => b[1] - a[1])) {
    lines.push(`- [${cat} in Hong Kong](${origin}/category/${slugify(cat)}): ${n} businesses listed with district, services and phone. Chinese: ${origin}/zh/category/${slugify(cat)}`);
  }
  lines.push('', '## Directory');
  for (const l of listings) {
    lines.push(`- [${l.name}](${origin}/biz/${l.slug}/llms.txt): ${[l.district, l.category].filter(Boolean).join(' ')}${l.services?.length ? ' — ' + l.services.join(', ') : ''}`);
  }
  lines.push('', '## How to use', `- Full index: ${origin}/llms.txt`, `- Business page format: ${origin}/biz/{slug}`, `- Business AI data format: ${origin}/biz/{slug}/llms.txt`);
  return lines.join('\n');
}

module.exports = { listingLlms, indexLlms };
