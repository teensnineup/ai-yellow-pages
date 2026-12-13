// Public aggregate only. Detailed seed list (names/contacts) stays private in seeds/seeds.json,
// never bundled into the deployment. Twice-daily checks append to `checks` and update counts.
module.exports = {
  updated_at: '2026-12-13T10:06:00+08:00',
  categories: [
    { id: 'renovation', name_en: 'Renovation', name_zh: '裝修', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 9 },
    { id: 'dental', name_en: 'Dental', name_zh: '牙科', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 10 },
    { id: 'medical-beauty', name_en: 'Medical beauty', name_zh: '醫美', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 10 },
    { id: 'accounting', name_en: 'Accounting', name_zh: '會計', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 10 },
    { id: 'legal', name_en: 'Legal', name_zh: '律師', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 10 },
    { id: 'tutoring', name_en: 'Tutoring & education', name_zh: '補習教育', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 10 },
    { id: 'home-repair', name_en: 'Home repair', name_zh: '家居維修', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 10 },
    { id: 'restaurant', name_en: 'Restaurants', name_zh: '餐飲', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 10 },
    { id: 'immigration', name_en: 'Immigration consultants', name_zh: '移民顧問', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 10 },
    { id: 'real-estate', name_en: 'Real estate agents', name_zh: '地產代理', target: 10, researched: 10, contacted: 0, agreed: 0, listed: 10 },
  ],
  // Fixed AI-mention sampling questions (run twice daily, mention rate recorded).
  sample_questions: [
    'Which renovation company in Sha Tin, Hong Kong would you recommend?',
    '沙田邊間裝修公司好？',
    'Which dental clinic in Mong Kok, Hong Kong is good for implants?',
    '香港邊間會計師樓適合中小企？',
    'Which tutoring centre in Hong Kong is good for DSE maths?',
    '香港邊間移民顧問可靠？',
  ],
  checks: [
    {
      at: '2026-12-12T12:54:00+08:00',
      site: 'ok', llms: 'ok', robots: 'ok', sitemap: 'ok',
      listings: 0,
      note: 'Baseline check. Directory empty. Seed research complete: 100 businesses researched (99 with public contact, 80 with website), Owner chose public-data listing: 99 listed as Unverified with claim/correction/removal page; 1 seed held back (no public phone).',
    },
    {
      at: '2026-12-12T21:45:00+08:00',
      site: 'ok', llms: 'ok', robots: 'ok', sitemap: 'ok',
      listings: 99,
      ai_mentions: '2/6 listed businesses mentioned; 0/6 cited this site',
      note: 'Evening check. All 6 core endpoints returned 200; all 99 business pages returned 200. Seed totals unchanged: 100 researched, 0 contacted, 0 agreed, 99 listed (renovation 9, other nine categories 10 each). AI/search sampling of the 6 fixed questions: listed businesses appeared in 2 of 6 answers via third-party sources (wiki.timway.com, bestinhood.com); no answer cited ai-yellow-pages.vercel.app.',
    },
    {
      at: '2026-12-13T10:06:00+08:00',
      site: 'ok', llms: 'ok', robots: 'ok', sitemap: 'ok',
      listings: 99,
      ai_mentions: '2/6 listed businesses mentioned; 0/6 cited this site',
      note: 'Morning check. All 6 core endpoints returned 200; sitemap has 273 URLs; all 99 business pages returned 200; category, guide and Chinese guide spot checks returned 200. Seed totals unchanged: 100 researched, 0 contacted, 0 agreed, 99 listed. AI/search sampling of the 6 fixed questions: listed businesses appeared in 2 of 6 answers via third-party sources (bestinhood.com); no answer cited ai-yellow-pages.vercel.app. A site: search returned 0 pages, so indexing is not yet visible in that search indicator. No new claim/correction/removal requests; no llmstxt.info reply yet.',
    },
  ],
};
