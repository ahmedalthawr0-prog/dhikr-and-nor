/* Prepare only the public runtime; source stays in the owner's Git repository. */
'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const vm = require('node:vm');
const { createHash } = require('node:crypto');
const { minify } = require('terser');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');

const pages = ['index.html', 'read.html', '404.html', 'style.css', 'manifest.webmanifest',
  'privacy.html', 'terms.html', 'robots.txt', 'sitemap.xml'];
const scripts = ['app.js', 'language.js', 'meanings.js', 'profile-store.js',
  'splash.js', 'pwa.js', 'sw.js'];
const assets = [
  'assets/evening-desert.jpg','assets/favicon.jpg','assets/home-banner.svg',
  'assets/interface-valley.jpg','assets/launch-dawn-hq.webp','assets/launch-hero.jpg',
  'assets/launch-ready-hq.webp','assets/logo.jpg','assets/morning-sunrise.svg',
  'assets/og-image.jpg','icons/apple-touch-icon.png','icons/icon-192.png',
  'icons/icon-512.png','icons/maskable-512.png'
];
const notice = '/*! Dhikr & Nur — original application code and design: rights reserved to their owner. Third-party material retains its applicable license. */';
const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/sw.js
  Cache-Control: no-cache

/index.html
  Cache-Control: no-cache

/
  Cache-Control: no-cache
`;

async function main() {
  // The official GitHub Pages URL is maintained in site.json.
  const { url: oldUrl } = JSON.parse(await fs.readFile(path.join(root, 'site.json'), 'utf8'));
  const provider = process.env.HOSTING_PROVIDER || 'github';
  const value = process.env.PUBLIC_SITE_URL || (provider === 'github' ? oldUrl : '');
  if (!value) throw new Error('Set PUBLIC_SITE_URL to the confirmed public HTTPS address.');
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash)
    throw new Error('PUBLIC_SITE_URL must be an HTTPS site URL without credentials or query.');
  const publicBase = url.href.replace(/\/$/, '');
  if (provider === 'github' && publicBase !== oldUrl.replace(/\/$/, ''))
    throw new Error('Keep the official GitHub Pages address in site.json.');
  if (provider !== 'github' && url.pathname !== '/')
    throw new Error('Alternative hosting requires a root HTTPS site URL.');

  await fs.rm(out, { recursive: true, force: true });
  await fs.mkdir(out, { recursive: true });
  for (const file of pages) {
    let source = await fs.readFile(path.join(root,file),'utf8');
    source = source.replaceAll(oldUrl.replace(/\/$/, ''), publicBase);
    if (file === 'privacy.html') {
      const hosts = {
        github: { name: 'GitHub Pages', privacy: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', label: 'GitHub' },
        cloudflare: { name: 'Cloudflare Pages', privacy: 'https://www.cloudflare.com/privacypolicy/', label: 'Cloudflare' },
        netlify: { name: 'Netlify', privacy: 'https://www.netlify.com/privacy/', label: 'Netlify' }
      };
      if (!Object.hasOwn(hosts, provider)) throw new Error('Unsupported hosting provider: ' + provider);
      const host = hosts[provider];
      source = source.replace('الاستضافة المستهدفة هي GitHub Pages', 'الاستضافة هي ' + host.name)
        .replace('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', host.privacy)
        .replace('سياسة GitHub', 'سياسة ' + host.label);
    }
    await fs.writeFile(path.join(out,file), source);
  }
  for (const file of scripts) {
    const source = await fs.readFile(path.join(root,file),'utf8');
    // Keep top-level names and property names: the existing classic scripts and
    // inline handlers share them. No eval, source maps or aggressive obfuscation.
    const result = await minify(source, {
      ecma: 2020, module: false, toplevel: false, compress: false,
      mangle: { toplevel: false },
      format: { ascii_only: false, comments: /@license|@preserve|^!/, preamble: notice },
      sourceMap: false
    });
    if (!result.code) throw new Error('Empty minified script: '+file);
    new vm.Script(result.code, { filename: file });
    await fs.writeFile(path.join(out,file), result.code+'\n');
  }
  for (const file of assets) {
    const destination = path.join(out,file);
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.copyFile(path.join(root,file),destination);
  }
  if (provider !== 'github') await fs.writeFile(path.join(out,'_headers'), headers);
  // Pin each external runtime script and the stylesheet to the bytes actually
  // published. Browsers reject mismatched files; the reader remains available.
  let index = await fs.readFile(path.join(out, 'index.html'), 'utf8');
  for (const file of [...scripts.filter(file => file !== 'sw.js'), 'style.css']) {
    const bytes = await fs.readFile(path.join(out, file));
    const hash = createHash('sha384').update(bytes).digest('base64');
    const attr = file === 'style.css' ? 'href' : 'src';
    const pattern = new RegExp(`(${attr}="${file.replace('.', '\\.')}\\?v=[^"]+")`, 'g');
    let matches = 0;
    index = index.replace(pattern, (_, original) => {
      matches++;
      return original + ' integrity="sha384-' + hash + '"';
    });
    if (matches !== 1) throw new Error('Expected one versioned runtime reference for ' + file);
  }
  await fs.writeFile(path.join(out, 'index.html'), index);

  // All files in the PWA's offline cache must be present in the deployable output.
  const sw = await fs.readFile(path.join(root,'sw.js'),'utf8');
  const match = sw.match(/const CORE=\[(.*?)\];/s);
  if (!match) throw new Error('Offline asset list not found');
  const offline = [...match[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
  for (const file of offline) if (file !== './') await fs.access(path.join(out,file));
  console.log('Prepared dist/ for '+publicBase+' (runtime only; no source maps or repository files).');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
