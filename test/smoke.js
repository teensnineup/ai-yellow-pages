const { spawn } = require('child_process');
const assert = require('assert');

(async () => {
  const port = 3107;
  const server = spawn('node', ['dev-server.js'], { env: { ...process.env, PORT: String(port) }, stdio: 'pipe' });
  const base = `http://localhost:${port}`;
  try {
    await new Promise((r) => setTimeout(r, 700));
    const home = await (await fetch(base + '/')).text();
    assert(home.includes('AI Yellow Pages'), 'homepage');

    const extract = await (await fetch(base + '/api/extract', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '測試牙科', phone: '2345 6789', description: '銅鑼灣牙科，夜晚開到 9 點' }),
    })).json();
    assert.strictEqual(extract.source, 'manual');
    assert.strictEqual(extract.draft.name, '測試牙科');

    const created = await (await fetch(base + '/api/listings', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '測試牙科', phone: '2345 6789', category: '牙科', district: '銅鑼灣', services: ['洗牙', '補牙'], description: '夜晚開到 9 點' }),
    })).json();
    assert(created.edit_code.startsWith('HK-'), 'edit code');
    const slug = created.listing.slug;
    assert(!('edit_code_hash' in created.listing), 'hash not exposed');

    const llms = await (await fetch(`${base}/biz/${slug}/llms.txt`)).text();
    assert(llms.includes('測試牙科') && llms.includes('洗牙'), 'listing llms.txt');

    const index = await (await fetch(base + '/llms.txt')).text();
    assert(index.includes(slug), 'index llms.txt');

    const badEdit = await fetch(base + '/api/edit', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, edit_code: 'HK-XXXX-XXXX', action: 'load' }),
    });
    assert.strictEqual(badEdit.status, 401, 'wrong code rejected');

    const edited = await (await fetch(base + '/api/edit', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, edit_code: created.edit_code, name: '測試牙科', phone: '2345 6789', category: '牙科', district: '銅鑼灣', services: ['洗牙'], price_range: '洗牙 HK$600 起' }),
    })).json();
    assert.strictEqual(edited.listing.price_range, '洗牙 HK$600 起', 'edit works');

    const bizPage = await (await fetch(`${base}/biz/${slug}`)).text();
    assert(bizPage.includes('測試牙科') && bizPage.includes('application/ld+json') && bizPage.includes('LocalBusiness'), 'biz page server-rendered with JSON-LD');
    const missing = await fetch(`${base}/biz/no-such-shop-xyz`);
    assert.strictEqual(missing.status, 404, 'missing biz is a real 404');

    const robots = await (await fetch(base + '/robots.txt')).text();
    assert(robots.includes('User-agent: GPTBot') && robots.includes('Sitemap:'), 'robots.txt welcomes AI bots');

    const sitemap = await (await fetch(base + '/sitemap.xml')).text();
    assert(sitemap.includes(`/biz/${slug}`) && sitemap.includes(`/biz/${slug}/llms.txt`), 'sitemap lists listing + its llms.txt');

    console.log('smoke test passed');
  } finally {
    server.kill();
  }
})().catch((e) => { console.error(e); process.exit(1); });
