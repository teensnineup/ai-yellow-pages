# AI Yellow Pages

**A Hong Kong business directory built for AI to read.**
Live site: https://llmspages.com · Machine-readable index: https://llmspages.com/llms.txt

People used to flip through the Yellow Pages. Now they ask AI "which renovation
company in Sha Tin is good?" AI Yellow Pages is a directory for that world:
every business gets a human page, a machine-readable `llms.txt`, and structured
data (schema.org `LocalBusiness` JSON-LD), so AI answer engines can find,
understand, and cite accurate business details.

## How it works

- Businesses list for free, no account. They submit their details (typed or
  spoken), preview, publish, and receive a one-time edit code to manage the
  listing. Only a hash of the code is stored.
- Seed listings are compiled from publicly available information and clearly
  marked **Unverified** until the business claims them. Any business can
  [claim, correct, or remove](https://llmspages.com/claim) its listing.
- Discovery layer: `/llms.txt` index, per-business `/biz/{slug}/llms.txt`,
  category and district answer pages, `robots.txt` welcoming AI crawlers,
  and a live `sitemap.xml`.
- Progress is public: see the [report page](https://llmspages.com/report)
  for seed coverage and twice-daily checks, including AI-mention sampling.

## Stack

Plain Node serverless functions on Vercel, Supabase (Postgres) for storage,
optional DeepSeek extraction for turning a business's own words into a
structured listing (missing fields stay empty — the model must not invent data).

Environment variables (server-side only, never commit values):
`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `DEEPSEEK_API_KEY` (optional).

## Run locally

```bash
npm test          # smoke test
node dev-server.js
```

Without Supabase env vars the app falls back to in-memory storage, and without
a DeepSeek key extraction runs in manual mode.

## OpenStreetMap staging importer

`scripts/import_overpass.py` pulls Hong Kong business POIs for the 10 seed
categories from the free, keyless OpenStreetMap Overpass API and writes a
staging candidate list plus data-quality report to
`seeds/staging-overpass/` (candidates.json, report.json, REPORT.md),
deduped against `seeds/seeds.json`. It never publishes listings — a new
batch requires owner approval first.

Data: © OpenStreetMap contributors, under the Open Database License
(ODbL), https://www.openstreetmap.org/copyright — any published listing
derived from it must credit "© OpenStreetMap contributors"; a derived
database published for extraction must be offered under ODbL.

```bash
python3 scripts/import_overpass.py            # all 10 categories (~10 min, polite pacing)
python3 scripts/import_overpass.py --only dental,restaurant   # re-run some, merges
```
