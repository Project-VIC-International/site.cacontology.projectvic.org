// Both local and live tests must use the exact CSS and script URLs served to readers.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export const versioned = new Map(['assets/css/main.css', 'assets/js/consent.js'].map(path => {
  const digest = createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 16);
  return [path, '/' + path + '?v=' + digest];
}));

export function checkAssetUrls(html) {
  assert.ok(html.includes('href="' + versioned.get('assets/css/main.css') + '"'), 'Wrong stylesheet URL');
  assert.ok(html.includes('src="' + versioned.get('assets/js/consent.js') + '"'), 'Wrong consent script URL');
}
