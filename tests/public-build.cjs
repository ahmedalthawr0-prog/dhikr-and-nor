'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.join(__dirname, '..', 'dist');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const site = require('../site.json').url.replace(/\/$/, '');
assert.ok(home.includes(`<link rel="canonical" href="${site}/">`));
assert.ok(fs.readFileSync(path.join(root,'privacy.html'), 'utf8').includes('الاستضافة هي GitHub Pages'));
const expected = new Set(['index.html','read.html','404.html','style.css','manifest.webmanifest','privacy.html','terms.html','robots.txt','sitemap.xml',
  'app.js','language.js','meanings.js','profile-store.js','splash.js','pwa.js','sw.js',
  'assets/evening-desert.jpg','assets/favicon.jpg','assets/home-banner.svg','assets/interface-valley.jpg','assets/launch-dawn-hq.webp','assets/launch-hero.jpg','assets/launch-ready-hq.webp','assets/logo.jpg','assets/morning-sunrise.svg','assets/og-image.jpg',
  'icons/apple-touch-icon.png','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png']);
const actual = fs.readdirSync(root,{recursive:true,withFileTypes:true}).filter(x=>x.isFile()).map(x=>path.relative(root,path.join(x.parentPath||x.path,x.name)).split(path.sep).join('/'));
assert.deepEqual([...actual].sort(),[...expected].sort(),'Deploy only the public runtime allowlist');
const runtime = [...home.matchAll(/(?:src|href)="([^"]+\?v=[^"]+)" integrity="sha384-([^"]+)"/g)];
assert.equal(runtime.length,7);
for (const [, ref, hash] of runtime) {
  const actualHash=crypto.createHash('sha384').update(fs.readFileSync(path.join(root,ref.split('?')[0]))).digest('base64');
  assert.equal(actualHash,hash,'Integrity matches '+ref);
}
for (const file of actual.filter(x=>x.endsWith('.js'))) {
  const source=fs.readFileSync(path.join(root,file),'utf8');
  assert.ok(source.includes('rights reserved to their owner'),file);
  assert.ok(!/\/\/[#@]\s*sourceMappingURL=/.test(source),file+' has no source map');
}
console.log('PASS: Official address, host notice, allowlisted runtime, no source maps and seven SHA-384 integrity checks.');
