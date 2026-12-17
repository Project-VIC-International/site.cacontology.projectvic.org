// Run against the production build in a separate schedule. No third-party failures gate Pages.
import { globSync, readFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';

const links = new Set();
for (const path of globSync('_site/**/*.html')) {
  const html = readFileSync(path, 'utf8');
  for (const [, href] of html.matchAll(/<a\s[^>]*?href="(https:\/\/[^"]+)"/gi)) {
    const url = new URL(href.replaceAll('&amp;', '&'));
    if (url.hostname === 'site.cacontology.projectvic.org') continue;
    url.hash = '';
    links.add(url.href);
  }
}

async function get(url) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (response.ok) return response;
      await response.body?.cancel();
      if ([401, 403, 429].includes(response.status)) {
        console.warn('Manual check required for HTTP', response.status, url);
        return;
      }
      throw Error('HTTP ' + response.status);
    } catch (e) {
      if (attempt === 2) throw e;
      await delay(2000 * (attempt + 1));
    }
  }
}

// Check versioned file links in batches against the actual Git trees.
const trees = new Map();
async function verify(url) {
  const file = url.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/(blob|tree)\/([\w.-]+)\/(.+)$/);
  if (!file) {
    const response = await get(url);
    await response?.body?.cancel();
    return;
  }
  const [, repo, kind, ref, path] = file;
  const api = 'https://api.github.com/repos/' + repo + '/git/trees/' + ref + '?recursive=1';
  if (!trees.has(api)) {
    trees.set(api, get(api).then(async response => {
      if (!response) return null;
      const result = await response.json();
      if (result.truncated) return null;
      return new Map(result.tree.map(item => [item.path, item.type]));
    }));
  }
  const tree = await trees.get(api);
  if (!tree) {
    const response = await get(url);
    await response?.body?.cancel();
  } else if (tree.get(decodeURIComponent(path).replace(/\/$/, '')) !== kind) {
    throw Error('Absent from ' + ref);
  }
}
const queue = [...links];
let failed = 0;
await Promise.all(Array.from({ length: 3 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    try { await verify(url); }
    catch (e) {
      failed++;
      console.error(url, e.message);
    }
  }
}));
console.log('Checked', links.size, 'external destinations,', failed, 'failed.');
if (!links.size || failed) process.exitCode = 1;
