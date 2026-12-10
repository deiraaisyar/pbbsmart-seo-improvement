# PBB Smart (PBBSmart!)

**Live site: [pbbsmart.netlify.app](https://pbbsmart.netlify.app)**

University project for Kapita Selekta Rekayasa Perangkat Lunak dan Data (PACS262508), Universitas Gadjah Mada, 2026: *Evaluating Website Optimization to Improve PBBSmart!'s Search Visibility in Indonesia*.

## Members

- Deira Aisya Refani
- Naila Salma Yusroini

## About

PBBSmart! is a web application for managing PBB-P2 (Indonesia's rural and urban land and building tax) at regional revenue agencies (Bapenda). This repository holds an optimised copy of its landing page, based on [technosmart-id/pbb-landing](https://github.com/technosmart-id/pbb-landing) by Ariefan Dipokusumo Wibowo.

This is not the official website. The official site is [pbb.technosmart.id](https://pbb.technosmart.id).

The site is static HTML, CSS and JavaScript: a home page and eight guide pages in Indonesian. The village illustration was generated with AI in Canva; the objects and figures on it are fictional sample data.

## What was optimised

- Technical SEO: robots.txt, sitemap, canonical URLs, structured data, Search Console
- On-page SEO: titles, descriptions, headings and one product name, also written "PBB Smart"
- Content: eight guide pages linked from every page
- Performance and accessibility: lighter assets, contrast, labels, keyboard support
- Interface: an illustrated five-stage PBB-P2 workflow

No improvement in search ranking is claimed.

## Guide pages

| Page | Topic |
|---|---|
| [Istilah PBB-P2](https://pbbsmart.netlify.app/istilah-pbb-p2/) | Glossary |
| [Alur kerja PBB-P2](https://pbbsmart.netlify.app/alur-kerja-pbb-p2/) | Workflow from data collection to arrears |
| [SISMIOP](https://pbbsmart.netlify.app/sismiop-adalah/) | Definition |
| [NOP](https://pbbsmart.netlify.app/nop-pbb-p2-adalah/) | Tax object number |
| [NJOPTKP](https://pbbsmart.netlify.app/njoptkp-adalah/) | Non-taxable value |
| [Piutang PBB-P2](https://pbbsmart.netlify.app/piutang-pbb-p2-adalah/) | Receivables |
| [Rekonsiliasi pembayaran](https://pbbsmart.netlify.app/rekonsiliasi-pembayaran-pbb-p2/) | Payment reconciliation |
| [NIR dan ZNT](https://pbbsmart.netlify.app/nir-zona-nilai-tanah-pbb-p2/) | Land value zones |

## Source structure

```
index.html            home page
*/index.html          guide pages (generated from scripts/pages.json)
assets/               stylesheets, scripts and images
scripts/              page generator, deploy build and checks
docs/                 audit, claim register, handover and research notes
evidence/             screenshots used as evidence
```

## Branches

| Branch | Content |
|---|---|
| `main` | The published website files only |
| `development` | Complete source code: pages, assets, build scripts and project documents |
| `original-ariefan` | The original landing page, kept for comparison |

## Deployment through GitHub

Requirements: Git and Node.js. There are no packages to install.

1. Get the source.

   ```bash
   git clone -b development https://github.com/deiraaisyar/pbbsmart-seo-improvement.git source
   git clone -b main https://github.com/deiraaisyar/pbbsmart-seo-improvement.git site
   ```

2. Edit the files in `source`, then build. The result is written to `source/dist/`.

   ```bash
   cd source
   npm run build:variant -- --site-url=https://pbbsmart.netlify.app --contact-url=mailto:demo@example.com --index --no-notice --gsc-file=google7781b8eb2d05999c.html
   npm run check:faq
   ```

3. Push the source to `development`.

   ```bash
   git add -A
   git commit -m "Describe the change"
   git push origin development
   ```

4. Copy the build into `site` and push it to `main`.

   ```bash
   rsync -a --delete --exclude=.git --exclude=README.md dist/ ../site/
   cd ../site
   git add -A
   git commit -m "Deploy"
   git push origin main
   ```

5. Publish. Download `main` (or use the `site` folder) and drop it on the **Deploys** page of the Netlify project.

   Automatic deployment is possible but not switched on: link this repository to the Netlify project, set the production branch to `main`, leave the build command empty and set the publish directory to the repository root. Each push to `main` then publishes the site.

## Getting the site into Google Search

1. Open [Google Search Console](https://search.google.com/search-console) and add a **URL prefix** property for `https://pbbsmart.netlify.app/`.
2. Choose verification by **HTML file**. Keep the file in the published site (the `--gsc-file` option above does this), deploy, then click **Verify**.
3. Open **Sitemaps** and submit `sitemap.xml`.
4. Open **URL Inspection**, paste the home page address and click **Request Indexing**. Repeat for each guide page. There is a daily limit.
5. Check the status in URL Inspection after a few days. "Crawled - currently not indexed" means Google has fetched the page but not yet added it.
6. Once indexed, search for `pbbsmart.netlify.app` while signed out to confirm that the page appears.

Indexing can take days to weeks. Being indexed does not guarantee a high position.
