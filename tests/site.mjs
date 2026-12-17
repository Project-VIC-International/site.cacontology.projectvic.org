// Preserve published routes, archive files and release metadata through redesigns.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { globSync, readFileSync } from 'node:fs';

import { checkAssetUrls } from './assets.mjs';

const read = file => readFileSync(file, 'utf8');
const config = read('_config.yml');
const version = config.match(/^site_version: "([\d.]+)"$/m)[1];
const video = config.match(/^video_id: "([\w-]{11})"$/m)[1];
const domain = 'site.cacontology.projectvic.org';
for (const path of ['assets/brand/ProjVICLogos-03.svg', 'assets/brand/favicon-32x32.png', 'assets/main.css', 'DEPLOYMENT.md']) {
  assert.ok(readFileSync('_site/' + path).length, path);
}
assert.equal(read('_site/CNAME').trim(), domain);
assert.ok(read('CHANGELOG.md').includes('## v' + version));
const pages = new Map();
const routes = [
  '/',
  '/accessibility',
  '/caselinker',
  '/community',
  '/community/adopters',
  '/community/join',
  '/community/meetings',
  '/contact',
  '/developers',
  '/developers/ai-modeling',
  '/examples',
  '/getting-started',
  '/ontology',
  '/ontology/documentation',
  '/ontology/versioning',
  '/privacy',
  '/releases',
  '/resources',
  '/resources/downloads',
  '/resources/libraries',
  '/resources/presentations',
  '/resources/publications',
  '/resources/reference',
  '/investigators',
  '/ontologists',
  '/developers/recipes',
];
const sitemap = read('_site/sitemap.xml');
for (const file of globSync('**/*.html', { cwd: '_site' })) {
  const path = '/' + file.replace(/(?:^index|\/index)?\.html$/, '');
  const html = read('_site/' + file);
  checkAssetUrls(html);
  pages.set(path, html);
  assert.ok(html.includes('name="referrer" content="strict-origin-when-cross-origin"'), path);
  const policy = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1];
  assert.ok(policy?.includes("default-src 'self'") && policy.includes("object-src 'none'"), path);
  assert.doesNotMatch(policy, /script-src[^;]*(?:unsafe-|\*)/, path);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, path + ' needs one h1');
  assert.ok(html.includes('class="version">v' + version + '</span>'), path);
  assert.doesNotMatch(html, /{%|{{\s*(site\.|page\.|cac\.)|\uFFFD/, path);
}
for (const path of routes) {
  assert.ok(pages.has(path), 'Missing page ' + path);
  assert.ok(sitemap.includes('<loc>https://' + domain + path + '</loc>'), 'Missing from sitemap ' + path);
}
const home = pages.get('/');
assert.ok(home.includes('data-youtube-id="' + video + '"'));
for (const page of [home, pages.get('/resources/presentations')]) {
  assert.ok(page.includes('href="https://youtu.be/' + video + '"'));
}
assert.ok(home.includes('https://www.figma.com/deck/'));
for (const path of ['/', '/investigators', '/ontologists', '/developers']) {
  assert.match(pages.get(path), /href="\/caselinker(?:#[^"]*)?"/, 'Missing CaseLinker guide on ' + path);
}
assert.match(pages.get('/caselinker'), /href="https:\/\/caselinker\.up\.railway\.app(?:\/|")/);

// The 50 pre-release files come from 1c6641e. The two new timeline files
// match the CAC-Ontology v3.2.0 tag. Review any manifest changes explicitly.
const checksums = new Map();
for (const line of read('tests/downloads.sha256').trimEnd().split(/\r?\n/)) {
  const [, hash, file] = line.match(/^([0-9a-f]{64})  (examples\/.+)$/) || [];
  assert.ok(file && !checksums.has(file), 'Invalid or duplicate download entry ' + line);
  checksums.set(file, hash);
}
const downloads = globSync('examples/**/*.{ttl,rq}').map(file => file.replaceAll('\\', '/'));
assert.deepEqual(downloads.sort(), [...checksums.keys()].sort(), 'Review downloads.sha256 for added or removed files');
for (const file of downloads) {
  const source = readFileSync(file);
  assert.equal(createHash('sha256').update(source).digest('hex'), checksums.get(file), 'Changed source ' + file);
  assert.ok(source.equals(readFileSync('_site/' + file)), 'Changed download ' + file);
  assert.ok(pages.get('/examples').includes('href="/' + file + '"'), 'Unlisted download ' + file);
}
assert.ok(downloads.filter(f => f.endsWith('.ttl')).length >= 37);
assert.ok(downloads.filter(f => f.endsWith('.rq')).length >= 15);
console.log('Checked', pages.size, 'pages and', downloads.length, 'listed downloads for', version);
