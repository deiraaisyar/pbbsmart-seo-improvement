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
- Make desktop CLS robustly < 0.1 (one run at 0.109), add favicon, investigate `color-contrast` and `select-name`.
- 360 / 768 / 1440 px and 200 % zoom checks (TC08) — only the default width was inspected.
- Deployment to pbb.technosmart.id — needs push access to the repo owner's account.
- Google Search Console / Bing Webmaster data; Google Trends queries; search position observations.
- FAQ visible text vs JSON-LD text were not diffed line by line.

## Rebuild
```bash
npm ci
npm run build   # writes assets/site.min.css and assets/main.js
```
