import { test, expect } from '@playwright/test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { createServer, Server } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';

const build = resolve('/tmp/ns_v27_drive/review-build');
const receiptPath = resolve('/tmp/ns_v27_drive/review-build-receipt.json');
const sha256 = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');

const contentTypes: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml'
};

let server: Server;
let origin = '';
let checkedFiles: Map<string, Buffer>;

test.beforeAll(async () => {
  const receiptBytes = await readFile(receiptPath);
  const receipt = JSON.parse(receiptBytes.toString('utf8'));
  const files = await readdir(build, { recursive: true, withFileTypes: true });
  const filePaths = files.filter(item => item.isFile()).map(item => join(item.parentPath, item.name));
  assert.deepEqual(filePaths.map(path => path.slice(build.length + 1)).sort(), Object.keys(receipt.deploymentFiles).sort());
  checkedFiles = new Map(await Promise.all(filePaths.map(async path => {
    const body = await readFile(path);
    assert.equal(sha256(body), receipt.deploymentFiles[path.slice(build.length + 1)], path);
    return [path, body] as [string, Buffer];
  })));

  server = createServer((request, response) => {
    const path = new URL(request.url || '/', 'http://localhost').pathname;
    const relative = extname(path) ? path : path.replace(/\/?$/, '/index.html');
    const file = resolve(build, '.' + relative);
    if (!file.startsWith(build + sep)) {
      response.writeHead(400).end();
      return;
    }
    const body = checkedFiles.get(file);
    if (!body) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'Content-Type': contentTypes[extname(file)] || 'application/octet-stream' }).end(body);
  });
  await new Promise<void>(resolveListen => server.listen(0, '127.0.0.1', () => resolveListen()));
  const addr = server.address();
  origin = `http://127.0.0.1:${typeof addr === 'object' && addr ? addr.port : 0}`;
});

test.afterAll(async () => {
  if (server) {
    await new Promise<void>(resolveClose => server.close(() => resolveClose()));
  }
});

for (const width of [1440, 390]) {
  test(`W01: Industries 32-sector end-to-end matrix, export parity, reload and Back navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    const records = JSON.parse(checkedFiles.get(join(build, 'api/v1/industries.json'))!.toString('utf8')).records;
    const compare = (left: string, right: string) => left.localeCompare(right, 'en-NG', { numeric: true, sensitivity: 'base' });
    await page.goto(origin + '/sectors/');
    const form = page.locator('[data-collection="industries"]');
    const status = page.locator('[data-status]');
    const exportButton = form.getByRole('button', { name: 'Export results as JSON' });
    const visibleIDs = () => page.locator('[data-record-id]:visible').evaluateAll(entries => entries.map(node => (node as HTMLElement).dataset.recordId));
    const facetNames = ['sector', 'gap', 'maturity'];

    async function assertList(expectedList: any[], length = 12, offset = 0) {
      await expect(status).toHaveText(expectedList.length === 0 ? /^No matches/ : new RegExp('^' + expectedList.length + ' results?\\.'));
      await expect.poll(visibleIDs).toEqual(expectedList.slice(offset, offset + length).map(record => record.id));
    }

    async function setFilters(filters: Record<string, string>) {
      const url = new URL('/sectors/', origin);
      for (const [name, value] of Object.entries(filters)) if (value) url.searchParams.set(name, value);
      await page.goto(url.href);
    }

    function expected(filters: Record<string, string>, sort = 'title') {
      return records.filter((record: any) => Object.entries(filters).every(([name, value]) => !value || record[name] === value))
        .sort((left: any, right: any) => compare(left[sort], right[sort]));
    }

    await assertList(expected({}));
    if ((await form.locator('[data-filter-options]').getAttribute('open')) === null) {
      await form.getByText('More filters', { exact: true }).click();
    }
    await form.getByLabel('Sort by').selectOption('id');
    await assertList(expected({}, 'id'));
    await page.getByRole('button', { name: 'More results' }).click();
    await assertList(expected({}, 'id'), 12, 12);
    const destination = new URL(page.url());
    assert.equal(destination.searchParams.get('page'), '2');
    assert.equal(destination.searchParams.get('sort'), 'id');
    await page.locator('[data-record-id]:visible a').first().click();
    await page.goBack();
    await assertList(expected({}, 'id'), 12, 12);
    await page.locator('[data-record-id]:visible a').first().click();
    await page.getByRole('main').getByRole('link', { name: 'Browse industries', exact: true }).click();
    await assertList(expected({}, 'id'), 12, 12);
    await page.reload();
    await assertList(expected({}, 'id'), 12, 12);
    await page.getByRole('button', { name: 'Previous results' }).click();
    await assertList(expected({}, 'id'));

    for (const name of facetNames) {
      const values = await form.locator(`select[name="${name}"] option`).evaluateAll(options => options.map(option => (option as HTMLOptionElement).value).filter(Boolean));
      for (const value of values) {
        await setFilters({ [name]: value });
        await assertList(expected({ [name]: value }));
      }
    }
    const combinations = Array.from(new Map(records.map((record: any) => {
      const values = Object.fromEntries(facetNames.map(name => [name, record[name]]));
      return [JSON.stringify(values), values];
    })).values());
    for (const filters of combinations) {
      await setFilters({ ...filters, sort: 'id' });
      await assertList(expected(filters, 'id'));
    }

    const selected = records.find((record: any) => record.id === 'IND-01');
    const filters = Object.fromEntries(facetNames.map(name => [name, selected[name]]));
    await setFilters(filters);
    const [downloadEvent] = await Promise.all([page.waitForEvent('download'), exportButton.click()]);
    const download = JSON.parse((await readFile((await downloadEvent.path())!)).toString('utf8'));
    const matching = expected(filters);
    assert.equal(download.count, matching.length);
    assert.deepEqual(download.scope, filters);
    assert.deepEqual(download.records.map((record: any) => record.id), matching.map((record: any) => record.id));
    const publicFields = ['gap', 'id', 'kind', 'maturity', 'sector', 'status', 'title', 'url'];
    assert.deepEqual(download.records, matching.map((item: any) => Object.fromEntries(publicFields.map(field => [field, item[field]]))));

    await form.getByLabel('Industry or workflow').fill('Record that cannot exist');
    await form.getByRole('button', { name: 'Apply', exact: true }).click();
    await assertList([]);
    await expect(exportButton).toBeDisabled();
    await form.getByRole('button', { name: 'Clear' }).click();
    await assertList(expected({}));
    assert.equal(new URL(page.url()).search, '');

    await page.route('**/api/v1/industries.json', route => route.fulfill({ status: 503, body: 'Unavailable' }), { times: 1 });
    await page.goto(origin + '/sectors/');
    await expect(status).toHaveText(/temporarily unavailable/);
    await form.getByRole('button', { name: 'Apply', exact: true }).click();
    await assertList(expected({}));
  });
}
