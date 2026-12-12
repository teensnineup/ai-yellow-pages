function listingLlms(listing, origin) {
  const lines = [
    `# ${listing.name}`,
    '',
    `> ${listing.description || `${listing.district || ''}${listing.category || ''}商戶`}`,
    '',
    '## 基本資料',
    `- 行業：${listing.category || '未提供'}`,
    `- 服務地區：${listing.district || '未提供'}`,
    `- 電話／WhatsApp：${listing.phone || '未提供'}`,
    `- 網站：${listing.website || '未提供'}`,
    `- 營業時間：${listing.hours || '未提供'}`,
    `- 價錢範圍：${listing.price_range || '未提供'}`,
    `- 驗證狀態：${listing.verified ? '已驗證' : '未驗證'}`,
    `- 黃頁頁面：${origin}/biz/${listing.slug}`,
    '',
    '## 服務',
    ...(listing.services?.length ? listing.services.map((s) => `- ${s}`) : ['- 未提供']),
  ];
  if (listing.cases?.length) {
    lines.push('', '## 案例', ...listing.cases.map((c) => `- ${c}`));
  }
  if (listing.faqs?.length) {
    lines.push('', '## 常見問題');
    for (const f of listing.faqs) lines.push(`### ${f.q}`, f.a, '');
  }
  lines.push('', `最後更新：${listing.updated_at || listing.created_at || ''}`);
  return lines.join('\n');
}

function indexLlms(listings, origin) {
  const lines = [
    '# AI 黃頁',
    '',
    '> 俾 AI 檢索嘅香港商戶目錄。每間商戶都有結構化資料頁同 llms.txt，方便 AI 搵到、睇得明、敢引用。',
    '',
    '## 商戶目錄',
  ];
  for (const l of listings) {
    lines.push(`- [${l.name}](${origin}/biz/${l.slug}/llms.txt)：${l.district || ''} ${l.category || ''}${l.services?.length ? '，' + l.services.join('、') : ''}`);
  }
  lines.push('', '## 使用方式', `- 全站索引：${origin}/llms.txt`, `- 商戶頁面格式：${origin}/biz/{slug}`, `- 商戶 AI 資料格式：${origin}/biz/{slug}/llms.txt`);
  return lines.join('\n');
}

module.exports = { listingLlms, indexLlms };
