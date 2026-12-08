#!/usr/bin/env node
// Builds a deployable TEST VARIANT of the page into dist/ for hosting on your own (free) host,
// without pointing at the product owner's domain or WhatsApp number.
//
// Required:
//   --site-url=https://your-site.pages.dev     (or env SITE_URL)   canonical/OG/sitemap base URL
//   --wa=62812xxxxxxx                          (or env WA_NUMBER)  your own WhatsApp number, digits only
//   or --contact-url=mailto:you@example.com    (or env CONTACT_URL) any other contact link
// Optional:
//   --index          allow search engines to index the variant (default: noindex, nofollow)
//   --gsc-verification=TOKEN  (or env GSC_VERIFICATION) adds the Google Search Console
//                    "HTML tag" verification meta tag (token = the content="…" value)
//   --gsc-file=googleXXXXXXXXXXXXXXXX.html  (or env GSC_FILE) writes the Search Console
//                    "HTML file" verification file into dist/ (keep it in every later build)
//
//   --no-notice      omit the visible "test version, not the official site" bar (only with the owner's permission)
// Always applied: the owner's CNAME file is NOT copied.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'dist');
const OWNER_URL = 'https://pbb.technosmart.id';
const OWNER_WA = '62818269291';

const arg = (name) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : undefined;
};
const siteUrl = (arg('site-url') || process.env.SITE_URL || '').replace(/\/+$/, '');
const wa = (arg('wa') || process.env.WA_NUMBER || '').replace(/\D/g, '');
const contactUrl = arg('contact-url') || process.env.CONTACT_URL || '';
const showNotice = !process.argv.includes('--no-notice');
const indexable = process.argv.includes('--index') || process.env.INDEX === '1';
const gsc = (arg('gsc-verification') || process.env.GSC_VERIFICATION || '').trim();
const gscFile = (arg('gsc-file') || process.env.GSC_FILE || '').trim();

const fail = (msg) => { console.error(`build-variant: ${msg}`); process.exit(1); };
if (!/^https:\/\/[^/\s]+(\/[^\s]*)?$/.test(siteUrl)) fail('--site-url must be an https URL, e.g. https://your-site.pages.dev');
if (siteUrl === OWNER_URL) fail('--site-url must not be the product owner\'s domain');
if (!wa && !contactUrl) fail('give your own contact: --wa=62812xxxxxxx or --contact-url=mailto:you@example.com');
if (wa === OWNER_WA) fail('--wa must not be the product owner\'s number');
if (gscFile && !/^google[0-9a-f]{16}\.html$/.test(gscFile)) fail('--gsc-file must be the file name Search Console shows, like google0123456789abcdef.html');
if (gsc && !/^[A-Za-z0-9_-]{20,}$/.test(gsc)) fail('--gsc-verification must be the token only (the content="…" value of the Search Console HTML tag)');

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const mustReplace = (label, re, to, min) => {
  const n = (html.match(re) || []).length;
  if (n < min) fail(`expected at least ${min} match(es) for ${label}, found ${n}`);
  html = html.replace(re, to);
};

// 1. Contact links (demo buttons): replace the owner's WhatsApp link.
const waLink = /https:\/\/wa\.me\/62818269291\?text=[^"]*/g;
const text = encodeURIComponent('Halo, saya ingin menjadwalkan demo PBBSmart! (versi uji tugas kuliah).');
mustReplace('WhatsApp links', waLink, (contactUrl || `https://wa.me/${wa}?text=${text}`).replace(/&/g, '&amp;'), 4);

// An email or other non-WhatsApp contact must not be labelled as WhatsApp.
if (contactUrl && !contactUrl.includes('wa.me')) html = html.split('Jadwalkan Demo via WhatsApp').join('Jadwalkan Demo');

// 2. Own URLs (canonical, og:url, og:image, twitter:*, JSON-LD).
html = html.split(OWNER_URL).join(siteUrl);

// 3. Robots meta.
if (!indexable) {
  mustReplace('robots meta', /<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex, nofollow"', 1);
}

// 4. Visible notice + room for it above the footer.
const notice = !showNotice ? '' :
  '\n  <div role="note" style="position:fixed;left:0;right:0;bottom:0;z-index:60;background:#16222f;color:#f5f1e6;' +
  "font:600 12px/1.4 'Plus Jakarta Sans',system-ui,sans-serif;padding:8px 12px;text-align:center\">" +
  'Versi uji untuk tugas kuliah (Kapita Selekta RPLD, UGM) — bukan situs resmi PBBSmart!. ' +
  `<a href="${OWNER_URL}/" rel="noopener" style="color:#7ee2a8;text-decoration:underline">Situs resmi</a></div>\n`;
mustReplace('</body>', /<\/body>/, `${notice}</body>`, 1);
const gscMeta = gsc ? `  <meta name="google-site-verification" content="${gsc}" />\n` : '';
mustReplace('</head>', /<\/head>/, `${gscMeta}${showNotice ? '  <style>body{padding-bottom:44px}</style>\n' : ''}</head>`, 1);

const extraDirs = JSON.parse(fs.readFileSync(path.join(__dirname, 'pages.json'), 'utf8')).filter((d) => fs.existsSync(path.join(root, d, 'index.html')));
// 5. Write dist/.
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
// Search Console "HTML file" verification: the file content is "google-site-verification: <file name>".
if (gscFile) fs.writeFileSync(path.join(out, gscFile), `google-site-verification: ${gscFile}`);
const today = new Date().toISOString().slice(0, 10);
if (indexable) {
  fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  fs.writeFileSync(path.join(out, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...extraDirs.map((d) => d + '/')].map((u) => `  <url>\n    <loc>${siteUrl}/${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n`).join('')}</urlset>\n`);
} else {
  // Keep robots.txt permissive so crawlers can read the noindex meta tag; no sitemap in noindex mode.
  fs.writeFileSync(path.join(out, 'robots.txt'), 'User-agent: *\nAllow: /\n');
}

// 5b. Extra content pages (generated by scripts/build-pages.js): same rewrites as the home page.
for (const d of extraDirs) {
  let h = fs.readFileSync(path.join(root, d, 'index.html'), 'utf8');
  h = h.replace(waLink, (contactUrl || `https://wa.me/${wa}?text=${text}`).replace(/&/g, '&amp;'));
  h = h.split(OWNER_URL).join(siteUrl);
  if (!indexable) h = h.replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex, nofollow"');
  h = h.replace(/<\/body>/, `${notice}</body>`).replace(/<\/head>/, `${showNotice ? '  <style>body{padding-bottom:44px}</style>\n' : ''}</head>`);
  fs.mkdirSync(path.join(out, d), { recursive: true });
  fs.writeFileSync(path.join(out, d, 'index.html'), h);
}

// 6. Safety check: the owner's domain/number must only remain in the notice link.
const expected = showNotice ? 1 : 0;
const left = (fs.readFileSync(path.join(out, 'index.html'), 'utf8').match(new RegExp(OWNER_URL.replace(/\./g, '\\.'), 'g')) || []).length;
const leftWa = (html.match(new RegExp(OWNER_WA, 'g')) || []).length;
for (const d of extraDirs) {
  const c = (fs.readFileSync(path.join(out, d, 'index.html'), 'utf8').match(new RegExp(OWNER_URL.replace(/\./g, '\\.'), 'g')) || []).length;
  if (c !== expected) fail(`safety check failed: owner domain x${c} in ${d}/index.html (expected ${expected})`);
}
if (left !== expected || leftWa !== 0) fail(`safety check failed: owner domain x${left} (expected ${expected}), owner number x${leftWa} (expected 0)`);

console.log(`Built dist/ for ${siteUrl}`);
console.log(`  indexing: ${indexable ? 'ALLOWED (index, follow + sitemap)' : 'blocked (noindex, nofollow)'}`);
console.log(`  contact:  ${contactUrl || `https://wa.me/${wa}`}`);
console.log(`  search console verification tag: ${gsc ? 'added' : 'not added'}`);
console.log(`  search console verification file: ${gscFile || 'not added'}`);
console.log(`  notice:   ${showNotice ? 'visible "test version" bar added' : 'omitted (--no-notice)'}; owner CNAME not copied`);
