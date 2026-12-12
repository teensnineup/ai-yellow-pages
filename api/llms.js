const { listListings, getListing, publicView } = require('../lib/store');
const { listingLlms, indexLlms } = require('../lib/llms');

module.exports = async (req, res) => {
  const origin = `https://${req.headers.host}`;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  try {
    const slug = req.query?.slug;
    if (slug) {
      const row = await getListing(slug);
      if (!row) return res.status(404).send('Not found');
      return res.send(listingLlms(publicView(row), origin));
    }
    return res.send(indexLlms(await listListings(), origin));
  } catch (e) {
    return res.status(500).send(e.message);
  }
};
