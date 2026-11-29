#!/usr/bin/env python3
"""Stage a receipt-bound Cloudflare Pages preview or publication package."""

import argparse
from hashlib import sha256
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
from xml.etree.ElementTree import Element, SubElement, tostring

from lxml import html

from build import require

HEADERS = b'''/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
'''
PREVIEW_HEADERS = HEADERS + b'  X-Robots-Tag: noindex, nofollow\n'
REVIEW_ROBOTS = b'<meta name="robots" content="noindex, nofollow">\n'
PRODUCTION_ORIGIN = 'https://nigeriastack.org'
NOT_FOUND = b'''<!doctype html>
<html lang="en-NG"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Page not found | NigeriaStack</title>
<link rel="stylesheet" href="/_assets/tokens.css">
<link rel="stylesheet" href="/_assets/review.css"></head>
<body class="review"><main class="frame" id="main">
<h1>Page not found</h1>
<p>Check the address, search NigeriaStack or return to the homepage.</p>
<ul><li><a href="/search">Search NigeriaStack</a></li><li><a href="/">Go to the homepage</a></li></ul>
</main></body></html>
'''


def index_public_pages(members, receipt):
    """Keep reviewed page content and replace hosting-only review controls."""
    sitemap = Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
    expected = receipt['renderedPageSha256']
    pages = {'index.html' if route == '/' else route[1:] + '/index.html': route for route in expected}
    require({name for name in members if name.endswith('.html')} == set(pages),
            'Publication input must contain only the admitted HTML routes')
    for name, route in sorted(pages.items(), key=lambda item: item[1]):
        data = members[name]
        canonical = PRODUCTION_ORIGIN + route
        document = html.fromstring(data)
        require(sha256(data).hexdigest() == expected[route], f'Page hash differs from route receipt: {route}')
        require(document.xpath('//head/link[@rel="canonical"]/@href') == [canonical],
                f'Unexpected canonical on {route}')
        require(data.count(REVIEW_ROBOTS) == 1, f'Unexpected review robots marker on {route}')
        # An extensionless Pages URL for nested index.html normally ends in a
        # slash. Place the production copy at route.html to serve the governed URL.
        target = name if route == '/' else route[1:] + '.html'
        require(target == name or target not in members, f'Publication path already exists: {target}')
        del members[name]
        members[target] = data.replace(REVIEW_ROBOTS, b'', 1)
        SubElement(SubElement(sitemap, 'url'), 'loc').text = canonical
    members['sitemap.xml'] = tostring(sitemap, encoding='utf-8', xml_declaration=True) + b'\n'
    members['robots.txt'] = f'User-agent: *\nAllow: /\nSitemap: {PRODUCTION_ORIGIN}/sitemap.xml\n'.encode()


def write_package(dist, receipt_path, package, output_receipt, public=False):
    receipt_bytes = receipt_path.read_bytes()
    receipt = json.loads(receipt_bytes)
    require(receipt.get('publicRelease') is False, 'A review-serving receipt is required')
    expected = receipt['deploymentFiles']
    paths = {path.relative_to(dist).as_posix(): path for path in dist.rglob('*') if path.is_file()}
    require(set(paths) == set(expected), 'Input is different from the receipt file list')
    members = {}
    for name, path in paths.items():
        require(not path.is_symlink(), f'Symlink is not a serving file: {name}')
        data = path.read_bytes()
        require(sha256(data).hexdigest() == expected[name], f'Serving file changed: {name}')
        members[name] = data
    require(not {'404.html', '_headers', 'sitemap.xml', 'robots.txt'} & members.keys(),
            'Unexpected hosting overlay path')
    if public:
        index_public_pages(members, receipt)
    members.update({'404.html': NOT_FOUND, '_headers': HEADERS if public else PREVIEW_HEADERS})
    with ZipFile(package, 'x', compression=ZIP_DEFLATED) as archive:
        for name, data in sorted(members.items()):
            item = ZipInfo(name)
            item.compress_type = ZIP_DEFLATED
            item.external_attr = 0o100644 << 16
            archive.writestr(item, data)
    packaged = {
        'kind': 'indexed-cloudflare-pages-candidate' if public else 'protected-cloudflare-pages-candidate',
        'sourceReceiptSha256': sha256(receipt_bytes).hexdigest(),
        'publicRelease': False,
        'indexingEnabled': public,
        'archiveSha256': sha256(package.read_bytes()).hexdigest(),
        'fileSha256': {name: sha256(data).hexdigest() for name, data in sorted(members.items())},
    }
    with ZipFile(package) as archive:
        require(archive.testzip() is None and set(archive.namelist()) == set(members), 'Package integrity check failed')
        for name, digest in packaged['fileSha256'].items():
            require(sha256(archive.read(name)).hexdigest() == digest, f'Packaged file changed: {name}')
    with output_receipt.open('x', encoding='utf-8') as handle:
        json.dump(packaged, handle, indent=2)
        handle.write('\n')
    print(f'Verified {len(expected)} serving files and {len(members) - len(expected)} Cloudflare Pages assets.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dist', type=Path)
    parser.add_argument('source_receipt', type=Path)
    parser.add_argument('package', type=Path)
    parser.add_argument('output_receipt', type=Path)
    parser.add_argument('--indexed-candidate', action='store_true',
                        help='Build an indexable package for later publication. Does not deploy.')
    args = parser.parse_args()
    write_package(args.dist, args.source_receipt, args.package, args.output_receipt, args.indexed_candidate)
