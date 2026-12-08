#!/usr/bin/env node
// Checks that the FAQPage JSON-LD in index.html matches the visible FAQ (#faq <details> blocks).
// Usage: node scripts/check-faq.js          -> report only (exit 1 on mismatch)
//        node scripts/check-faq.js --write  -> regenerate the FAQPage JSON-LD from the visible text
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(file, 'utf8');

const decode = (s) => s
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');
const text = (s) => decode(s.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' '))
  .replace(/\s+/g, ' ').replace(/\s+([.,;:!?)])/g, '$1').replace(/\(\s+/g, '(').trim();

const start = html.indexOf('<section id="faq"');
const end = html.indexOf('<section id="kontak"');
if (start < 0 || end < start) { console.error('FAQ section not found'); process.exit(2); }
const visible = [...html.slice(start, end).matchAll(/<details[\s\S]*?<\/details>/g)].map((m) => {
  const d = m[0];
  const q = text(d.match(/<summary[\s\S]*?<\/summary>/)[0]);
  const a = text(d.match(/<\/summary>([\s\S]*)<\/details>/)[1]);
  return { q, a };
});

const re = /(<script type="application\/ld\+json">)(\s*\{[^<]*"@type":\s*"FAQPage"[\s\S]*?)(<\/script>)/;
const m = html.match(re);
if (!m) { console.error('FAQPage JSON-LD not found'); process.exit(2); }
const ld = JSON.parse(m[2]).mainEntity.map((e) => ({ q: e.name, a: e.acceptedAnswer.text }));

const same = visible.length === ld.length && visible.every((v, i) => v.q === ld[i].q && v.a === ld[i].a);
if (process.argv.includes('--write')) {
  const doc = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: visible.map((v) => ({ '@type': 'Question', name: v.q, acceptedAnswer: { '@type': 'Answer', text: v.a } })),
  };
  const body = '\n  ' + JSON.stringify(doc, null, 2).split('\n').join('\n  ') + '\n  ';
  html = html.replace(re, (_, a, _b, c) => a + body + c);
  fs.writeFileSync(file, html);
  console.log(`Wrote ${visible.length} FAQ entries to JSON-LD.`);
  process.exit(0);
}
console.log(`visible: ${visible.length} questions, JSON-LD: ${ld.length} questions`);
if (!same) {
  visible.forEach((v, i) => {
    if (!ld[i]) console.log(`#${i + 1} missing from JSON-LD: ${v.q}`);
    else if (v.q !== ld[i].q) console.log(`#${i + 1} question differs`);
    else if (v.a !== ld[i].a) console.log(`#${i + 1} answer differs`);
  });
  console.error('MISMATCH: run "npm run check:faq -- --write" to regenerate the JSON-LD from the visible FAQ.');
  process.exit(1);
}
console.log('OK: FAQ JSON-LD matches the visible FAQ.');
