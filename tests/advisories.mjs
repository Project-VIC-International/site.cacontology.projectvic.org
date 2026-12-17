// Compare each hash-pinned training dependency with the public GitHub Advisory Database.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const lines = readFileSync(new URL('requirements.txt', import.meta.url), 'utf8').trim().split(/\r?\n/);
// Hosted runners can exhaust the shared anonymous quota. Only the advisory
// step receives the job's read-only token. Local checks can still run without it.
const headers = { Accept: 'application/vnd.github+json' };
if (process.env.ADVISORY_TOKEN) headers.Authorization = 'Bearer ' + process.env.ADVISORY_TOKEN;

let findings = 0;
for (const line of lines) {
  if (!line.trim() || line.startsWith('#')) continue;
  const match = line.match(/^([\w.-]+)==([\w.-]+)\s+--hash=sha256:[0-9a-f]{64}$/);
  assert.ok(match, 'Expected an exact, SHA-256-pinned Python requirement');
  const spec = match[1] + '@' + match[2];
  const url = new URL('https://api.github.com/advisories');
  url.searchParams.set('ecosystem', 'pip');
  url.searchParams.set('affects', spec);
  const response = await fetch(url, {
    headers, redirect: 'error',
    signal: AbortSignal.timeout(20000)
  });
  assert.ok(response.ok, 'Advisory lookup failed for ' + spec + ' HTTP ' + response.status);
  const advisories = await response.json();
  assert.ok(Array.isArray(advisories));
  console.log(spec, advisories.length, 'advisories', advisories.map(item => item.ghsa_id));
  findings += advisories.length;
}
assert.equal(findings, 0, 'Resolve applicable Python advisories before publishing');
