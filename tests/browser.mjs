// Run after the production Jekyll build with Node 24 and Chrome on Linux.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { EventEmitter, once } from 'node:events';
import { globSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';

// Serve only built files and support the extensionless permalinks used by Pages.
const files = new Set(globSync('**/*', { cwd: '_site', exclude: ['**/.*'] }));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const path = req.url.split('?')[0].slice(1) || 'index.html';
  const file = [path + '.html', path + '/index.html', path].find(f => files.has(f) && types[extname(f)]);
  if (!file) return res.writeHead(404).end();
  res.setHeader('Content-Type', types[extname(file)] + '; charset=utf-8');
  res.end(readFileSync(join('_site', file)));
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;

// Chrome DevTools Protocol over private pipes, with a fresh profile per run.
const profile = mkdtempSync(join(tmpdir(), 'training-site-'));
const chrome = spawn(process.env.CHROME_BIN || 'google-chrome', [
  '--headless', '--remote-debugging-pipe', '--user-data-dir=' + profile,
  '--no-first-run', '--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND,EXCLUDE 127.0.0.1'
], { stdio: ['ignore', 'ignore', 'inherit', 'pipe', 'pipe'] });
const events = new EventEmitter();
let sessionId, seq = 0, buffer = '';
chrome.stdio[4].setEncoding('utf8').on('data', chunk => {
  const messages = (buffer + chunk).split('\0');
  buffer = messages.pop();
  for (const message of messages) {
    const packet = JSON.parse(message);
    events.emit(packet.method || String(packet.id), packet);
  }
});
const wait = name => once(events, name, { signal: AbortSignal.timeout(15000) });
async function send(method, params = {}) {
  const id = ++seq;
  const reply = wait(String(id));
  chrome.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0');
  const [{ error, result }] = await reply;
  assert.ok(!error, method + ': ' + error?.message);
  return result;
}
async function evaluate(fn) {
  const { result, exceptionDetails } = await send('Runtime.evaluate', {
    expression: '(' + fn.toString() + ')()', returnByValue: true
  });
  assert.ok(!exceptionDetails, result.description || 'Browser evaluation failed');
  return result.value;
}
async function visit(path) {
  const loaded = wait('Page.loadEventFired');
  await send('Page.navigate', { url: origin + path });
  await loaded;
  assert.ok(await evaluate(() => document.querySelector('main h1') && document.styleSheets.length > 0),
    'Missing page or stylesheet at ' + path);
}

try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  ({ sessionId } = await send('Target.attachToTarget', { targetId, flatten: true }));
  await send('Page.enable');
  const external = [];
  events.on('Fetch.requestPaused', ({ params: { requestId, request } }) => {
    if (new URL(request.url).origin === origin) {
      void send('Fetch.continueRequest', { requestId });
    } else {
      external.push(request.url);
      void send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' })
        .then(() => events.emit('requestBlocked', request.url));
    }
  });
  await send('Fetch.enable');

  const pages = [...files].filter(f => f.endsWith('.html')).map(f => '/' + f.replace(/(?:^index|\/index)?\.html$/, ''));
  const anchors = new Map();
  const linksToCheck = [];
  for (const width of [360, 768, 1280]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 800, deviceScaleFactor: 1, mobile: width === 360 });
    for (const path of pages) {
      await visit(path);
      if (path === '/') {
        assert.ok(await evaluate(() => [...document.querySelectorAll('.timeline time')].every(
          time => time.offsetHeight <= Math.ceil(parseFloat(getComputedStyle(time).lineHeight)))),
        'Timestamps must fit on one line at ' + width);
      }
      if (width === 360 && path === '/') {
        assert.ok(await evaluate(() => {
          const menu = document.querySelector('.compact details');
          const link = menu.querySelector('a[href="/examples"]');
          if (link.checkVisibility()) return false;
          menu.querySelector('summary').click();
          const reachable = link.checkVisibility();
          menu.querySelector('summary').click();
          return reachable && !link.checkVisibility();
        }), 'Compact navigation does not open and close');
      }
      if (width === 360) {
        const { ids, links } = await evaluate(() => ({
          ids: Array.from(document.querySelectorAll('[id]'), e => e.id),
          links: Array.from(document.querySelectorAll('a[href],link[rel="stylesheet"],script[src]'), e => e.href || e.src)
        }));
        assert.equal(new Set(ids).size, ids.length, 'Duplicate ID on ' + path);
        anchors.set(path, new Set(ids));
        for (const url of links) {
          const link = new URL(url);
          if ([origin, 'https://site.cacontology.projectvic.org'].includes(link.origin)) linksToCheck.push({ path, link });
        }
      }
      const actual = await evaluate(() => document.documentElement.scrollWidth);
      assert.ok(actual <= width, `${path} spans ${actual}px at ${width}px`);
    }
    console.log(`Checked ${pages.length} pages at ${width}px`);
  }

  const broken = [];
  for (const { path, link } of linksToCheck) {
    const target = decodeURIComponent(link.pathname);
    if (extname(target) && !target.endsWith('.html') && files.has(target.slice(1))) continue;
    const ids = anchors.get(target.replace(/\.html$/, ''));
    if (!ids || (link.hash && !ids.has(decodeURIComponent(link.hash.slice(1))))) {
      broken.push(path + ' → ' + target + link.hash);
    }
  }
  assert.deepEqual(broken, [], 'Broken local links or fragments');
  console.log('Checked', linksToCheck.length, 'local links including fragments');

  const links = () => Array.from(document.querySelectorAll('main a'), a => a.pathname);
  await visit('/developers');
  assert.ok((await evaluate(links)).includes('/developers/recipes'), 'Missing SDK recipes');
  await visit('/');
  const paths = await evaluate(links);
  for (const role of ['/investigators', '/ontologists', '/developers']) assert.ok(paths.includes(role), role);
  assert.ok(await evaluate(() => document.querySelector('#consent-banner').checkVisibility()));
  await evaluate(() => document.querySelector('#consent-reject').click());
  await visit('/');
  assert.ok(await evaluate(() => !document.querySelector('#consent-banner').checkVisibility() && !document.querySelector('iframe')));
  assert.deepEqual(external, [], 'Third-party request before consent');

  // HTMLElement.click() alone does not focus the control like a user activation.
  await evaluate(() => {
    const trigger = document.querySelector('.video-embed button');
    trigger.focus();
    trigger.click();
  });
  assert.ok(await evaluate(() => document.querySelector('#consent-settings').matches(':modal')),
    'Video settings should open as a modal dialog');
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  assert.ok(await evaluate(() => !document.querySelector('#consent-settings').open), 'Escape did not dismiss the dialog');
  assert.ok(await evaluate(() => document.activeElement === document.querySelector('.video-embed button')),
    'Escape did not return focus to the video button');

  const toggleMedia = () => {
    document.querySelector('footer .js-open-privacy-settings').click();
    if (!document.querySelector('#consent-settings').checkVisibility()) throw Error('Privacy settings did not open');
    document.querySelector('#consent-media').click();
    document.querySelector('#consent-save').click();
    return document.querySelector('.video-embed iframe')?.src || null;
  };
  // Wait for Chrome to acknowledge the block before reloading the same page.
  const blocked = wait('requestBlocked');
  const url = await evaluate(toggleMedia);
  assert.match(url, /^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}(?:\?|$)/);
  assert.equal((await blocked)[0], url);
  await visit('/');
  assert.equal(await evaluate(() => document.querySelector('.video-embed iframe').src), url);
  assert.ok(external.length && external.every(request => request === url), 'Unexpected request with media consent');
  const count = external.length;
  assert.equal(await evaluate(toggleMedia), null, 'Video still present after revocation');
  await visit('/');
  assert.ok(await evaluate(() => !document.querySelector('iframe')));
  assert.equal(external.length, count, 'Third-party request after revocation');
  console.log('Verified training paths, default privacy, rejection, media opt-in and withdrawal');
} finally {
  server.close();
  server.closeAllConnections();
  if (chrome.exitCode === null && chrome.pid) {
    chrome.kill();
    await once(chrome, 'exit', { signal: AbortSignal.timeout(4000) }).catch(() => chrome.kill('SIGKILL'));
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
}
