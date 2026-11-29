import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { chromium, expect } from '@playwright/test';

const [buildPath, receiptPath] = process.argv.slice(2);
if (!buildPath || !receiptPath) {
  throw new Error('Usage: node tests/telemetry/archive-workflows.mjs BUILD_DIR BUILD_RECEIPT');
}

const build = resolve(buildPath);
const receiptBytes = await readFile(receiptPath);
const receipt = JSON.parse(receiptBytes);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const files = await readdir(build, { recursive: true, withFileTypes: true });
const filePaths = files.filter(item => item.isFile()).map(item => join(item.parentPath, item.name));
assert.deepEqual(filePaths.map(path => path.slice(build.length + 1)).sort(), Object.keys(receipt.deploymentFiles).sort());
const checkedFiles = new Map(await Promise.all(filePaths.map(async path => {
  const body = await readFile(path);
  assert.equal(sha256(body), receipt.deploymentFiles[path.slice(build.length + 1)], path);
  return [path, body];
})));

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml'
};
const server = createServer((request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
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
const browser = await chromium.launch({
  executablePath: process.env.NS_CHROMIUM_PATH || '/usr/bin/chromium',
  args: ['--no-sandbox']
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = 'http://127.0.0.1:' + server.address().port;

const observations = [];
const errors = [];
const dataset = name => JSON.parse(checkedFiles.get(join(build, 'api/v1', name + '.json'))).records;
const sourceLink = (page, name) => page.getByRole('main').getByRole('link', { name, exact: true });
const canonical = page => new URL(page.url()).pathname.replace(/\/$/, '') || '/';

async function run(name, body, options) {
  const context = await browser.newContext(options);
  // Assertions inspect public handoff URLs. Never submit on the visitor's behalf.
  await context.route('https://**', route => route.abort());
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  try {
    await body(page);
    assert.deepEqual(pageErrors, []);
    observations.push(name);
  } catch (error) {
    errors.push({ name, error: error.stack });
  } finally {
    await context.close();
  }
}

async function downloadJSON(page, button) {
  const [download] = await Promise.all([page.waitForEvent('download'), button.click()]);
  return JSON.parse(await readFile(await download.path()));
}

async function home(page) {
  await page.goto(origin);
  const architecture = page.getByRole('region', { name: 'How systems connect' });
  await architecture.getByText('Open exchange protocols', { exact: true }).click();
  await expect(architecture.getByRole('link', { name: 'Find the relevant standards' }).filter({ visible: true })).toHaveAttribute('href', '/protocols');
  await architecture.getByRole('link', { name: 'The Hourglass reference model' }).click();
  assert.equal(canonical(page), '/rfcs/NS-RFC-001');
  await expect(sourceLink(page, 'Read the source specification')).toHaveAttribute('href', /\/[0-9a-f]{40}\/specs\/rfcs\/NS-RFC-001-/);
  await page.getByText('Read technical requirements', { exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Requirements', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Back to how systems connect' }).click();
  assert.equal(new URL(page.url()).hash, '#architecture');
  await sourceLink(page, 'Find a state or council').click();
  await page.getByLabel('Place name or directory code').fill('AMAC');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await expect(page.locator('[data-status]')).toHaveText('1 result.');
  await page.locator('[data-results] a').click();
  assert.equal(canonical(page), '/atlas/lga-774/FC/FC-AC-02');
  await expect(sourceLink(page, 'Read the council registry')).toHaveAttribute('href', /\/[0-9a-f]{40}\/content\/atlas\//);
  await sourceLink(page, 'Browse the Atlas').click();
  await expect(page.getByLabel('Place name or directory code')).toHaveValue('AMAC');
  await expect(page.locator('[data-status]')).toHaveText('1 result.');
}

async function conformance(page) {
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
  ]) {
    await input.fill(JSON.stringify(payload));
    await expect(download).toBeHidden();
    await expect(status).toBeEmpty();
    await runButton.click();
    await expect(status).toHaveText(words);
    const downloaded = await downloadJSON(page, download);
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
}

async function industries(page) {
  const records = dataset('industries');
  const compare = (left, right) => left.localeCompare(right, 'en-NG', { numeric: true, sensitivity: 'base' });
  await page.goto(origin + '/sectors/');
  const form = page.locator('[data-collection="industries"]');
  const status = page.locator('[data-status]');
  const exportButton = form.getByRole('button', { name: 'Export results as JSON' });
  const visibleIDs = () => page.locator('[data-record-id]:visible').evaluateAll(entries => entries.map(node => node.dataset.recordId));
  const facetNames = ['sector', 'gap', 'maturity'];

  async function assertList(expected, length = 12, offset = 0) {
    await expect(status).toHaveText(expected.length === 0 ? /^No matches/ : new RegExp('^' + expected.length + ' results?\\.'));
    await expect.poll(visibleIDs).toEqual(expected.slice(offset, offset + length).map(record => record.id));
  }

  async function setFilters(filters) {
    const url = new URL('/sectors/', origin);
    for (const [name, value] of Object.entries(filters)) if (value) url.searchParams.set(name, value);
    await page.goto(url.href);
  }

  function expected(filters, sort = 'title') {
    return records.filter(record => Object.entries(filters).every(([name, value]) => !value || record[name] === value))
      .sort((left, right) => compare(left[sort], right[sort]));
  }

  await assertList(expected({}));
  if (await form.locator('[data-filter-options]').getAttribute('open') === null) {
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
  await sourceLink(page, 'Browse industries').click();
  await assertList(expected({}, 'id'), 12, 12);
  await page.reload();
  await assertList(expected({}, 'id'), 12, 12);
  await page.getByRole('button', { name: 'Previous results' }).click();
  await assertList(expected({}, 'id'));

  for (const name of facetNames) {
    const values = await form.locator(`select[name="${name}"] option`).evaluateAll(options => options.map(option => option.value).filter(Boolean));
    for (const value of values) {
      await setFilters({ [name]: value });
      await assertList(expected({ [name]: value }));
    }
  }
  const combinations = Array.from(new Map(records.map(record => {
    const values = Object.fromEntries(facetNames.map(name => [name, record[name]]));
    return [JSON.stringify(values), values];
  })).values());
  for (const filters of combinations) {
    await setFilters({ ...filters, sort: 'id' });
    await assertList(expected(filters, 'id'));
  }

  const selected = records.find(record => record.id === 'IND-01');
  const filters = Object.fromEntries(facetNames.map(name => [name, selected[name]]));
  await setFilters(filters);
  const download = await downloadJSON(page, exportButton);
  const matching = expected(filters);
  assert.equal(download.count, matching.length);
  assert.deepEqual(download.scope, filters);
  assert.deepEqual(download.records.map(record => record.id), matching.map(record => record.id));
  const publicFields = ['gap', 'id', 'kind', 'maturity', 'sector', 'status', 'title', 'url'];
  assert.deepEqual(download.records, matching.map(item => Object.fromEntries(publicFields.map(field => [field, item[field]]))));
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
}

const protocolCases = [
  ['Check a digital record', 'sure-evidence', 'NS-RFC-005'],
  ['Share data with permission', 'clearam-consent', 'NS-RFC-006'],
  ['Recover after a timeout', 'confluence-gateway', 'NS-RFC-003'],
  ['Connect marketplaces and deliveries', 'marketlink-commerce', 'NS-RFC-007'],
  ['Define when a person must approve a change', 'givepower-agents', 'NS-RFC-008'],
  ['Keep a record during an outage', 'kioskbase-registries', 'NS-RFC-004'],
  ['Find and cite a legal provision', 'lawtree-ast', 'NS-RFC-013'],
];

async function protocols(page) {
  for (const [task, guide, rfc] of protocolCases) {
    await page.goto(origin + '/protocols/');
    await page.getByLabel('What do you need to do?').selectOption(task);
    await expect(page.locator('[data-status]')).toHaveText('1 result.');
    await page.locator('[data-results] a').click();
    assert.equal(canonical(page), '/protocols/' + guide);
    await expect(page.getByRole('main').getByText(/A runnable check for this revision has not been verified/)).toBeVisible();
    const source = await sourceLink(page, 'Read the source').getAttribute('href');
    assert.match(source, new RegExp('/[0-9a-f]{40}/specs/rfcs/' + rfc + '-'));
    await page.locator(`main a[href="/rfcs/${rfc}"]`).click();
    assert.equal(canonical(page), '/rfcs/' + rfc);
    await expect(sourceLink(page, 'Read the source specification')).toHaveAttribute('href', source);
    await page.goBack();
    await sourceLink(page, 'Browse protocol guides').click();
    await expect(page.getByLabel('What do you need to do?')).toHaveValue(task);
    await expect(page.locator('[data-status]')).toHaveText('1 result.');
  }
  const municipal = dataset('municipal');
  await page.goto(origin + '/protocols/');
  for (const module of municipal) {
    await page.getByLabel('Choose a municipal workflow').selectOption(module.id);
    await page.getByRole('button', { name: 'Show workflow' }).click();
    assert.equal(canonical(page), module.url);
    await expect(page.locator('main a[href="/rfcs/NS-RFC-014"]')).toBeVisible();
    await page.goBack();
  }
}

async function specifications(page) {
  await page.goto(origin + '/rfcs/');
  const identifier = page.getByLabel('Exact RFC identifier');
  const apply = page.getByRole('button', { name: 'Apply', exact: true });
  for (const rfc of ['NS-RFC-001', 'NS-RFC-014']) {
    await identifier.fill(rfc);
    await apply.click();
    await expect(page.locator('[data-status]')).toHaveText('1 result.');
    await page.locator('[data-results] a').click();
    assert.equal(canonical(page), '/rfcs/' + rfc);
    await expect(sourceLink(page, 'Read the source specification')).toHaveAttribute('href', new RegExp('/[0-9a-f]{40}/specs/rfcs/' + rfc + '-'));
    await sourceLink(page, 'Browse specifications').click();
    await expect(identifier).toHaveValue(rfc);
  }
}

async function atlas(page) {
  const records = dataset('councils');
  const ambiguous = records.find(row => records.some(other => other.title === row.title && other.jurisdiction !== row.jurisdiction));
  assert(ambiguous);
  await page.goto(origin + '/atlas/lga-774/');
  const input = page.getByLabel('Place name or directory code');
  const apply = page.getByRole('button', { name: 'Apply', exact: true });
  const count = page.locator('[data-status]');
  await input.fill('AMAC');
  await apply.click();
  await expect(count).toHaveText('1 result.');
  await page.locator('[data-results] a').click();
  assert.equal(canonical(page), '/atlas/lga-774/FC/FC-AC-02');
  await expect(sourceLink(page, 'Read the council registry')).toBeVisible();
  await sourceLink(page, 'Browse councils').click();
  await input.fill(ambiguous.title);
  await apply.click();
  await expect.poll(() => page.locator('[data-record-id]:visible').count()).toBeGreaterThan(1);
  await page.getByLabel('State or territory').selectOption(ambiguous.jurisdiction);
  await expect(count).toHaveText('1 result.');
  await input.fill('No known example council zz');
  await apply.click();
  await expect(count).toHaveText(/^No matches/);
}

const contributionTypes = [
  ['proposal', 'Proposal', 'Draft a proposal'],
  ['erratum', 'Correction', 'Draft a correction'],
  ['concern', 'Public concern', 'Draft a concern'],
];

function assertPublicIntake(href, group, type) {
  const destination = new URL(href);
  assert.equal(destination.origin, 'https://github.com');
  assert.equal(destination.pathname, '/nigeriastack/nigeriastack.org/issues/new');
  assert.deepEqual([...destination.searchParams], [['title', group.toUpperCase() + ' — ' + type + ': ']]);
}

async function governance(page) {
  const url = origin + '/governance/';
  await page.goto(url);
  const ids = receipt.governanceAnchors.map(entry => new URL(entry.route, origin).hash.slice(1));
  assert.equal(ids.length, 4);
  for (const anchor of ids) {
    await page.goto(url + '#' + anchor);
    await expect(page.locator('[id="' + anchor + '"]')).toBeVisible();
  }
  const answers = await page.locator('details[data-answer]').evaluateAll(nodes => nodes.map(node => node.dataset.answer));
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
  const downloadButton = page.getByRole('button', { name: 'Download draft' });
  const [download] = await Promise.all([page.waitForEvent('download'), downloadButton.click()]);
  assert.match(await readFile(await download.path(), 'utf8'), /Private browser test marker/);
  const draft = page.getByRole('form', { name: 'Prepare a local draft' });
  await draft.getByRole('button', { name: 'Copy draft' }).click();
  await expect(draft.getByRole('status')).toHaveText(/Local draft copied|Copy the selected draft manually/);
  if ((await draft.getByRole('status').textContent()).includes('selected draft')) {
    await expect(draft.getByLabel('Local draft', { exact: true })).toBeFocused();
  }
  await page.getByLabel('Problem', { exact: true }).fill('Edited example');
  await expect(page.getByLabel('Local draft', { exact: true })).toBeHidden();
}

async function noScript(page) {
  const url = origin + '/governance/';
  for (let n = 1; n <= 6; n++) {
    const group = 'wg-0' + n;
    await page.goto(url + '#' + group);
    const disclosure = page.locator('#' + group);
    const summary = disclosure.locator('summary');
    await summary.focus();
    if (!(await disclosure.evaluate(element => element.open))) await page.keyboard.press('Enter');
    await expect(disclosure).toHaveJSProperty('open', true);
    for (const [, type] of contributionTypes) {
      const intake = disclosure.getByRole('link', { name: 'Post a ' + type.toLowerCase() + ' on GitHub' });
      await expect(intake).toBeVisible();
      assertPublicIntake(await intake.getAttribute('href'), group, type);
    }
    await expect(disclosure.getByRole('link', { name: 'Draft a proposal' })).toBeHidden();
    await expect(page.locator('form[data-proposal-draft]')).toBeHidden();
  }
  await page.goto(url + '#contribute');
  await expect(sourceLink(page, 'Find your Working Group and choose a contribution type')).toHaveAttribute('href', '#working-groups');
}

const viewport = width => ({ viewport: { width, height: 850 } });
try {
  await Promise.all([
    run('Home architecture → Hourglass requirements and source → Home → Atlas council and return', home, viewport(390)),
    run('Conformance invalid input → sample → match and mismatch unsigned downloads → edit clears receipt', conformance, viewport(390)),
    run('Industries all facets, populated combinations, pagination, return, reload, export and recovery at 1440 px', industries, viewport(1440)),
    run('Industries all facets, populated combinations, pagination, return, reload, export and recovery at 390 px', industries, viewport(390)),
    run('Seven protocol tasks and all municipal modules → exact RFC or documented check scope', protocols, viewport(768)),
    run('Exact Hourglass and municipal specification search, source and return', specifications, viewport(390)),
    run('Atlas AMAC alias, source, ambiguous name, jurisdiction and no match', atlas, viewport(390)),
    run('Governance four archive anchors, 15 FAQ focuses and 18 Working Group handoffs', governance, viewport(390)),
    run('Working Group keyboard no-script fallback with all 18 named public issue links', noScript, { ...viewport(390), javaScriptEnabled: false }),
  ]);
} finally {
  await browser.close();
  server.close();
}
console.log(JSON.stringify({
  servingReceiptSha256: sha256(receiptBytes),
  servingFilesVerified: filePaths.length,
  browserVersion: browser.version(),
  observedLocalPasses: observations.sort(),
  errors
}, null, 2));
if (errors.length) process.exitCode = 1;
