#!/usr/bin/env python3
"""Exercise a hash-verified NigeriaStack review build in Chromium."""

import argparse
from functools import partial
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory
from threading import Thread

from lxml import html
from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def sha(path):
    return sha256(path.read_bytes()).hexdigest()


def setup(root, dist, receipt_path):
    receipt = json.loads(receipt_path.read_bytes())
    expected = receipt['deploymentFiles']
    actual = {item.relative_to(dist).as_posix() for item in dist.rglob('*') if item.is_file()}
    if actual != expected.keys():
        raise ValueError(f'Serving manifest differs from the supplied build. Missing: {expected.keys() - actual}. Extra: {actual - expected.keys()}.')
    for name, digest in expected.items():
        if sha(dist / name) != digest:
            raise ValueError(f'Serving-file hash mismatch: {name}')
    for path in dist.iterdir():
        (root / path.name).symlink_to(path, target_is_directory=path.is_dir())

    routes = list(receipt['renderedPageSha256'])
    parents = list(receipt['archiveParentHeadings'])
    samples = parents + ['/search', '/atlas/states', '/atlas/lga-774', '/protocols/lga-governance-stack',
                         '/rfcs/NS-RFC-001', '/rfcs/NS-RFC-014', '/rfcs/NS-RFC-080']
    for prefix, depth in [('/sectors/', 3), ('/protocols/', 2), ('/protocols/', 3),
                          ('/atlas/states/', 3), ('/atlas/lga-774/', 4)]:
        family = [route for route in routes if route.startswith(prefix) and route.count('/') == depth]
        # Exercise the longest title as well as the first route for large template families.
        longest = max(family, key=lambda route: len(html.parse(dist / route.lstrip('/') / 'index.html').xpath('string(//h1)')))
        samples.extend([family[0], longest])
    runner = root / '_qa'
    runner.mkdir()
    shutil.copyfile(Path(__file__).with_name('responsive.html'), runner / 'index.html')
    (runner / 'routes.json').write_text(json.dumps({'routes': routes, 'parents': parents,
        'samples': list(dict.fromkeys(samples)), 'buildReceiptSha256': sha(receipt_path)}))
    return parents


def visit(page, base, path):
    response = page.goto(base + path.rstrip('/') + '/', wait_until='load')
    if response is None or response.status != 200:
        raise AssertionError(f'{path} did not return HTTP 200')


def focused_outline(page):
    return page.locator(':focus').evaluate("node => {const css = getComputedStyle(node); return [css.outlineStyle, parseFloat(css.outlineWidth), css.outlineColor]}")


def keyboard_and_preferences(browser, base):
    results = []
    for width in (320, 1440):
        context = browser.new_context(viewport={'width': width, 'height': 820}, forced_colors='active', reduced_motion='reduce')
        page = context.new_page()
        visit(page, base, '/')
        mode = page.evaluate("({forced: matchMedia('(forced-colors: active)').matches, motion: matchMedia('(prefers-reduced-motion: reduce)').matches, scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior})")
        assert mode == {'forced': True, 'motion': True, 'scrollBehavior': 'auto'}, mode
        page.keyboard.press('Tab')
        expect(page.get_by_role('link', name='Skip to content')).to_be_focused()
        assert focused_outline(page)[0:2] == ['solid', 3], focused_outline(page)
        page.keyboard.press('Enter')
        expect(page.locator('main')).to_be_focused()
        results.append({'width': width, 'case': 'Skip to content, forced colours and reduced motion', 'mode': mode})

        for identifier in ('NS-RFC-001', 'NS-RFC-014'):
            visit(page, base, f'/rfcs/{identifier}')
            summary = page.get_by_text('Read technical requirements', exact=True)
            summary.press('Enter')
            table = page.get_by_role('region', name='Specification table')
            expect(table).to_be_visible()
            scope = table.locator('thead th:not([scope="col"])')
            expect(scope).to_have_count(0)
            for _ in range(150):
                if table.evaluate('node => node === node.ownerDocument.activeElement'):
                    break
                page.keyboard.press('Tab')
            expect(table).to_be_focused()
            outline = focused_outline(page)
            assert outline[0:2] == ['solid', 3], outline
            overflow = table.evaluate('node => node.scrollWidth - node.clientWidth')
            if overflow > 0:
                page.keyboard.press('ArrowRight')
                page.wait_for_function("document.activeElement.scrollLeft > 0", timeout=2000)
            page.keyboard.press('Shift+Tab')
            expect(table).not_to_be_focused()
            page.keyboard.press('Tab')
            expect(table).to_be_focused()
            page.keyboard.press('Tab')
            expect(table).not_to_be_focused()
            results.append({'width': width, 'case': f'{identifier} keyboard entry, exit and labelled technical table',
                            'horizontalOverflowContainedWithinTable': overflow, 'focusOutline': outline})

        visit(page, base, '/conformance')
        form = page.get_by_role('form', name='Sample payload check')
        sample = form.locator('[data-example]')
        sample.press('Enter')
        live = form.get_by_role('status')
        expect(live).to_contain_text('Example loaded')
        page.keyboard.press('Tab')
        expect(form.locator('textarea')).to_be_focused()
        page.keyboard.press('Tab')
        expect(form.locator('button[type="submit"]')).to_be_focused()
        page.keyboard.press('Enter')
        expect(live).to_contain_text('Check passed')
        page.keyboard.press('Tab')
        expect(form.locator('[data-receipt]')).to_be_focused()
        results.append({'width': width, 'case': 'Conformance keyboard focus and successful result status',
                        'focusOutline': focused_outline(page), 'statusText': live.inner_text()})
        context.close()
    return results


def capture_parents(browser, base, parents, output):
    captures = []
    output.mkdir(parents=True, exist_ok=True)
    for width in (1440, 768, 390, 320):
        context = browser.new_context(viewport={'width': width, 'height': 960}, reduced_motion='reduce')
        page = context.new_page()
        for route in parents:
            visit(page, base, route)
            page.locator('h1').wait_for()
            path = output / f'{route.strip("/") or "home"}-{width}.png'
            page.screenshot(path=str(path), full_page=True, animations='disabled')
            captures.append({'route': route, 'width': width, 'path': path.name, 'sha256': sha(path)})
        context.close()
    return captures


def run(args):
    with TemporaryDirectory(prefix='nigeriastack-responsive-') as directory:
        root = Path(directory)
        parents = setup(root, args.dist.resolve(), args.receipt)
        with ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(root))) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            base = f'http://127.0.0.1:{server.server_port}'
            try:
                with sync_playwright() as playwright:
                    browser = playwright.chromium.launch(executable_path=args.chromium)
                    page = browser.new_page()
                    visit(page, base, '/_qa')
                    receipt_link = page.locator('#receipt')
                    receipt_link.wait_for(timeout=360000)
                    result = page.evaluate("async () => await (await fetch(document.querySelector('#receipt').href)).json()")
                    page.close()
                    result['keyboardAndPreferences'] = keyboard_and_preferences(browser, base)
                    if args.screenshots:
                        result['parentScreenshots'] = capture_parents(browser, base, parents, args.screenshots)
                    browser.close()
                return result
            finally:
                server.shutdown()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dist', type=Path, help='Exact rendered archive review build')
    parser.add_argument('receipt', type=Path, help='Serving-file receipt produced by build.py')
    parser.add_argument('output', type=Path, help='Write the layout and keyboard receipt here')
    parser.add_argument('--chromium', help='Optional Chromium executable used by Playwright')
    parser.add_argument('--screenshots', type=Path, help='Save the seven parent renders at each width')
    args = parser.parse_args()
    result = run(args)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, indent=2, ensure_ascii=False) + '\n')
    print(json.dumps(result['counts'], indent=2))
    if result['failures']:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
