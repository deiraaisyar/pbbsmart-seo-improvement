# PBB Smart (PBBSmart!): SEO case study

**Live site: [PBB Smart](https://pbbsmart.netlify.app)**

*Evaluating Website Optimization to Improve PBBSmart!'s Search Visibility in Indonesia.* A university project for Kapita Selekta Rekayasa Perangkat Lunak dan Data, Universitas Gadjah Mada.

PBBSmart! is a web application for managing PBB-P2 (Indonesia's rural and urban land and building tax) at regional revenue agencies (Bapenda). This repository holds an optimised version of its landing page.

> This is a university copy, not the official website. The official site is [pbb.technosmart.id](https://pbb.technosmart.id).

## What was done

- **Technical SEO:** robots.txt, sitemap, canonical URLs, structured data (JSON-LD), Search Console monitoring
- **On-page SEO:** titles, descriptions, headings and consistent naming, including the "PBB Smart" spelling
- **Content:** eight guide pages with internal links
- **Performance and accessibility:** lighter assets, contrast, labels and keyboard support
- **Interface:** an illustrated five-stage PBB-P2 workflow. The illustration was generated with AI in Canva, and the objects and figures shown on it are fictional sample data

No search ranking improvement is claimed.

## Guides on the site (in Indonesian)

| Page | Topic |
|---|---|
| [Alur kerja PBB-P2](https://pbbsmart.netlify.app/alur-kerja-pbb-p2/) | Workflow from data collection to arrears |
| [Cara rekonsiliasi pembayaran](https://pbbsmart.netlify.app/rekonsiliasi-pembayaran-pbb-p2/) | Payment reconciliation |
| [Cara menentukan NIR dan ZNT](https://pbbsmart.netlify.app/nir-zona-nilai-tanah-pbb-p2/) | Land value zones |
| [SISMIOP](https://pbbsmart.netlify.app/sismiop-adalah/) | Definition |
| [NOP](https://pbbsmart.netlify.app/nop-pbb-p2-adalah/) | Definition |
| [NJOPTKP](https://pbbsmart.netlify.app/njoptkp-adalah/) | Definition |
| [Piutang PBB-P2](https://pbbsmart.netlify.app/piutang-pbb-p2-adalah/) | Definition |
| [Istilah PBB-P2](https://pbbsmart.netlify.app/istilah-pbb-p2/) | Glossary |

## Structure

```
index.html            home page
*/index.html          guide pages (generated, committed)
assets/               stylesheet, scripts and images
scripts/              page generator, deploy build and checks
docs/                 audit, claim register, handover and research notes
evidence/             screenshots used as evidence
```

## Build

The site is plain static HTML, CSS and JavaScript with no dependencies. Node.js is only needed for the scripts.

```bash
npm run build:variant -- --site-url=https://pbbsmart.netlify.app --contact-url=mailto:demo@example.com --index --no-notice
npm run check:faq
```

The deployable site is written to `dist/`. Add `--gsc-file=<name>.html` to keep a Search Console verification file in the build.
