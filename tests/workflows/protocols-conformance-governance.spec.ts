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
let receipt: any;

test.beforeAll(async () => {
  const receiptBytes = await readFile(receiptPath);
  receipt = JSON.parse(receiptBytes.toString('utf8'));
  const files = await readdir(build, { recursive: true, withFileTypes: true });
  const filePaths = files.filter(item => item.isFile()).map(item => join(item.parentPath, item.name));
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

const canonical = (page: any) => new URL(page.url()).pathname.replace(/\/$/, '') || '/';
const sourceLink = (page: any, name: string) => page.getByRole('main').getByRole('link', { name, exact: true });

test('W02: Protocols all 7 guides and 14 municipal modules through to RFC destination', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 850 });
  const protocolCases = [
    ['Check a digital record', 'sure-evidence', 'NS-RFC-005'],
    ['Share data with permission', 'clearam-consent', 'NS-RFC-006'],
    ['Recover after a timeout', 'confluence-gateway', 'NS-RFC-003'],
    ['Connect marketplaces and deliveries', 'marketlink-commerce', 'NS-RFC-007'],
    ['Define when a person must approve a change', 'givepower-agents', 'NS-RFC-008'],
    ['Keep a record during an outage', 'kioskbase-registries', 'NS-RFC-004'],
    ['Find and cite a legal provision', 'lawtree-ast', 'NS-RFC-013'],
  ];
  for (const [task, guide, rfc] of protocolCases) {
    await page.goto(origin + '/protocols/');
    await page.getByLabel('What do you need to do?').selectOption(task);
    await expect(page.locator('[data-status]')).toHaveText('1 result.');
    await page.locator('[data-results] a').click();
    assert.equal(canonical(page), '/protocols/' + guide);
    await expect(page.getByRole('main').getByText(/A runnable check for this revision has not been verified/)).toBeVisible();
    const source = await sourceLink(page, 'Read the source').getAttribute('href');
    assert.match(source!, new RegExp('/[0-9a-f]{40}/specs/rfcs/' + rfc + '-'));
    await page.locator(`main a[href="/rfcs/${rfc}"]`).click();
    assert.equal(canonical(page), '/rfcs/' + rfc);
    await expect(sourceLink(page, 'Read the source specification')).toHaveAttribute('href', source!);
    await page.goBack();
    await sourceLink(page, 'Browse protocol guides').click();
    await expect(page.getByLabel('What do you need to do?')).toHaveValue(task);
    await expect(page.locator('[data-status]')).toHaveText('1 result.');
  }
  const municipal = JSON.parse(checkedFiles.get(join(build, 'api/v1/municipal.json'))!.toString('utf8')).records;
  await page.goto(origin + '/protocols/');
  for (const mod of municipal) {
    await page.getByLabel('Choose a municipal workflow').selectOption(mod.id);
    await page.getByRole('button', { name: 'Show workflow' }).click();
    assert.equal(canonical(page), mod.url);
    await expect(page.locator('main a[href="/rfcs/NS-RFC-014"]')).toBeVisible();
    await page.goBack();
  }
});

test('W03: Conformance complete lifecycle (invalid input, sample payload, match/mismatch, edit invalidation, unsigned JSON export)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto(origin + '/conformance/');
  const form = page.locator('#local-verifier');
  const input = form.getByRole('textbox');
  const status = form.getByRole('status');
  const runButton = form.getByRole('button', { name: 'Run the check' });
  const download = form.getByRole('button', { name: 'Download unsigned result' });
  await expect(form.getByText(/Use sample data/)).toBeVisible();
  await input.fill('unparseable');
  await runButton.click();
  await expect(status).toHaveText('Enter valid JSON or load the example.');
  await expect(download).toBeHidden();
  await form.getByRole('button', { name: 'Load a sample' }).click();
  await expect(status).toHaveText(/Example loaded/);
  const example = JSON.parse(await input.inputValue());
  for (const [payload, expected, words] of [
    [example, 'pass', /Check passed/],
    [{ ...example, document: 'Different synthetic text' }, 'fail', /Check failed/],
  ] as const) {
    await input.fill(JSON.stringify(payload));
    await expect(download).toBeHidden();
    await expect(status).toBeEmpty();
    await runButton.click();
    await expect(status).toHaveText(words);
    const [dlEvent] = await Promise.all([page.waitForEvent('download'), download.click()]);
    const downloaded = JSON.parse((await readFile((await dlEvent.path())!)).toString('utf8'));
    assert.deepEqual(Object.keys(downloaded).sort(), ['check', 'checks', 'environment', 'intendedInput', 'result']);
    assert.deepEqual(downloaded.checks, { payloadShape: 'pass', sha256Digest: expected });
    assert.equal(downloaded.result, expected);
    assert.equal(downloaded.environment, 'browser');
    assert.equal(downloaded.intendedInput, 'synthetic');
  }
  await input.fill(JSON.stringify({ ...example, stray: true }));
  await expect(download).toBeHidden();
  await runButton.click();
  await expect(status).toHaveText(/Provide a document string/);
});

test('W04: Governance 6 Working Group paths (WG-01..WG-06), anchors, draft URL sanitization, and no-JS fallback', async ({ browser }) => {
  const contributionTypes = [
    ['proposal', 'Proposal', 'Draft a proposal'],
    ['erratum', 'Correction', 'Draft a correction'],
    ['concern', 'Public concern', 'Draft a concern'],
  ];
  function assertPublicIntake(href: string | null, group: string, type: string) {
    const destination = new URL(href!);
    assert.equal(destination.origin, 'https://github.com');
    assert.equal(destination.pathname, '/nigeriastack/nigeriastack.org/issues/new');
    assert.deepEqual([...destination.searchParams], [['title', group.toUpperCase() + ' — ' + type + ': ']]);
  }

  const context = await browser.newContext({ viewport: { width: 390, height: 850 } });
  const page = await context.newPage();
  const url = origin + '/governance/';
  await page.goto(url);
  const ids = receipt.governanceAnchors.map((entry: any) => new URL(entry.route, origin).hash.slice(1));
  assert.equal(ids.length, 4);
  for (const anchor of ids) {
    await page.goto(url + '#' + anchor);
    await expect(page.locator('[id="' + anchor + '"]')).toBeVisible();
  }
  const answers = await page.locator('details[data-answer]').evaluateAll(nodes => nodes.map(node => (node as HTMLElement).dataset.answer));
  assert.equal(answers.length, 15);
  for (const anchor of answers) {
    await page.goto(url + '#' + anchor);
    await expect(page.locator('[data-answer="' + anchor + '"]')).toHaveJSProperty('open', true);
    await expect(page.locator('[data-answer="' + anchor + '"] summary')).toBeFocused();
  }

  for (let n = 1; n <= 6; n++) {
    const group = 'wg-0' + n;
    for (const [value, title, label] of contributionTypes) {
      await page.goto(url + '#' + group);
      const disclosure = page.locator('#' + group);
      await expect(disclosure.locator('summary')).toBeFocused();
      await disclosure.getByRole('link', { name: label }).click();
      const draft = page.getByRole('form', { name: 'Prepare a local draft' });
      await expect(draft.getByLabel('Working Group')).toHaveValue(group);
      await expect(draft.getByLabel('Type of contribution')).toHaveValue(value);
      await draft.getByLabel('Problem', { exact: true }).fill('Private browser test marker, no real submission');
      await draft.getByRole('button', { name: 'Prepare draft' }).click();
      await expect(draft.getByRole('status')).toHaveText(/Draft prepared/);
      await expect(draft.getByLabel('Local draft')).toHaveValue(/Private browser test marker/);
      const intake = draft.getByRole('link', { name: 'Open public issue on GitHub' });
      assertPublicIntake(await intake.getAttribute('href'), group, title);
      await expect(intake).toHaveAttribute('target', '_blank');
      assert(!new URL(page.url()).searchParams.has('problem'));
    }
  }
  await context.close();

  const noJsContext = await browser.newContext({ viewport: { width: 390, height: 850 }, javaScriptEnabled: false });
  const noJsPage = await noJsContext.newPage();
  for (let n = 1; n <= 6; n++) {
    const group = 'wg-0' + n;
    await noJsPage.goto(url + '#' + group);
    const disclosure = noJsPage.locator('#' + group);
    const summary = disclosure.locator('summary');
    await summary.focus();
    if (!(await disclosure.evaluate(element => (element as HTMLDetailsElement).open))) await noJsPage.keyboard.press('Enter');
    await expect(disclosure).toHaveJSProperty('open', true);
    for (const [, type] of contributionTypes) {
      const intake = disclosure.getByRole('link', { name: 'Post a ' + type.toLowerCase() + ' on GitHub' });
      await expect(intake).toBeVisible();
      assertPublicIntake(await intake.getAttribute('href'), group, type);
    }
    await expect(disclosure.getByRole('link', { name: 'Draft a proposal' })).toBeHidden();
    await expect(noJsPage.locator('form[data-proposal-draft]')).toBeHidden();
  }
  await noJsContext.close();
});
