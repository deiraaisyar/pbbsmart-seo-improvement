# PBB Smart (PBBSmart!): SEO test copy

**Live test site: [PBB Smart](https://pbbsmart.netlify.app)**

This is a university assignment (Kapita Selekta RPLD, Universitas Gadjah Mada) on improving the search visibility of a landing page for PBBSmart!, a web application for managing PBB-P2 (Indonesia's rural and urban land and building tax) at regional revenue agencies (Bapenda).

> This is a test copy, not the official website. The official site is [pbb.technosmart.id](https://pbb.technosmart.id).

## Guides on the test site (in Indonesian)

- [Cara rekonsiliasi pembayaran PBB-P2](https://pbbsmart.netlify.app/rekonsiliasi-pembayaran-pbb-p2/): payment reconciliation
- [Cara menentukan NIR dan ZNT PBB-P2](https://pbbsmart.netlify.app/nir-zona-nilai-tanah-pbb-p2/): average indicative value and land value zones
- [Alur kerja PBB-P2](https://pbbsmart.netlify.app/alur-kerja-pbb-p2/): workflow from data collection to arrears collection
- [Istilah PBB-P2](https://pbbsmart.netlify.app/istilah-pbb-p2/): glossary
- [SISMIOP](https://pbbsmart.netlify.app/sismiop-adalah/), [NOP](https://pbbsmart.netlify.app/nop-pbb-p2-adalah/), [NJOPTKP](https://pbbsmart.netlify.app/njoptkp-adalah/), [Piutang PBB-P2](https://pbbsmart.netlify.app/piutang-pbb-p2-adalah/): definitions

## What was changed for SEO

- Page titles, meta descriptions, headings and structured data (JSON-LD)
- The "PBB Smart" spelling in visible text, because Google rewrites "pbbsmart" to "pbb smart"
- Standalone guide pages with internal links, and a "Panduan" (guides) menu
- Sitemap, robots.txt and Google Search Console monitoring
- A redesigned interface (December 2026). The village illustration was generated with AI in Canva; objects and figures shown on it are fictional sample data

Ranking results are still being measured. No ranking improvement is claimed.

## Build

The site is plain static HTML. Node is only needed to build it.

```bash
npm install
node scripts/build-pages.js
npm run build:variant -- --site-url=https://pbbsmart.netlify.app --contact-url=mailto:demo@example.com --index --no-notice
```

The deployable site is written to `dist/`.
