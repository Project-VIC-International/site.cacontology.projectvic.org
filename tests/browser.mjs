// Run after the production Jekyll build with Node.js 26.15.1 LTS and Chrome on Linux.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { EventEmitter, once } from 'node:events';
import { globSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';

// Serve only built files and support the extensionless permalinks used by Pages.
const files = new Set(globSync('**/*', { cwd: '_site', exclude: ['**/.*'] }));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png' };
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
const wait = (name, timeout = 20000) => once(events, name, { signal: AbortSignal.timeout(timeout) })
  .catch(cause => { throw new Error('Timed out waiting for Chrome event ' + name, { cause }); });
async function send(method, params = {}) {
  const id = ++seq;
  // A fresh Chrome profile can take longer to start on a busy hosted runner.
  const reply = wait(String(id), sessionId ? 20000 : 60000);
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
  await Promise.all([
    wait('Page.loadEventFired'),
    send('Page.navigate', { url: origin + path })
  ]);
  assert.ok(await evaluate(() => document.querySelector('main h1') &&
    getComputedStyle(document.querySelector('header')).backgroundColor === 'rgb(15, 23, 42)' &&
    [...document.querySelectorAll('header nav')].filter(nav => nav.checkVisibility()).length === 1),
    'Missing content or active styles at ' + path);
}

async function pressEscape() {
  for (const type of ['keyDown', 'keyUp']) {
    await send('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  }
}

try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  ({ sessionId } = await send('Target.attachToTarget', { targetId, flatten: true }));
  const external = [];
  const errors = [];
  events.on('Runtime.exceptionThrown', ({ params: { exceptionDetails: e } }) => {
    errors.push(e.exception?.description || e.text);
  });
  events.on('Runtime.consoleAPICalled', ({ params: { type, args } }) => {
    if (type === 'error') errors.push(args.map(arg => arg.description || arg.value).join(' '));
  });
  events.on('Log.entryAdded', ({ params: { entry } }) => {
    // Intentionally blocked vendor traffic and Chrome's automatic favicon lookup are expected.
    if (entry.level !== 'error' || (entry.source === 'network' &&
      (external.includes(entry.url) || entry.url === origin + '/favicon.ico'))) return;
    errors.push(entry.text + ' ' + (entry.url || ''));
  });
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  events.on('Fetch.requestPaused', ({ params: { requestId, request } }) => {
    if (new URL(request.url).origin === origin) {
      void send('Fetch.continueRequest', { requestId });
    } else {
      external.push(request.url);
      void send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' })
        .then(() => events.emit('blocked:' + new URL(request.url).hostname, request.url));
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
      assert.ok(await evaluate(() => document.querySelector('footer .js-open-privacy-settings').checkVisibility()),
        'Consent script did not initialize on ' + path);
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
          link.focus();
          return link.checkVisibility() && document.activeElement === link;
        }), 'Compact navigation does not open');
        await pressEscape();
        assert.ok(await evaluate(() => !document.querySelector('.compact details').open &&
          document.activeElement === document.querySelector('.compact summary')), 'Compact menu Escape and focus');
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
      assert.ok(await evaluate(() => Array.from(document.querySelectorAll('main table')).every(table => {
        const region = table.closest('[role="region"][tabindex="0"]');
        if (!region?.getAttribute('aria-label')?.trim()) return false;
        if (!table.checkVisibility()) return true;
        region.focus({ preventScroll: true });
        if (document.activeElement !== region) return false;
        return region.scrollWidth <= region.clientWidth || ['auto', 'scroll'].includes(getComputedStyle(region).overflowX);
      })), `Inaccessible table on ${path} at ${width}px`);
      assert.deepEqual(errors, [], `Browser errors on ${path} at ${width}px`);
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
  await send('Emulation.setScriptExecutionDisabled', { value: true });
  await visit('/');
  assert.ok(await evaluate(() => {
    const controls = document.querySelectorAll('.js-open-privacy-settings, #consent-banner');
    return controls.length >= 3 && [...controls].every(element => !element.checkVisibility()) &&
      document.querySelector('a[href^="https://youtu.be/"]')?.checkVisibility() && !document.querySelector('iframe');
  }), 'With scripting off, keep the direct video link and hide the inactive controls');
  await send('Emulation.setScriptExecutionDisabled', { value: false });
  await visit('/');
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
  await pressEscape();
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
  const blocked = wait('blocked:www.youtube-nocookie.com');
  const url = await evaluate(toggleMedia);
  assert.match(url, /^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}(?:\?|$)/);
  assert.equal((await blocked)[0], url);
  await visit('/');
  assert.equal(await evaluate(() => document.querySelector('.video-embed iframe').src), url);
  assert.ok(external.length && external.every(request => request === url), 'Unexpected request with media consent');
  const count = external.length;
  assert.equal(await evaluate(toggleMedia), null, 'Video still present after revocation');
  assert.ok(await evaluate(() => document.querySelector('#consent-status').textContent.trim()),
    'Saving the settings must announce a status');
  await visit('/');
  assert.ok(await evaluate(() => !document.querySelector('iframe')));
  assert.equal(external.length, count, 'Third-party request after revocation');
  // Observe outgoing requests without allowing any of the vendor code to run.
  await evaluate(() => localStorage.removeItem('cac_consent_v1'));
  await visit('/');
  const hosts = ['www.googletagmanager.com', 'static.zdassets.com', 'www.youtube-nocookie.com'];
  const blockedAll = Promise.all(hosts.map(host => wait('blocked:' + host)));
  await evaluate(() => document.querySelector('#consent-accept-all').click());
  await blockedAll;
  assert.deepEqual(external.slice(count).map(request => new URL(request).hostname).sort(), hosts.sort(),
    'Unexpected third-party request with all optional services enabled');
  assert.deepEqual(errors, [], 'Browser errors during privacy and keyboard checks');
  console.log('Verified training paths, keyboard access, JS-off fallback, rejection, opt-in and withdrawal');
} finally {
  server.close();
  server.closeAllConnections();
  if (chrome.exitCode === null && chrome.pid) {
    chrome.kill();
    await once(chrome, 'exit', { signal: AbortSignal.timeout(4000) }).catch(() => chrome.kill('SIGKILL'));
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
}
