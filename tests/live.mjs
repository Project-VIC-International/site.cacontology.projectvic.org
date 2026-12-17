// Use the public Pages origin, not the repository build directory. Run from the repo root.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';

import { checkAssetUrls, versioned } from './assets.mjs';

const origin = 'https://site.cacontology.projectvic.org';
const read = path => readFileSync(path, 'utf8');
const version = read('_config.yml').match(/^site_version: "([\d.]+)"$/m)[1];

async function check(path, verify) {
  const url = new URL(path, origin);
  assert.equal(url.origin, origin);
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      assert.ok(response.ok, path + ' returned HTTP ' + response.status);
      assert.equal(new URL(response.url).origin, origin);
      verify(Buffer.from(await response.arrayBuffer()));
      return;
    } catch (error) {
      if (attempt === 7) throw error;
      await delay(2500 * (attempt + 1));
    }
  }
}
const isCurrent = bytes => {
  assert.ok(bytes.includes('class="version">v' + version + '</span>'), 'Waiting for v' + version);
  assert.ok(bytes.includes('id="main-content"'));
  checkAssetUrls(bytes);
};
await check('/', isCurrent);
const pages = new Set();
await check('/sitemap.xml', bytes => {
  for (const [, address] of bytes.toString().matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(address);
    assert.equal(url.origin, origin);
    pages.add(url.pathname);
  }
  for (const path of ['/investigators', '/developers', '/ontologists', '/caselinker']) assert.ok(pages.has(path), path);
});
const requests = [...pages].map(path => () => check(path, isCurrent));
const assets = ['assets/css/main.css', 'assets/js/consent.js', 'assets/brand/ProjVICLogos-03.svg',
  'assets/brand/favicon-32x32.png', 'assets/main.css', 'DEPLOYMENT.md'];
for (const path of assets) {
  const file = readFileSync(path);
  requests.push(() => check(versioned.get(path) || path, bytes =>
    assert.ok(bytes.equals(file), 'Unexpected live asset ' + path)));
}
const downloads = read('tests/downloads.sha256').trimEnd().split(/\r?\n/);
for (const record of downloads) {
  const [digest, path] = record.split('  ');
  requests.push(() => check(path, bytes => assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, path)));
}
await Promise.all(Array.from({ length: 4 }, async () => {
  while (requests.length) await requests.shift()();
}));
console.log('Verified live v' + version, pages.size, 'pages,', assets.length, 'assets and', downloads.length, 'downloads.');
