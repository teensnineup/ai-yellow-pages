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

function indexLlms(listings, origin) {
  const lines = [
    '# AI Yellow Pages (AI 黃頁)',
    '',
    '> A Hong Kong business directory built for AI retrieval. Every business has a structured page and llms.txt so AI can find, read and cite it.',
    '',
    '## Directory',
  ];
  for (const l of listings) {
    lines.push(`- [${l.name}](${origin}/biz/${l.slug}/llms.txt): ${[l.district, l.category].filter(Boolean).join(' ')}${l.services?.length ? ' — ' + l.services.join(', ') : ''}`);
  }
  lines.push('', '## How to use', `- Full index: ${origin}/llms.txt`, `- Business page format: ${origin}/biz/{slug}`, `- Business AI data format: ${origin}/biz/{slug}/llms.txt`);
  return lines.join('\n');
}

module.exports = { listingLlms, indexLlms };
