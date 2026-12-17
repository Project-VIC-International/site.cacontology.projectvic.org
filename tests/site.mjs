// Preserve published routes, archive files and release metadata through redesigns.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8');
const config = read('_config.yml');
const version = config.match(/^site_version: "([\d.]+)"$/m)[1];
const video = config.match(/^video_id: "([\w-]{11})"$/m)[1];
const domain = 'site.cacontology.projectvic.org';
assert.equal(read('_site/CNAME').trim(), domain);
assert.ok(read('CHANGELOG.md').includes('## v' + version));
const pages = new Map();
const routes = [
  '/',
  '/accessibility',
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
  pages.set(path, html);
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
const downloads = globSync('examples/**/*.{ttl,rq}');
for (const file of downloads) {
  assert.ok(readFileSync(file).equals(readFileSync('_site/' + file)), 'Changed download ' + file);
  assert.ok(pages.get('/examples').includes('href="/' + file + '"'), 'Unlisted download ' + file);
}
assert.ok(downloads.filter(f => f.endsWith('.ttl')).length >= 37);
assert.ok(downloads.filter(f => f.endsWith('.rq')).length >= 15);
console.log('Checked', pages.size, 'pages and', downloads.length, 'listed downloads for', version);
