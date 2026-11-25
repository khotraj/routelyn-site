# Routelyn: SEO / GEO / AEO test career site

Routelyn is a **fictional** US delivery-driver career site, modelled on the EntregaPro "Rota" design. It has **136 SEO, GEO and AEO problems planted on purpose** so we can measure what Joveo's SEO-GEO-AEO tool detects and how good its suggested fixes are.

- Brand, companies, jobs, people and phone numbers are all invented. There is no Amazon branding.
- 50 jobs in 14 cities from 12 fictional delivery partners, plus about 140 crawlable URLs.
- **Apply** buttons collect no personal data. They show an "applications paused" message.

## Repo layout

| Path | What it is |
|---|---|
| `content/site-content.xlsx` | **The site content, and the source of truth.** Pages, jobs, blog posts, partners, redirects, robots.txt, sitemap, tech flags and settings. |
| `issue-registry/Routelyn_Planted_Issues.xlsx` | **The answer key.** Every planted issue, affected URLs, expected fix, where to fix it, plus tester columns and a scoring summary. Never deployed. |
| `server.js`, `lib/` | Express server and page renderers (HTML strings, no framework). |
| `public/` | CSS, JS and images. |
| `scripts/` | Content build, registry build and verification crawler. `scripts/seed/` has the original seed data. |

> Keep the GitHub repo **private**. If the answer key were public, a crawler could find it.

## Run locally

```bash
npm install
npm run dev          # builds content from Excel, then serves http://localhost:3000
npm run check        # crawls the running site and verifies the planted issues (75 checks)
```

## Editing content / applying fixes

1. Open `content/site-content.xlsx` and edit a cell. The **"Where to fix"** column in the registry tells you which sheet and cell.
2. Run `npm run content` (in dev the server picks up the change immediately; production builds run it automatically).
3. Redeploy.

- **Code-level issues** are controlled from the `TechFlags` sheet. Set a flag to `FIXED` to apply the fix, or back to `BROKEN` to restore the planted issue.
- `Robots`, `Redirects` and `Sitemap` sheets directly drive `/robots.txt`, server redirects and `/sitemap.xml`.
- `Settings` holds the GA4 ID, the Search Console verification token, `llms.txt` content, the legal entity and social links.
- `npm run seed -- --force` regenerates the workbook from `scripts/seed/` and **overwrites your edits**.

## Deploy

Set `SITE_URL` to the final origin (for example `https://routelyn-test.vercel.app`) so canonicals, the sitemap and `{BASE}` tokens use the right host. Without it, the request host is used.

**Vercel:** import the repo (Framework preset: Other). `vercel.json` routes everything to `api/index.js`. Add `SITE_URL` under Environment Variables.

**AWS / any container host:**

```bash
docker build -t routelyn . && docker run -p 3000:3000 -e SITE_URL=https://your-host routelyn
```

**Plain Node:** `npm ci && npm start` (needs Node 20 or later).

## Search Console + GA4

1. Add the domain as a URL-prefix property in Search Console. Use the HTML-tag method and paste the token into `Settings → gsc_verification`.
2. Create a GA4 web stream and paste the Measurement ID into `Settings → ga4_measurement_id`.
3. Rebuild and redeploy, verify in Search Console, then submit `/sitemap.xml`. Several planted issues only show up in Search Console reports after 1–3 weeks.

## Testing workflow

1. Run the tool against the live domain.
2. In the registry's `Issues` sheet, fill **Detected by tool?**, **Tool fix suggestion** and **Fix correct?**.
3. Record any findings on clean pages in the `Controls` sheet. These are false positives.
4. The `Summary` sheet calculates detection and fix accuracy by category and severity.
5. Apply fixes through Excel or TechFlags, redeploy, re-crawl and mark **Fix applied & re-crawled?**.

## Known limits

- www vs non-www duplication only fully reproduces on a custom domain. On `*.vercel.app` the www canonicals point at a host that doesn't resolve.
- The `og:url` leak uses `staging.routelyn.internal`, a host that doesn't resolve, so it can't collide with a real site.
- Take the site down after testing. It contains fictional job listings.
