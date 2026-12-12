const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const apis = {
  '/api/listings': require('./api/listings'),
  '/api/extract': require('./api/extract'),
  '/api/edit': require('./api/edit'),
  '/api/llms': require('./api/llms'),
  '/api/discovery': require('./api/discovery'),
  '/api/biz': require('./api/biz'),
};
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript; charset=utf-8' };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  req.query = Object.fromEntries(url.searchParams.entries());
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (obj) => { res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(obj)); };
  res.send = (text) => res.end(text);
  if (req.method === 'POST') {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
  }
  try {
    if (url.pathname === '/llms.txt') return apis['/api/llms'](req, res);
    if (url.pathname === '/robots.txt') { req.query.type = 'robots'; return apis['/api/discovery'](req, res); }
    if (url.pathname === '/sitemap.xml') { req.query.type = 'sitemap'; return apis['/api/discovery'](req, res); }
    const bizLlms = url.pathname.match(/^\/biz\/([^/]+)\/llms\.txt$/);
    if (bizLlms) { req.query.slug = decodeURIComponent(bizLlms[1]); return apis['/api/llms'](req, res); }
    const biz = url.pathname.match(/^\/biz\/([^/]+)$/);
    if (biz) { req.query.slug = decodeURIComponent(biz[1]); return apis['/api/biz'](req, res); }
    if (apis[url.pathname]) return apis[url.pathname](req, res);
    let file = url.pathname === '/' || url.pathname.startsWith('/biz/') ? 'index.html' : url.pathname.slice(1);
    const filePath = path.join(__dirname, 'public', file);
    if (!filePath.startsWith(path.join(__dirname, 'public')) || !fs.existsSync(filePath)) {
      res.statusCode = 404; return res.end('Not found');
    }
    res.setHeader('Content-Type', types[path.extname(filePath)] || 'text/plain');
    res.end(fs.readFileSync(filePath));
  } catch (e) {
    res.statusCode = 500; res.end(e.message);
  }
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`AI 黃頁 dev: http://localhost:${port}`));
