#!/usr/bin/env node
// Prints the JSON-LD blocks of index.html as one HTML snippet, ready to paste into
// https://validator.schema.org/ (Code snippet tab) or Google's Rich Results Test (Code tab).
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const blocks = [...html.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)].map((m) => m[0]);
blocks.forEach((b) => JSON.parse(b.replace(/<\/?script[^>]*>/g, ''))); // throws on invalid JSON
console.error(`${blocks.length} JSON-LD blocks, all valid JSON.`);
console.log(blocks.join('\n'));
