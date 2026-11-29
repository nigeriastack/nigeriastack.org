"""Trace each source heading to its exact destination in a reviewed build."""

import argparse
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
import csv
from hashlib import sha256
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile

from lxml import html

from audit_editorial import normalized, page_path, verify
from build import ARCHIVE_DIGEST, SOURCE_FRAGMENTS, check_manifest, read_page
from parent_review import NUMBERING


HEADINGS = ('h1', 'h2', 'h3', 'h4')


def archive_headings(page):
    row, _, body, _ = page
    markup = subprocess.run(['pandoc', '-f', 'gfm+raw_html-smart', '-t', 'html5', '--wrap=none'],
                            input=body, text=True, capture_output=True, check=True).stdout
    tree = html.fragment_fromstring(markup, create_parent='div')
    headings = tree.xpath('|'.join(f'.//{tag}' for tag in HEADINGS))
    for anchor, (level, label) in SOURCE_FRAGMENTS.get(row['route'], {}).items():
        node, = [node for node in headings if node.tag == level and node.text_content() == label]
        node.set('id', anchor)
    return row, headings


def display_target(heading, target):
    if target.tag in HEADINGS:
        return target
    if heading.get('id') == 'test-input':
        return target.xpath('following-sibling::form[1]/label[@for="test-payload"]')[0]
    return target.xpath('following-sibling::h2[1]')[0]


def trace(archive_path, index, candidate, candidate_receipt):
    verify(sha256(archive_path.read_bytes()).hexdigest() == ARCHIVE_DIGEST == candidate_receipt['sourceArchiveSha256'],
           'The source and candidate must use the admitted archive')
    with ZipFile(archive_path) as archive:
        check_manifest(archive, index)
        pages = [read_page(archive, row) for row in index['pages']]
    with ThreadPoolExecutor(max_workers=8) as workers:
        source_pages = list(workers.map(archive_headings, pages))
    candidate_pages = candidate_receipt['renderedPageSha256']
    verify(len(source_pages) == 955 and {row['route'] for row, _ in source_pages} == candidate_pages.keys(),
           'The source and candidate route inventories differ')
    for row, headings in source_pages:
        route = row['route']
        payload = page_path(candidate, route).read_bytes()
        verify(sha256(payload).hexdigest() == candidate_pages[route], f'HTML differs from its receipt at {route}')
        final = html.fromstring(payload)
        for node in headings:
            identifier = node.get('id')
            matches = final.xpath('//main//*[@id=$identifier]', identifier=identifier)
            verify(len(matches) == 1, f'Unbound or duplicate heading target at {route}#{identifier}')
            destination = matches[0]
            target = display_target(node, destination)
            original = normalized(node)
            rendered = normalized(target)
            verify(bool(rendered), f'Empty heading destination at {route}#{identifier}')
            if target is not destination:
                disposition = 'scoped-compatibility-target'
            elif original == rendered and node.tag == target.tag:
                disposition = 'exact'
            elif NUMBERING.sub('', original) == rendered and node.tag == target.tag:
                disposition = 'presentation-number-removed'
            else:
                disposition = 'governed-record-or-task-label'
            yield {
                'route': route,
                'source_member': row['file'],
                'source_member_sha256': row['sha256'],
                'candidate_html_sha256': candidate_pages[route],
                'source_anchor': identifier,
                'source_level': node.tag,
                'source_label': original,
                'disposition': disposition,
                'target_element': destination.tag,
                'target_section': target.get('id') or target.get('for'),
                'target_level': target.tag,
                'target_label': rendered,
            }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source_archive', type=Path)
    parser.add_argument('route_index', type=Path)
    parser.add_argument('candidate_site', type=Path)
    parser.add_argument('candidate_receipt', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    current = json.loads(args.candidate_receipt.read_bytes())
    index = json.loads(args.route_index.read_bytes())
    rows = list(trace(args.source_archive, index, args.candidate_site, current))
    verify({row['route'] for row in rows} == set(current['renderedPageSha256']), 'Heading trace misses a route')
    with args.output.open('w', encoding='utf-8', newline='') as handle:
        writer = csv.DictWriter(handle, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)
    print(json.dumps({'headings': len(rows), 'candidateReceiptSha256': sha256(args.candidate_receipt.read_bytes()).hexdigest(),
                      'dispositions': Counter(row['disposition'] for row in rows)}, indent=2))


if __name__ == '__main__':
    main()
