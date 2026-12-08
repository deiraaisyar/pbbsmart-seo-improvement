# Maintenance and monitoring handover — PBBSmart! landing page

Deliverable from proposal Table 1.1 ("A maintenance and monitoring handover"). Owners in [brackets] must be filled in by the group and the product owner.

## 1. Responsibilities
| Task | Owner | Frequency |
|---|---|---|
| Collect search data (Search Console / Bing Webmaster exports, or manual observations) | [name] | Twice weekly for 8 weeks after publication (manual route), exports at weeks 4 and 8 |
| Maintain page content and the claim register (`docs/claim-register.md`) | [product owner contact] | On every content change |
| Review open issues in `AUDIT.md` | [name] | At each visibility review |
| Rebuild and redeploy | [name with push access] | On every source change |

## 2. Where things are
| What | Path |
|---|---|
| Page source | `index.html` |
| Styles / script source | `src/styles.css`, `src/main.js`, `tailwind.config.js` |
| Generated files (committed) | `assets/site.min.css`, `assets/main.js`; images and favicon in `assets/` |
| Discovery files | `robots.txt`, `sitemap.xml`, `CNAME` |
| Audit, test results, change history | `AUDIT.md` |
| Claim register | `docs/claim-register.md` |
| Search baseline (before publication) | `docs/search-baseline-2026-11-25.csv` |
| User-test kit | `docs/user-test-kit.md` |
| Message to product owner (draft) | `docs/pesan-ke-pemilik-produk.md` |
| Test variant for own hosting | `scripts/build-variant.js`, `docs/deploy-test-variant.md` |
| Raw Lighthouse JSON | Not committed. Re-run with the commands in section 4 |

Versions: tag `v0-baseline` = original page; branch `version-1` = revised page.

## 3. Rebuild and release
```bash
npm ci               # installs the pinned Tailwind 3.4.17
npm run build        # writes assets/site.min.css and assets/main.js
npm run check:faq    # fails if the FAQ JSON-LD differs from the visible FAQ
npm run check:faq -- --write   # regenerate the FAQ JSON-LD from the visible FAQ
npm run jsonld       # prints all JSON-LD blocks for pasting into validators
```
- The published site is plain static files; Node is only needed to build. The existing static host and custom domain (`CNAME`) stay.
- After editing text in `index.html`: run `npm run build` (new Tailwind classes), `npm run check:faq`, then commit `assets/` together with the source.
- After any release, update `<lastmod>` in `sitemap.xml`.

## 4. Repeating the checks
Serve the folder locally, for example `python3 -m http.server 8000`, then:

| Check | Command / tool | Pass criterion |
|---|---|---|
| HTML validity (TC03) | `java -jar vnu.jar --format text index.html` (Nu HTML Checker, needs Java 17+; npm package `vnu-jar`) | 0 errors; Info messages about `/` on void elements are acceptable |
| Structured data (TC04) | Paste the output of `npm run jsonld` into validator.schema.org and Google's Rich Results Test (Code tab); `npm run check:faq` | No errors; FAQ matches the visible text; no `SearchAction` or `Offer` |
| Performance, accessibility, SEO | `npx lighthouse http://localhost:8000/ --preset=desktop --output=json` and the same without `--preset` for mobile; 5 runs each, report the median | Accessibility 100, best practices 100, SEO 100, CLS < 0.1. Performance varies by ±3 points between machines; compare versions only within one session |
| Links and navigation (TC06) | Click every nav and demo link; check that all `#anchors` exist | All reach the intended section or the confirmed WhatsApp destination. Do not send a message |
| Mobile menu (TC07) | Operate with mouse and keyboard | Opens and closes, `aria-expanded` updates, focus stays visible |
| Responsive layout (TC08) | 360, 768 and 1440 px, and 200 % zoom | No clipped text or horizontal scroll |
| Clean build (TC09) | `npm ci && npm run build` then `git diff --exit-code assets/` | No diff; no Tailwind CDN request |
| Production check (TC01, TC02, TC12) | After deployment: open the live URL over HTTPS, check status code, canonical, `robots.txt` (live copy is Cloudflare-managed), `sitemap.xml` | Live page matches the tested release; rollback copy exists |

## 5. Search monitoring
Fixed query set (do not change during the study; add new queries as a separate list):
1. PBBSmart
2. PBBSmart Technosmart
3. aplikasi PBB untuk Bapenda
4. sistem informasi PBB-P2
5. modernisasi SISMIOP
6. pengelolaan piutang PBB

**Scenario A — webmaster data available.** Export Google Search Console and Bing Webmaster data with the same page, country (Indonesia), search type and device filters. Compare 28 complete days before and 28 complete days after publication, excluding the release day. Metrics: impressions, clicks, CTR (clicks ÷ impressions × 100), average position, indexing status. Do not treat missing query rows as zero.

**Scenario B — no webmaster data.** Record the 6 queries on Google and Bing, mobile and desktop (24 observations per session) twice a week, using a logged-out profile, Indonesian language and a consistent Indonesian location. Same format as `docs/search-baseline-2026-11-25.csv`: date, time, engine, device, query, in top 10, position, URL, notes. Record sponsored results and AI overviews separately; record "not in top 10" instead of inventing a rank.

Review points: first 1–2 weeks after publication = access, errors, crawling and indexing only; visibility reviews at 4 and 8 weeks. Google's own guidance allows hours to months for effects, so early results are preliminary. Record the publication date, later edits, promotion and any change in search demand next to every result.

**Known facts from the baseline (2026-11-25, Version 0, one session):** Google ranks the page first for "modernisasi SISMIOP" and treats "PBBSmart" as a typo of "PBB Smart"; Bing ranks it first for four of six queries and fourth for "aplikasi PBB untuk Bapenda". One session shows no normal variation.

Google Trends (Indonesia, Web Search, last 12 months, Related queries → Rising for PBB-P2, SISMIOP, aplikasi PBB, Bapenda) has **not** been collected; do it by hand and record the retrieval date and settings.

## 6. Rollback
- The original page is tag `v0-baseline`: `git checkout v0-baseline -- index.html assets robots.txt sitemap.xml`, or revert the release commit.
- Version 0 loads Tailwind from the CDN and `img-1.jpg`; Version 1 does not use `img-1.jpg` but the file is still in the repository for old social-share links.

## 7. Open items (see `AUDIT.md` and the claim register)
- Product owner confirmations: official name, claims C01–C06, H1 wording, WhatsApp destination, FAQ content.
- Deployment to pbb.technosmart.id and access to the owner's repository.
- Schema Markup Validator / Rich Results Test not yet run.
- Google Trends and a second pre-deployment search session.
- User assessment (TC11).
- Dashboard mock-up still lacks a "sample data" label (C08).
