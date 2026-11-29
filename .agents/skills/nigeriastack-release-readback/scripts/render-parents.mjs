import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';

import { chromium } from '@playwright/test';

const parents = {
  '/': 'home',
  '/sectors': 'industries',
  '/protocols': 'protocols',
  '/rfcs': 'specifications',
  '/conformance': 'conformance',
  '/atlas': 'atlas',
  '/governance': 'governance',
};
const widths = [320, 390, 768, 1440];
const mimeTypes = {
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8',
  png: 'image/png',
  svg: 'image/svg+xml',
};
const { values } = parseArgs({
  options: {
    dist: { type: 'string' },
    'build-receipt': { type: 'string' },
    out: { type: 'string' },
    chromium: { type: 'string' },
  },
});
assert(values.dist && values['build-receipt'] && values.out,
       'Provide --dist DIST --build-receipt RECEIPT --out NEW_DIRECTORY');

const dist = resolve(values.dist);
const out = resolve(values.out);
const receiptBytes = await readFile(values['build-receipt']);
const receipt = JSON.parse(receiptBytes);
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const pageFile = route => route === '/' ? 'index.html' : route.slice(1).replace(/\/$/u, '') + '/index.html';

function servingFile(pathname) {
  const path = decodeURIComponent(pathname);
  const exact = path.slice(1);
  if (Object.hasOwn(receipt.deploymentFiles, exact)) return exact;
  return pageFile(path);
}

const serverFailures = [];
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    const file = servingFile(pathname);
    if (!Object.hasOwn(receipt.deploymentFiles, file)) {
      response.writeHead(404).end();
      return;
    }
    assert(!file.split('/').includes('..'), 'Invalid serving path');
    const data = await readFile(resolve(dist, file));
    assert.equal(digest(data), receipt.deploymentFiles[file], `Serving bytes differ at ${file}`);
    response.writeHead(200, { 'Content-Type': mimeTypes[file.split('.').at(-1)] || 'application/octet-stream' });
    response.end(data);
  } catch (error) {
    serverFailures.push(error.message);
    response.writeHead(500).end();
  }
});

async function browserPath() {
  const selected = values.chromium || process.env.NS_CHROMIUM_PATH;
  if (selected) return selected;
  try {
    await access(chromium.executablePath());
    return chromium.executablePath();
  } catch {
    await access('/usr/bin/chromium');
    return '/usr/bin/chromium';
  }
}

await mkdir(out);
await new Promise((ready, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', ready);
});
let browser;
try {
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ executablePath: await browserPath(), args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const artboards = [];
  for (const width of widths) {
    const height = width < 768 ? 900 : 1080;
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    for (const [route, slug] of Object.entries(parents)) {
      pageErrors.length = 0;
      const reply = await page.goto(origin + route, { waitUntil: 'networkidle' });
      assert.equal(reply.status(), 200, `Navigation failed at ${route}`);
      const htmlSha256 = digest(await reply.body());
      assert.equal(htmlSha256, receipt.renderedPageSha256[route], `HTTP bytes differ at ${route}`);
      const observed = await page.evaluate(async () => {
        await document.fonts.ready;
        const [heading] = document.querySelectorAll('main h1');
        return {
          heading: heading?.textContent.trim(),
          headingCount: document.querySelectorAll('main h1').length,
          viewport: document.documentElement.clientWidth,
          width: document.documentElement.scrollWidth,
          notices: document.querySelectorAll('footer .footer-notice').length,
          styles: [...document.styleSheets].map(sheet => sheet.href).filter(Boolean),
        };
      });
      assert.equal(observed.headingCount, 1, `Expected one H1 at ${route}`);
      assert(observed.heading, `Missing heading at ${route}`);
      assert.equal(observed.notices, 1, `Expected footer notice at ${route}`);
      assert(observed.styles.length, `Missing applied style at ${route}`);
      assert(observed.viewport >= observed.width, `Document overflow at ${route} and ${width}px`);
      assert.deepEqual(pageErrors, [], `Browser errors at ${route}`);
      const filename = `${slug}-${width}.png`;
      const capture = await page.screenshot({ path: resolve(out, filename), fullPage: true, animations: 'disabled' });
      artboards.push({ route, viewport: { width, height }, heading: observed.heading, htmlSha256,
                       screenshot: filename, screenshotSha256: digest(capture) });
    }
    await page.close();
  }
  assert.deepEqual(serverFailures, []);
  const result = {
    status: 'PASS', parentPages: Object.keys(parents).length,
    buildReceiptSha256: digest(receiptBytes), chromium: browser.version(), artboards,
  };
  await writeFile(resolve(out, 'parent-readback.json'), JSON.stringify(result, null, 2) + '\n', { flag: 'wx' });
  console.log(JSON.stringify({ status: result.status, parentPages: result.parentPages, artboards: artboards.length,
                               buildReceiptSha256: result.buildReceiptSha256 }));
} finally {
  await browser?.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
