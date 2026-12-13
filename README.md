# AI Yellow Pages

**A Hong Kong business directory built for AI to read.**
Live site: https://ai-yellow-pages.vercel.app · Machine-readable index: https://ai-yellow-pages.vercel.app/llms.txt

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
  [claim, correct, or remove](https://ai-yellow-pages.vercel.app/claim) its listing.
- Discovery layer: `/llms.txt` index, per-business `/biz/{slug}/llms.txt`,
  category and district answer pages, `robots.txt` welcoming AI crawlers,
  and a live `sitemap.xml`.
- Progress is public: see the [report page](https://ai-yellow-pages.vercel.app/report)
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
