#!/usr/bin/env python3
"""Write or verify the complete Markdown manuscript against a serving-file receipt."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
from pathlib import Path, PurePosixPath
import subprocess
import sys

from lxml import html

PARENTS = ('/', '/sectors', '/protocols', '/rfcs', '/conformance', '/atlas', '/governance')
SHELL_BLOCKS = 'section div nav ul ol li p blockquote'.split()


def verify(condition, message):
    if not condition:
        raise ValueError(message)


def digest(value):
    return sha256(value).hexdigest()


def safe_file(root, name):
    path = PurePosixPath(name)
    verify(name == path.as_posix() and not path.is_absolute() and '..' not in path.parts,
           f'Unsafe serving path {name}')
    file = root / name
    verify(file.is_file() and file.resolve().is_relative_to(root) and not file.is_symlink(),
           f'Missing or invalid serving file {name}')
    return file


def read_verified(dist, receipt):
    rendered = receipt['renderedPageSha256']
    deployment = receipt['deploymentFiles']
    verify(receipt['standalonePages'] == len(rendered) == 955, 'Expected exactly 955 rendered routes')
    verify(set(PARENTS) <= rendered.keys(), 'Parent routes missing')
    found = {file.relative_to(dist).as_posix() for file in dist.rglob('*') if file.is_file() or file.is_symlink()}
    verify(found == deployment.keys(), 'Serving-file inventory differs from the receipt')
    route_files = {route: route.removeprefix('/').rstrip('/') + '/index.html' if route != '/' else 'index.html'
                   for route in rendered}
    verify(len(set(route_files.values())) == len(rendered)
           and all(route.startswith('/') for route in route_files)
           and {name for name in deployment if name.endswith('.html')} == set(route_files.values()),
           'Route inventory does not match the HTML serving paths')
    for name, expected in deployment.items():
        verify(digest(safe_file(dist, name).read_bytes()) == expected, f'Serving digest differs at {name}')
    for route, name in route_files.items():
        verify(rendered[route] == deployment[name], f'Route and deployment digests differ at {route}')
    return route_files


def normalize(value):
    return ' '.join(value.split())


def body_markdown(element):
    markup = html.tostring(element, encoding='unicode', method='html')
    result = subprocess.run(
        ['pandoc', '-f', 'html', '-t', 'gfm+raw_html', '--wrap=none'],
        input=markup, encoding='utf-8', capture_output=True, check=True,
    )
    return result.stdout.strip()


def shell_text(element):
    for node in element.xpath('.//' + '|.//'.join(SHELL_BLOCKS)):
        node.tail = '\n' + (node.tail or '')
    return '\n'.join(line for text in element.text_content().splitlines() if (line := normalize(text)))


def text(node):
    return normalize(node.text_content())


def disclosure(summary, body):
    return f'<details>\n<summary>{summary}</summary>\n\n{body}\n\n</details>'


def render_route(route, file, page_digest):
    data = file.read_bytes()
    verify(digest(data) == page_digest, f'Route changed during export at {route}')
    page = html.document_fromstring(data)
    main, = page.xpath('//main')
    title, = page.xpath('//head/title/text()')
    description, = page.xpath('//meta[@name="description"]/@content')
    canonical, = page.xpath('//link[@rel="canonical"]/@href')
    robots, = page.xpath('//meta[@name="robots"]/@content')
    graph, = page.xpath('//script[@type="application/ld+json"]/text()')
    json.loads(graph)
    headings = main.xpath('.//h1|.//h2|.//h3|.//h4')
    verify(sum(node.tag == 'h1' for node in headings) == 1, f'Expected one H1 at {route}')
    ordered = '\n'.join(
        f'- {node.tag.upper()}  {text(node)}' + (f' (`#{node.get("id")}`)' if node.get('id') else '')
        for node in headings
    )
    controls = []
    for node in main.xpath('.//label|.//button|.//summary|.//option|.//input[@placeholder]|.//textarea[@placeholder]'):
        # A wrapped select contributes its options separately.
        value = normalize(''.join(node.xpath('text()'))) if node.tag == 'label' else text(node)
        value = value or node.get('aria-label') or node.get('placeholder')
        if value:
            controls.append(f'- {node.tag}: {value}')
    shell = ['**Header**', shell_text(page.find('.//header')), '**Footer**', shell_text(page.find('.//footer'))]
    blocks = [
        f'---\n\n<!-- route {route} -->\n\n'
        f'**Route** `{route}`  \n**Title** {title}  \n**Meta description** {description}  \n'
        f'**Canonical** {canonical}  \n**Robots** `{robots}`  \n**Frozen HTML SHA-256** `{page_digest}`',
        disclosure('Heading hierarchy and anchors', ordered),
        body_markdown(main),
        disclosure('Header and footer copy', '\n\n'.join(shell)),
        disclosure('Exact JSON-LD', f'```json\n{graph}\n```'),
    ]
    if controls:
        blocks.insert(3, disclosure('Controls and field labels', '\n'.join(controls)))
    return '\n\n'.join(blocks) + '\n\n'


def make_manuscript(dist, receipt_bytes):
    receipt = json.loads(receipt_bytes)
    files = read_verified(dist, receipt)
    routes = [*PARENTS, *sorted(files.keys() - set(PARENTS), key=lambda route: (route != '/search', route))]
    head = (
        '# NigeriaStack v2.6 complete webcopy\n\n'
        'All 955 English routes appear in this manuscript. Each route includes its title, description, '
        'canonical URL, heading hierarchy, page copy, shared copy and exact JSON-LD. The static manuscript '
        'is paired with the receipt for the serving files, including client-side interaction scripts and data.\n\n'
        f'Serving receipt SHA-256 `{digest(receipt_bytes)}`  \n'
        f'Source archive SHA-256 `{receipt["sourceArchiveSha256"]}`\n\n'
    )
    with ThreadPoolExecutor(max_workers=8) as pool:
        entries = pool.map(render_route, routes, (dist / files[route] for route in routes),
                           (receipt['renderedPageSha256'][route] for route in routes))
        return (head + ''.join(entries)).encode('utf-8')


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--dist', type=Path, required=True)
    args.add_argument('--build-receipt', type=Path, required=True)
    args.add_argument('--manuscript', type=Path, required=True)
    args.add_argument('--write', action='store_true')
    options = args.parse_args()
    try:
        receipt = options.build_receipt.read_bytes()
        manuscript = make_manuscript(options.dist.resolve(), receipt)
        if options.write:
            with options.manuscript.open('xb') as target:
                target.write(manuscript)
        else:
            verify(options.manuscript.read_bytes() == manuscript, 'Manuscript differs from the candidate readback')
    except (ValueError, KeyError, OSError, subprocess.CalledProcessError) as exc:
        print(f'Manuscript verification failed: {exc}', file=sys.stderr)
        return 1
    print(json.dumps({'status': 'PASS', 'routes': 955, 'buildReceiptSha256': digest(receipt),
                      'manuscriptSha256': digest(manuscript)}))
    return 0


if __name__ == '__main__':
    sys.exit(main())
