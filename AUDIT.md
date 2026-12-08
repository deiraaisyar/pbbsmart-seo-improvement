# PBBSmart! landing page — audit register (Version 0 → Version 1)

Baseline: git tag `v0-baseline` (commit a568513). Version 1: branch `version-1` (commits d591ca7 and later).
Audit date: 2026-11-25. Source: live page + repo `index.html`.

Status legend: **Fixed** = changed in Version 1 and checked locally · **Owner** = needs product-owner confirmation · **Not measured**.

| ID | Observation (Version 0) | Change in Version 1 | Status |
|---|---|---|---|
| A01 | Name inconsistent: "PBBSmart!" (nav, title) vs "SIM-PBB SMART!" (footer, WhatsApp messages) vs alternateName list | Standardised to "PBBSmart!" in footer, WhatsApp messages, JSON-LD (`alternateName` reduced to "PBBSmart") | Fixed — **Owner must confirm the official name** |
| A02 | Unsourced claims: "+18,4%" PAD growth, "342K+" NOP, "Dipercaya oleh banyak kabupaten/kota" | Not changed (cannot verify). `TODO(A02)` comments placed in `index.html` | **Owner** — source, period and publication permission needed, else remove |
| A03 | Map labelled "LIVE" but `img-1.jpg` is a static illustration with sample data; alt text mixed ID/EN ("Peta Bidang Cadastral Map") | Label → "Ilustrasi"; descriptive Indonesian alt text; explicit `width`/`height`; `fetchpriority="high"` | Fixed |
| A04 | JSON-LD `SearchAction` → `/?q=` but page has no search; `Offer price 0` unsupported; keywords array in JSON-LD; OS "All (Cloud & On-Premise)" unverified | Removed `SearchAction`, `Offer`, JSON-LD keywords; `operatingSystem: "Web"`; category `BusinessApplication`. FAQPage kept | Fixed — **Owner** to confirm FAQ answers match product |
| A05 | CTA labels inconsistent: "Jadwalkan Demo" / "Tingkatkan Realisasi PAD" / "Konsultasi via WhatsApp"; consult vs demo prefilled messages | Primary action standardised to "Jadwalkan Demo" (nav, hero, contact), same WhatsApp message | Fixed — **Owner** to confirm WhatsApp destination |
| A06 | Tailwind Play CDN (dev-only) at runtime; 584 KB / 1536×1024 JPEG; 80 KB inline CSS+JS | Tailwind 3.4.17 pinned, compiled to `assets/site.min.css` (26 KB); JS moved to `assets/main.js`; image → WebP 640/1200 + JPEG fallback (176 KB / 55 KB / 225 KB) | Fixed — measured, see "Lighthouse comparison" below |
| A07 | Meta description ~220 chars (truncates); obsolete `meta keywords`; OG image lacks alt/size; og:image 584 KB; sitemap `lastmod` stale | Description 145 chars; keywords removed; `og:image:alt/width/height`; OG image → 1200×800 JPEG; `lastmod` 2026-11-25; title rewritten with brand + audience | Fixed |
| A08 | H1 "Aplikasi PBB & SISMIOP dengan presisi spasial." did not state product/audience | H1 "PBBSmart!: Sistem Pengelolaan PBB-P2 untuk Bapenda" + hero copy from the proposal's specification | Fixed — **Owner** to approve wording |
| A09 | Mobile menu button without `aria-expanded`/`aria-controls`; theme toggle label in English | Added `aria-expanded`, `aria-controls`, dynamic label; Indonesian label for theme toggle | Fixed |
| A11 | Heading level skipped (h2 → h4) on the four partner cards in "Ekosistem" (Nu HTML Checker error, present in Version 0) | Partner card headings changed to h3 | Fixed — Nu checker: 0 errors / 0 warnings |
| A10 | `robots.txt` on live site is Cloudflare-managed: allows `*`, blocks AI-training crawlers (GPTBot, ClaudeBot, …) | No change (repo copy is plain `Allow: /`). Does not block Google/Bing | Context only |

## Local checks run (2026-11-25, local static server)
- Page renders; no console errors; no Tailwind CDN request (grep: 0 occurrences).
- Single H1; 3 JSON-LD blocks parse as valid JSON (SoftwareApplication, WebSite, FAQPage).
- Meta description 145 chars; mobile menu opens with `aria-expanded="true"`; no horizontal overflow at the default pane width.
- Assets loaded: `site.min.css` 26 KB, `peta-bidang-1200.webp` 172 KB, `main.js` 3 KB.

## Lighthouse comparison (TC10)
Lighthouse 13.6.0, headless Chrome (`--headless=new`), default throttling for each preset, 5 runs per cell, median (range). Both versions served from a local static server (`python3 -m http.server`), so TTFB is not representative of production. Version 0 loads Tailwind from the CDN and both load Google Fonts, so results depend on the network at test time. Lab data only — not evidence of search ranking.

| Preset | Version | Performance | SEO | Accessibility | Best practices | FCP (ms) | LCP (ms) | TBT (ms) | CLS | Transfer |
|---|---|---|---|---|---|---|---|---|---|---|
| Mobile | V0 | 72 (63–73) | 100 | 88 | 96 | 2768 | 6605 (6156–7054) | 6 | 0.000 | 979 KB |
| Mobile | V1 | 91 (91–92) | 100 | 90 | 96 | 1820 | 3270 (3243–3395) | 0 | 0.000 | 474 KB |
| Desktop | V0 | 93 (73–94) | 100 | 88 | 96 | 986 | 1404 (1285–2719) | 0 | 0.002 | 979 KB |
| Desktop | V1 (final) | 97 (88–97) | 100 | 90 | 96 | 612 | 1112 (1078–1704) | 0 | 0.066 (0.066–0.109) | 357 KB |

Notes
- Mobile: clear improvement (performance +19, LCP −3.3 s, transfer −52 %).
- Desktop V1 first measured 75 (72–94) with CLS 0.20. Cause: the hero text height changes when the Fraunces web font swaps in (the H1 is longer than in V0), and the decorative blurred glow in the hero was positioned at `top-1/3` of the section height, so it jumped (Lighthouse layout-shift element: `section.relative > div.pointer-events-none`).
- Two fixes, each re-measured with 5 runs: (1) hero grid `items-center` → `items-start` (CLS 0.127); (2) glow `top-1/3` → `top-[300px]` (CLS 0.066, final row above). Mobile re-run after fix (2): performance 91 (89–92), LCP 3267 ms, CLS 0.000 — unchanged.
- **Residual:** desktop CLS is below the 0.1 threshold in the median but one of five runs reached 0.109, so it is borderline, not eliminated (V0: 0.002). Remaining cause is likely still the font swap; not tried: `font-display: optional`, preloading Fraunces, a size-matched fallback font.
- Remaining failing audits in both versions: `errors-in-console` (local 404 for `/favicon.ico`; add a favicon), `color-contrast`, `select-name` (not investigated). V0 additionally failed `heading-order` (fixed, A11).

## Validators
- Nu HTML Checker (vnu.jar, Java 17): V0 1 error (heading order); V1 0 errors, 0 warnings (Info only: trailing `/` on void elements).

## Not done / needs follow-up
- Schema Markup Validator, Rich Results Test — not run (web tools; need a public URL or pasted markup).
- ~~Make desktop CLS robustly < 0.1, add favicon, investigate `color-contrast` and `select-name`~~ — done in Version 1.1 (see below).
- ~~360 / 768 / 1440 px and 200 % zoom checks (TC08)~~ — done in Version 1.1.
- Deployment to pbb.technosmart.id — needs push access to the repo owner's account.
- Google Search Console / Bing Webmaster data; Google Trends queries. A first manual search baseline was recorded (see below); a second session before deployment is recommended.
- ~~FAQ visible text vs JSON-LD text were not diffed line by line~~ — done (A17).

## Version 1.1 — second pass (2026-11-25)

Committed on branch `version-1` after the first-pass commits (d591ca7, f030fc9). "Version 1.1" below means this second pass; the published Version 1 includes it.

### Changes
| ID | Change | Why |
|---|---|---|
| A12 | Primary "Jadwalkan Demo" buttons use a new `on-green` text colour: white in light mode, near-black in dark mode | White on the dark-mode green (#46d98a) was 1.81:1 (Lighthouse `color-contrast`) |
| A12 | Pulse animation moved from the whole "Ilustrasi" badge to its dot only | The fading label dropped to 3.7:1 and an informative label should not blink |
| A12 | Coordinate ticks and footer tagline use `text-muted` instead of `text-muted/70`; light-mode `--c-muted` darkened from 108 118 130 to 96 105 117 | 10 px text was 3.5:1 (dark) and about 4.1:1 (light). The first light-mode value (96 105 117) reached only 4.47:1 on `paper-2`; corrected in A16 |
| A13 | `aria-label` on the two `<select>` elements in the dashboard mock-up | Lighthouse `select-name` |
| A14 | Added `assets/favicon.svg` and `<link rel="icon">` | `/favicon.ico` 404 caused `errors-in-console` |
| A15 | Fraunces (display font) loaded in its own stylesheet with `display=optional`; body fonts keep `display=swap` | Desktop CLS came from the hero heading reflowing when Fraunces swapped in |
| A16 | Light-mode `--c-muted` darkened again, 96 105 117 → 88 97 109; "Ilustrasi" badge text uses `text-green-deep dark:text-green` | Independent re-check of A12 still failed `color-contrast` in light mode: muted text on `paper-2` was 4.46:1 and the badge 4.25:1 (needs 4.5:1). Now 5.04:1 and 6.61:1 |
| A17 | FAQ structured data did not match the visible FAQ (TC04): the page shows 6 questions, the FAQPage JSON-LD had 5; all 5 had different wording, and some content was absent from the page (e.g. "lapangan golf", payment via QRIS/e-commerce for taxpayers) | FAQPage JSON-LD regenerated from the visible text (6 entries). `scripts/check-faq.js` (`npm run check:faq`) reports any mismatch and `--write` regenerates it; `npm run jsonld` prints the blocks for the schema validators | Fixed — checker passes; all 3 JSON-LD blocks parse. Capability claims in the FAQ remain **Owner**-unverified (see `docs/claim-register.md`) |

### Lighthouse, Version 1 vs Version 1.1 (same machine, same session)
Lighthouse 13.6.0, headless Chrome, 5 runs per cell, median (range), both versions on local `http-server` (ports 8082 / 8081). This machine is slower than the one used for the table above, so compare rows within this table only.

| Preset | Version | Performance | Accessibility | Best practices | SEO | LCP (ms) | CLS |
|---|---|---|---|---|---|---|---|
| Desktop | V1 | 79 (78–82) | 90 | 96 | 100 | 2440 (2256–2612) | 0.112 (0.109–0.112) |
| Desktop | V1.1 | 85 (82–88) | 100 | 100 | 100 | 2301 (2058–2454) | 0.003 (0–0.003) |
| Mobile | V1 | 81 (79–82) | 90 | 96 | 100 | 4369 (4182–4443) | 0.064 (0.058–0.065) |
| Mobile | V1.1 | 81 (77–84) | 100 | 100 | 100 | 4383 (3965–4565) | 0 (0–0) |

### Independent re-check and correction (A16)
A second machine re-measured V1 (`f030fc9`), V1.1 (`b41fbeb`) and V1.2 (A16 fix), 5 runs per cell, interleaved, median (range). Accessibility 100 for V1.1 was **not** reproduced: `color-contrast` still failed in all 10 runs (accessibility 96) on light-mode muted text (4.46:1) and the "Ilustrasi" badge (4.25:1). A16 fixes both.

| Preset | Version | Performance | Accessibility | Best practices | SEO | LCP (ms) | CLS | Failing audits |
|---|---|---|---|---|---|---|---|---|
| Desktop | V1 | 97 (96–97) | 90 | 96 | 100 | 1089 | 0.066 (0.066–0.083) | color-contrast, select-name, errors-in-console |
| Desktop | V1.1 | 98 (97–98) | 96 | 100 | 100 | 1094 | 0.000 | color-contrast |
| Desktop | V1.2 | 98 (97–99) | **100** (5/5 runs) | 100 | 100 | 1100 | 0.000 | none |
| Mobile | V1 | 87 (86–91) | 90 | 96 | 100 | 3920 | 0.000 | color-contrast, select-name, errors-in-console |
| Mobile | V1.1 | 90 (85–91) | 96 | 100 | 100 | 3531 | 0.000 | color-contrast |
| Mobile | V1.2 | 87 (87–92) | **100** (5/5 runs) | 100 | 100 | 3926 | 0.000 | none |

Mobile performance varies by about ±3 points between sessions (V1.2 differs from V1.1 only by two colours), so treat the mobile difference between V1.1 and V1.2 as noise. Lab data, light colour scheme, local server; Nu HTML Checker still 0 errors.

Reported on the first machine: no failing accessibility, best-practice or SEO audits in Version 1.1 (all 10 runs). **Corrected:** a second machine still saw `color-contrast` failing in V1.1; fixed in A16, see "Independent re-check and correction" above.

### Verification cases run on Version 1.1 (local server)
| ID | Result | Evidence |
|---|---|---|
| TC06 | Pass | 17 in-page links all resolve to an existing `id`; all 4 demo buttons go to the same WhatsApp number with the same message. No message sent. |
| TC07 | Pass | Menu button is a `<button>`; real Enter key opens/closes it; `aria-expanded` and the label ("Buka menu"/"Tutup menu") update; focus stays on the button with a visible outline; Tab moves into the menu links. |
| TC08 | Pass | No horizontal scroll and no clipped text at 360×800, 768×1024, 1440×900, and 640×400 (= 1280×800 at 200 % zoom). Fixed header is 64 px tall at 640×400. |
| TC09 | Pass | Clean `npm ci && npm run build` reproduced the committed `assets/` byte-for-byte (no git diff); no Tailwind CDN request; no console errors. |

Observations, not defects: the mobile menu lists "Jadwalkan Demo" instead of "Kontak"; the H1 reads "PBBSmart!: Sistem…" (exclamation mark followed by a colon) — owner to approve wording (A08).

### Search baseline before deployment (Scenario B)
Recorded 2026-11-25, 22:20–22:50 WIB, live site = Version 0. Raw log: `docs/search-baseline-2026-11-25.csv`. Settings: Google `hl=id&gl=id&pws=0`, Bing `cc=id&setlang=id`; mobile = Android user agent at 375×812. One session only, so it does not show normal day-to-day variation.

| Query | Google desktop | Google mobile | Bing desktop | Bing mobile |
|---|---|---|---|---|
| PBBSmart | not in top 10* | not in top 10 | 1 | 1 |
| PBBSmart Technosmart | not in top 10* | not in top 10 | 1 | 1 |
| aplikasi PBB untuk Bapenda | not in top 10 | not in top 10 | 4 | 4 |
| sistem informasi PBB-P2 | not in top 10 | not in top 10 | 1 | 1 |
| modernisasi SISMIOP | 1 | 1 | 1 | 1 |
| pengelolaan piutang PBB | not in top 10 | not in top 10 | not in top 10 | not in top 10 |

\* Google rewrote the query to "PBB Smart" ("Ini adalah hasil untuk PBB Smart").

Reading: Google returns the homepage at position 1 for "modernisasi SISMIOP", so the page is crawled and indexed and the domain is not blocked. Google does not recognise "PBBSmart" as a brand and treats it as a typo, while Bing ranks the page first for the brand and for "sistem informasi PBB-P2". The gap on Google is a relevance and brand-signal problem, not an indexing or domain problem. `site:pbb.technosmart.id` returned nothing on both engines despite the page ranking, so the `site:` operator is not used as evidence.

Google Trends (Related queries → Rising) could not be collected: the Explore page did not load its widgets in the automated browser. To be done by hand.

## Plan revision after an evidence review (2026-11-26)

The lecturer's stated aim is that the page appears on Google's first page. A literature and documentation review (`docs/seo-first-page-research.md`; five strands, with its own list of weak or unverified sources) was done to check whether the proposal's methods are the strongest available. The proposal remains a guide, not a constraint; the deviations below are recorded with their reason.

### Changes from the proposal
| Proposal | Revision | Reason (see the review for source type and confidence) |
|---|---|---|
| Fix on-page / technical issues (A01–A11) as the main lever | Keep, but treat as prerequisites. Add: confirm indexing and Google's chosen canonical; test how Google handles the name ("PBBSmart" vs "PBB Smart"); one official spelling used everywhere | Google documents these as basics with small ranking effect. Baseline: Bing ranks the page 1 for most queries, Google only for "modernisasi SISMIOP", which points at entity/authority rather than markup (inference, testable) |
| No off-page work | Add white-hat off-page work: visible links between technosmart.id and the subdomain, consistent profiles, a few editorial mentions (no paid links) | Links are a documented ranking input; correlations in third-party studies are weak and the number needed is unsourced |
| Supporting pages optional (P2) | Stay optional. Only if there is original content per intent | No causal evidence either way for one vs several pages; doorway/scaled-content risk is real |
| Before/after comparison of the six queries | Quasi-experiment: about 2 weeks before and 6 weeks after, control queries on the same page, difference-in-differences; CausalImpact only if impressions suffice | Plain before/after cannot separate updates, seasonality and concurrent changes; page-level split tests need many similar pages |
| Success = observed first-page appearances | Success criteria written down **before** post-publication data (draft below); wording "consistent with", not "proves" | Single page, single domain, mixed bundle of changes |
| Structured data (A04) | Keep the corrected JSON-LD. Do not expect ranking or rich-result benefit from FAQPage; do not add SoftwareApplication ratings without real reviews | FAQ rich results restricted/ended; SoftwareApplication rich result needs ratings or reviews |

### Tiered targets (draft, group to confirm before the first post-publication observation)
| Tier | Queries | Expectation within 8 weeks |
|---|---|---|
| T1 branded | PBBSmart; PBBSmart Technosmart | Achievable if the spelling rewrite is resolved |
| T2 narrow | modernisasi SISMIOP (already position 1 on Google, used as a stability check) | Maintain |
| T3 medium | aplikasi PBB untuk Bapenda; pengelolaan piutang PBB | Possible, not expected |
| T4 generic | sistem informasi PBB-P2 | Not expected within 8 weeks |

The fixed six-query set from the proposal is kept. Extra candidate queries ("SISMIOP berbasis web", "aplikasi PBB dan SISMIOP") go in a separate list and are reported separately. Draft success criterion per query–engine–device: top-10 organic result in at least 4 of 6 standardised observations over the last two weeks of the window, compared with the baseline sessions; secondary: Search Console average position and impressions, only if access is granted.

### Brand-name observation (2026-11-26, manual, one observation)
Query "PBBSmart" on Google Indonesia (`hl=id&gl=id&pws=0`), observed by a group member in a Chrome window. Caveats: not confirmed to be a logged-out private window; Google displayed the location as Sleman, so results may be personalised or local; a single observation, not a trend.

- Google rewrote the query: "Ini adalah hasil untuk *PBB Smart*. Atau telusuri PBBSmart". The rewrite seen in the 25 Nov baseline is confirmed.
- The top organic results visible on screen were other regional-government services: Jogja Smart Service (jss.jogjakota.go.id), SMARTPBB Tarakan (smartpbb.tarakankota.go.id) and SMART-PBB Bangka Selatan (pbb.bangkaselatankab.go.id). Google's AI summary described "SMART PBB" as a PBB-P2 information and payment service used by several regional governments. The product's own page was not among the results visible in the screenshot (the baseline recorded it as outside the top 10).
- Interpretation (inference, not proof): the problem is probably not only a typo. "Smart PBB" is already a generic or shared name used by several government services, so Google has little reason to treat "PBBSmart" as a distinct brand. Choosing between "PBBSmart" and "PBB Smart" is therefore unlikely to fix it on its own; a distinguishing element attached to the brand (for example the company name Technosmart, consistently on the page, in `Organization` markup and in third-party mentions) is a better hypothesis. The product owner decides the name.
- Follow-up tests, run 2026-11-26 in the assistant's built-in browser pane (logged out: Google showed a "Login" button; location still shown as Sleman; same `hl=id&gl=id&pws=0`; first results page only, one run each):

| Query | Rewritten by Google? | pbb.technosmart.id on result page 1? | Notes |
|---|---|---|---|
| PBBSmart | Yes, "Ini adalah hasil untuk PBB Smart" | No | Top results: a vendor blog (Sawarga Digital, "Jasa Aplikasi Smart PBB …"), Tarakan, Bangka Selatan; AI summary describes "SMART PBB" generically |
| "PBBSmart" (quotes) | Yes, still "PBB Smart" | No | Quotes did not stop the rewrite; Tarakan app, news, forums, unrelated "PBB smart" pages |
| PBBSmart Technosmart | Yes, "PBB Smart Technosmart" | **Yes, first result**, with simpbb.technosmart.id (SIM-PBB staff login) and technosmart.id also shown | The title Google shows for the page is the **Version 0 title** ("Aplikasi PBB-P2 & SISMIOP Modern Berbasis Web \| PBBSmart!"), so Version 1 has not been crawled (expected: not deployed) |

- Reading (inference): the page is indexed and is found when the company name is added, so the main gap is the bare brand name competing with the generic "Smart PBB". This differs from the 25 Nov baseline, which recorded "PBBSmart Technosmart" as not in the top 10 on Google; the difference is not explained (different time, state, or ranking variation after the November core update) and shows why repeated observations are needed rather than a single snapshot. Quotes do not prevent the rewrite, so they cannot be used as a workaround in the observation protocol.
- New fact for the naming question: the owner also runs a separate sign-in portal named "SIM-PBB" at simpbb.technosmart.id. This is the likely origin of the "SIM-PBB SMART" vs "PBBSmart!" inconsistency (A01); confirm with the product owner which name is the product name and which is the login portal.
- Still to do: repeat these observations on mobile and at least on a second day; check Bing in the same way.

### Confounders to record
- Google core updates: November 2026 (reported finished about 24 Nov, medium confidence, from summaries of Google's status dashboard) and a December 2026 core update announced in advance. The 25 Nov baseline was taken right after the November update, so repeat the baseline a few days later and log update dates next to results.
- Personalisation and location; index lag (days to weeks, Google gives hours to months for effects); a copy hosted on another domain cannot be compared on ranking with the official domain (domain age and authority).

### New open items (not done)
- Ask the product owner for Search Console and Bing Webmaster access.
- ~~Test whether Google shows "Showing results for PBB Smart"~~ — yes, observed 2026-11-26 (see "Brand-name observation"); still to repeat logged-out and with quotes. Decide the official spelling and a distinguishing element (for example the company name) with the product owner.
- Add `WebSite` (`name`, `alternateName`) and `Organization` (`sameAs`) markup on the homepage once the spelling and profile URLs are decided; not implemented yet.
- Audit unverifiable claims (C01–C03 in `docs/claim-register.md`).
- Repeat the search baseline after the core update has settled.

## Live comparison: official page vs test copy (2026-11-26)

The Version 1 build is hosted as a test copy at https://pbbsmart.netlify.app (Netlify, `noindex, nofollow`, visible "test version" notice, dummy contact `mailto:demo@example.com`, own canonical; built with `scripts/build-variant.js`, see `docs/deploy-test-variant.md`). It is compared with the official page https://pbb.technosmart.id/ (Version 0) over the real internet from one machine, Lighthouse 13.6.0, 5 runs per cell, runs interleaved, median (range). Categories measured: performance, accessibility, best practices. SEO is excluded on purpose: the copy is `noindex`, which Lighthouse scores as a failure.

| Preset | Page | Performance | Accessibility | Best practices | FCP (ms) | LCP (ms) | CLS | Transfer | Failing audits |
|---|---|---|---|---|---|---|---|---|---|
| Desktop | Official (V0) | 94 (90–94) | 88 | 96 | 900 | 1457 (1433–1771) | 0.000 | 935 KB | color-contrast, heading-order, select-name, errors-in-console |
| Desktop | Copy (V1) | 96 (96–99) | **100** | **100** | 789 | 1225 (785–1283) | 0.000 | 279 KB | none |
| Mobile | Official (V0) | 73 (73–73) | 88 | 96 | 2623 | 6561 (6496–6701) | 0.000 | 935 KB | same four |
| Mobile | Copy (V1) | 86 (84–91) | **100** | **100** | 1892 | 4020 (3296–4128) | 0.000 | 397 KB | none |

Notes and limits
- Mobile: performance +13 points, LCP about 2.5 s faster, transfer −58 %; accessibility 88 → 100; the four failing audits of the official page are gone.
- Desktop: the performance difference (94 vs 96) is within run-to-run variation; the clear differences are accessibility, best practices and transfer size (−70 %). The desktop copy runs were taken at the copy's first address (luminous-jalebi-9fcf56.netlify.app) before the site was renamed; the content was identical apart from the canonical, `og:url` and JSON-LD URLs. Mobile runs are from the final address.
- Hosting differs (the official page sits behind Cloudflare, the copy on Netlify), so part of the gap, mainly in timing, can come from hosting rather than from the page. Transfer size, accessibility and best-practice results do not depend on hosting.
- Lab data from one machine and one session. No field data (CrUX) was compared.
- This is a **technical** comparison only. It says nothing about search ranking: the copy is `noindex`, lives on a different domain with no history, and its content duplicates the official page. See "Plan revision after an evidence review".

## Rebuild
```bash
npm ci
npm run build   # writes assets/site.min.css and assets/main.js
```
