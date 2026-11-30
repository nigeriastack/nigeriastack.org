import { test, expect } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { createServer, Server } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';

const build = resolve('/tmp/ns_v27_drive/review-build');
const contentTypes: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml'
};

let server: Server;
let origin = '';

test.beforeAll(async () => {
  server = createServer(async (request, response) => {
    try {
      const path = new URL(request.url || '/', 'http://localhost').pathname;
      const relative = extname(path) ? path : path.replace(/\/?$/, '/index.html');
      const file = resolve(build, '.' + relative);
      if (!file.startsWith(build + sep)) {
        response.writeHead(400).end();
        return;
      }
      const body = await readFile(file);
      response.writeHead(200, { 'Content-Type': contentTypes[extname(file)] || 'application/octet-stream' }).end(body);
    } catch {
      response.writeHead(404).end();
    }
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

test('A06: Preference modes (forced-colors, prefers-reduced-motion) and iOS/Android soft-keyboard overlay interaction across supporting templates', async ({ browser }) => {
  const routesWithInputs = [
    { route: '/sectors', selector: 'input[name="q"]' },
    { route: '/protocols', selector: 'input[name="q"]' },
    { route: '/rfcs', selector: 'input[name="id"]' },
    { route: '/conformance', selector: 'textarea#test-payload' },
    { route: '/atlas', selector: 'input[name="q"]' },
    { route: '/atlas/states', selector: 'input[name="q"]' },
    { route: '/atlas/lga-774', selector: 'input[name="q"]' },
    { route: '/governance', selector: 'textarea[name="problem"]', preClick: '#wg-01 a[href*="#contribute"]' },
    { route: '/search', selector: 'input[name="q"]' },
  ];

  const handsetProfiles = [
    { id: 'ios-soft-keyboard', width: 390, fullHeight: 844, keyboardOpenHeight: 510 },
    { id: 'android-soft-keyboard', width: 360, fullHeight: 800, keyboardOpenHeight: 460 },
  ];

  const results: any[] = [];
  for (const profile of handsetProfiles) {
    const context = await browser.newContext({
      viewport: { width: profile.width, height: profile.fullHeight },
      forcedColors: 'active',
      reducedMotion: 'reduce',
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();

    for (const item of routesWithInputs) {
      await page.setViewportSize({ width: profile.width, height: profile.fullHeight });
      await page.goto(origin + item.route + '/');
      if (item.preClick) {
        const wg = page.locator('#wg-01');
        if (!(await wg.evaluate(el => (el as HTMLDetailsElement).open))) {
          await wg.locator('summary').click();
        }
        await page.locator(item.preClick).first().click();
      }
      const field = page.locator(item.selector).first();
      await field.scrollIntoViewIfNeeded();
      await field.focus();
      // Simulate iOS/Android soft keyboard opening (shrinking visual viewport height)
      await page.setViewportSize({ width: profile.width, height: profile.keyboardOpenHeight });
      await field.scrollIntoViewIfNeeded();
      await field.fill('SoftKeyboardTest123');
      const state = await field.evaluate(node => {
        const rect = node.getBoundingClientRect();
        const root = document.documentElement;
        return {
          inViewport: rect.top >= -1 && rect.bottom <= window.innerHeight + 1,
          top: Math.round(rect.top),
          bottom: Math.round(rect.bottom),
          innerHeight: window.innerHeight,
          scrollWidth: root.scrollWidth,
          clientWidth: root.clientWidth,
          forcedColors: matchMedia('(forced-colors: active)').matches,
          reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
        };
      });
      assert(state.inViewport, `Focused input ${item.selector} on ${item.route} occluded under ${profile.id}: ${JSON.stringify(state)}`);
      assert(state.scrollWidth <= state.clientWidth, `Horizontal overflow under ${profile.id} on ${item.route}`);
      assert(state.forcedColors && state.reducedMotion, `Preference media queries inactive on ${item.route}`);
      results.push({ profile: profile.id, route: item.route, selector: item.selector, ...state });
    }
    await context.close();
  }

  await writeFile(
    resolve('/home/antigravity/nigeriastack/nigeriastack.org/docs/acceptance/evidence/a06_preference_and_soft_keyboard.json'),
    JSON.stringify({ kind: 'a06-preference-and-handset-keyboard', casesVerified: results.length, results }, null, 2) + '\n'
  );
});
