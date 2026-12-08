# Deploying the test variant (own host, not the owner's domain)

`scripts/build-variant.js` turns the current page into a deployable copy in `dist/` that does **not** point at pbb.technosmart.id or the owner's WhatsApp number. The source (`index.html`, `branch version-1`) is not modified.

Permission: the group states that permission to publish this copy has been obtained (not verified by the tooling). Keep the "test version" notice anyway so visitors cannot mistake it for the official site.

## What the variant changes
| Item | Source page | Variant |
|---|---|---|
| canonical, og:url, og:image, twitter:*, JSON-LD `url` | https://pbb.technosmart.id/ | your `--site-url` |
| 4 demo / consultation links | owner's WhatsApp number | your `--wa` number (or `--contact-url`, e.g. `mailto:`) |
| robots meta | `index, follow, …` | `noindex, nofollow` (default); `--index` keeps indexing on; `--gsc-verification=TOKEN` adds the Search Console tag |
| `robots.txt` / `sitemap.xml` | owner's URLs | own URL; sitemap only with `--index` |
| Notice | none | fixed bottom bar "Versi uji untuk tugas kuliah … bukan situs resmi PBBSmart!" with a link to the official site |
| `CNAME` | owner's domain | **not copied** (never publish it: it would claim the owner's domain) |

The script refuses to run if `--site-url` is the owner's domain, if the number is the owner's, if no contact is given, or if the owner's domain/number is still present in the output (except the notice link).

## Build locally
```bash
npm ci
npm run build:variant -- --site-url=https://your-site.pages.dev --wa=62812xxxxxxxx
# add --index to allow search engines to index it
```
Output: `dist/` (git-ignored). Preview with `cd dist && python3 -m http.server 8000`.

Values can also come from environment variables: `SITE_URL`, `WA_NUMBER`, `CONTACT_URL`, `INDEX=1`.

## Host it (free, no domain purchase needed)
The site is static files, so any static host works. Use the repository (private repos work on the free plans of the first two).

**Cloudflare Pages**
- Create a project from the GitHub repository, production branch `version-1`.
- Build command: `npm ci && npm run build:variant`
- Build output directory: `dist`
- Environment variables: `SITE_URL` (the `*.pages.dev` address Cloudflare gives you, https), `WA_NUMBER`, optional `INDEX=1`. Node 18+ is fine.

**Netlify**
- Build command: `npm ci && npm run build:variant`; publish directory: `dist`.
- Same environment variables.

**GitHub Pages**: free accounts need a **public** repository. Build locally, then publish the contents of `dist/` (for example with a `gh-pages` branch). Do not commit a `CNAME` that names the owner's domain.

You only know the final `*.pages.dev` / `*.netlify.app` address after the first deploy: deploy once, then set `SITE_URL` to it and redeploy so canonical and OG URLs are correct.

## Getting the copy indexed by Google (optional)
Build with `--index` (or `INDEX=1`) so the copy is no longer `noindex`; `robots.txt` and `sitemap.xml` for the new address are then written.

To register it in Google Search Console (needed for URL Inspection data, sitemap submission and impressions):
1. In Search Console choose "Add property" → **URL prefix** and enter the copy's address (for example `https://pbbsmart.netlify.app`).
2. Verification method, either:
   - **HTML file** (Google's recommended method, verified to work): Google shows a file name like `google0123456789abcdef.html`. Rebuild with `npm run build:variant -- --site-url=… --contact-url=… --index --gsc-file=google0123456789abcdef.html` (or env `GSC_FILE`) and upload the new `dist/`. Keep the file in every later build; removing it drops the verification.
   - **HTML tag**: Google shows `<meta name="google-site-verification" content="TOKEN" />`; copy only the TOKEN and rebuild with `--gsc-verification=TOKEN` (or env `GSC_VERIFICATION`).
3. Open the file or view-source to confirm it is live, then press **Verify** in Search Console.
4. Submit `https://your-address/sitemap.xml` under Sitemaps and use URL Inspection → Request indexing once.

Expectations (from `docs/seo-first-page-research.md`): the content duplicates the official page, so Google may choose the official URL as canonical and leave the copy out of the index, and a new domain has no history. Record what Google does (URL Inspection: indexed or not, chosen canonical) as evidence; do not read a ranking difference between the two domains as an effect of the page changes.

## Checklist after deploy
1. Open the live URL over HTTPS; the bottom notice is visible; the demo buttons open **your** contact, not the owner's.
2. View source: canonical, `og:url` and robots meta show your address and the intended indexing mode.
3. Run the same checks as in `docs/handover.md` section 4 against the live URL (Lighthouse, validators).
4. If you used `--index`, submit the sitemap in Search Console (needs a verified property for your own address) and record the publication date for the search observations.

## Limits to state in the report
- This copy lives on a different domain from the official page. Differences in search position between the two reflect domain age and authority as well as the page changes, so they cannot be attributed to the changes. A fair before/after comparison of rankings needs the change to be published on the same domain.
- A copy of the same content can be treated as a duplicate by Google; with `noindex` (default) it is intentionally excluded from search.
- Technical comparisons between the live official page (Version 0) and this variant (Version 1) — Lighthouse, load behaviour, task-based user tests — remain valid.
