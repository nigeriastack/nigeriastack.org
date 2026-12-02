"""Verify the visible English review surfaces against their build receipt."""

import argparse
from collections import Counter
import csv
from hashlib import sha256
import json
from pathlib import Path
import re
from urllib.parse import parse_qs, urlsplit

from lxml import html

from parent_review import CONTRIBUTION_ISSUES, CONTRIBUTION_TYPES, GITHUB_ORG, SPECIFICATION_REPO
from governed_copy import ANSWERS, ENTITY_GRAPH, FAQS, ROOT_METADATA
from review_copy import GUIDE_COPY, PARENT_COPY, WORKING_GROUPS

DECORATIVE = re.compile(r'[✓☑]')
NOTICE = 'Open Standards & Non-Impersonation Notice'
EXECUTIVE_SUMMARY = re.compile(r'\bexecutive[\s-]+summary\b', re.I)
NUMBERED_SECTION = re.compile(
    r'^(?:(?:section|chapter|part|phase|step|appendix)\s+(?:\d+|[ivxlcdm]+|[a-z])\b|'
    r'\(?(?:\d+(?:\.\d+)*|[ivxlcdm]+)\)?[.)]\s+|\d+(?:\.\d+)*\s*[:–—]\s+)', re.I,
)
THESIS_HEADING = re.compile(
    r'^(?:abstract|preface|introduction|table of contents|literature review|'
    r'(?:research )?methodology|results and discussion|conclusions?)\s*[:.]?$', re.I,
)


def normalized(node):
    return ' '.join(node.text_content().split())


def verify(condition, message):
    if not condition:
        raise ValueError(message)


def page_path(directory, route):
    return directory / route.strip('/') / 'index.html'


def verify_presentation(page, main, route):
    text = ' '.join(' '.join(page.xpath('//title/text()|//meta[@name="description"]/@content|//body//text()')).split())
    verify(not EXECUTIVE_SUMMARY.search(text), f'Executive summary copy at {route}')
    labels = page.xpath('//h1|//h2|//h3|//h4|//h5|//h6|//summary|//caption|//a|//button|//label')
    for label in labels:
        value = normalized(label) if label.tag != 'label' else ' '.join(label.xpath('./text()')).strip()
        verify(not NUMBERED_SECTION.search(value), f'Numbered presentation label at {route}: {value}')
        if label.tag in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'summary'):
            verify(not THESIS_HEADING.search(value), f'Generic thesis heading at {route}: {value}')
    ordered = main.xpath('.//ol')
    verify(all(node.xpath('ancestor::details[not(@open) and contains(concat(" ",normalize-space(@class)," ")," technical-requirements ")]')
               for node in ordered), f'Ordered list outside protected technical requirements at {route}')
    return len(labels), len(ordered)


def verify_copy(directory, receipt):
    observed = Counter()
    rows = []
    for route, digest in receipt['renderedPageSha256'].items():
        verify(not re.fullmatch(r'/rfcs/NS-RFC-0(?:1[5-9]|[2-7][0-9]|80)', route), f'Extended RFC bloat leaked into build: {route}')
        data = page_path(directory, route).read_bytes()
        verify(sha256(data).hexdigest() == digest, f'HTML differs from the receipt at {route}')
        page = html.fromstring(data)
        main, = page.xpath('//main')
        heading, = main.xpath('.//h1')
        title = page.findtext('head/title')
        description, = page.xpath('//meta[@name="description"]/@content')
        lead, = main.xpath('.//p[@class="lead"]')
        verify(bool(title.strip() and description.strip()), f'Missing title or description at {route}')
        if route in PARENT_COPY:
            verify(normalized(heading) == receipt['archiveParentHeadings'][route] == PARENT_COPY[route]['h1'],
                   f'Archive or wireframe parent heading changed at {route}')
            verify(title == ROOT_METADATA[route]['title'], f'Governed parent title changed at {route}')
            if route != '/conformance':
                verify(description == ROOT_METADATA[route]['metaDescription'], f'Governed description changed at {route}')
            observed['archiveParentHeadingBindings'] += 1
        if route in GUIDE_COPY:
            verify(normalized(heading) == GUIDE_COPY[route]['h1'], f'Reviewed guide heading changed at {route}')
        all_labels, technical_lists = verify_presentation(page, main, route)
        observed['allPresentationLabels'] += all_labels
        observed['technicalListsRetainingOrderSemantics'] += technical_lists
        verify(page.xpath('//link[@rel="canonical"]/@href') == ['https://nigeriastack.org' + route], f'Canonical URL changed at {route}')
        labels = main.xpath('(.//h1|.//h2|.//h3|.//h4|.//summary|.//label|.//button)[not(ancestor::details[not(@open)]) and not(ancestor-or-self::*[@hidden])]')
        labels += main.xpath('.//details[not(@open) and not(ancestor::details[not(@open)])]/summary[not(ancestor-or-self::*[@hidden])]')
        # Select options are independent controls; keep them out of the parent label's text.
        for label in labels:
            text = normalized(label) if label.tag != 'label' else ' '.join(label.xpath('text()')).strip()
            verify(not DECORATIVE.search(text), f'Decorative heading or control label at {route}: {text}')
            observed['defaultLabels'] += 1
        verify(not main.xpath('.//ol[not(ancestor::details[not(@open)])]'), f'Ordered list exposed in primary copy at {route}')
        verify(not any(NOTICE in normalized(node) for node in page.xpath('//header|//main')), f'Open notice above footer at {route}')
        notices = [node for node in page.xpath('//footer//blockquote') if NOTICE in normalized(node)]
        verify(len(notices) == int(route in PARENT_COPY), f'Wrong footer notice count at {route}')
        observed['noticeFooters'] += len(notices)
        footer_links = set(page.xpath('//footer//a/@href'))
        verify({GITHUB_ORG, SPECIFICATION_REPO}.issubset(footer_links), f'Missing source links at {route}')
        verify(not any('api.net.ng' in href.lower() for href in footer_links), f'Commercial/unverified api.net.ng bleed in footer at {route}')
        observed['footersWithGitHub'] += 1
        target = {'/': GITHUB_ORG, '/rfcs': SPECIFICATION_REPO, '/governance': GITHUB_ORG}.get(route)
        if target:
            verify(target in main.xpath('.//a/@href'), f'Missing contextual GitHub action at {route}')
            observed['contextualGitHubActions'] += 1
        graph = json.loads(page.xpath('//script[@type="application/ld+json"]')[0].text)['@graph']
        verify(graph[:len(ENTITY_GRAPH['@graph'])] == ENTITY_GRAPH['@graph'], f'Governed entity graph changed at {route}')
        breadcrumb, entity = graph[len(ENTITY_GRAPH['@graph']):]
        verify((entity['name'], entity['description'], entity['url'], entity['inLanguage']) ==
               (normalized(heading), description, 'https://nigeriastack.org' + route, 'en-NG'),
               f'Structured data differs from page identity at {route}')
        verify(breadcrumb['itemListElement'][-1]['name'] == entity['name'],
               f'Structured breadcrumb does not identify its page at {route}')
        observed['governedEntityGraphs'] += 1
        governed = main.xpath('.//*[@data-governed-answer]')
        expected = ANSWERS.get(route, ())
        verify(len(governed) == len(expected), f'Governed answer layout changed at {route}')
        for section, (identity, label, paragraphs) in zip(governed, expected):
            title_node = section.find('h2')
            verify((title_node.get('id'), normalized(title_node)) == (identity, label), f'Governed answer heading changed: {identity}')
            visible = [(p.get('data-answer-source'), normalized(p)) for p in section.findall('p')]
            verify(visible == [(ref, ' '.join(value.split())) for ref, value in paragraphs], f'Governed answer prose changed: {identity}')
            observed['governedAnswerSections'] += 1
            observed['governedAnswerSources'] += len(visible)
        if route == '/governance':
            items = next(node['mainEntity'] for node in graph if node['@type'] == 'FAQPage')
            disclosures = main.xpath('.//details[@data-answer]')
            verify({node.get('data-answer') for node in disclosures} == set(FAQS), 'Governance FAQ anchors differ from the governed set')
            visible_answers = [(normalized(node.find('summary')), normalized(node.find('p'))) for node in disclosures]
            from_source = [(FAQS[node.get('data-answer')]['question'], FAQS[node.get('data-answer')]['answer']) for node in disclosures]
            verify(len(items) == len(disclosures) == 15 and
                   [(item['name'], item['acceptedAnswer']['text']) for item in items] == from_source == visible_answers,
                   'Governance FAQ source, disclosures and JSON-LD differ')
            observed['faqPairs'] += len(items)
            composer = CONTRIBUTION_ISSUES + '/new'
            verify(main.xpath('.//*[@data-open-intake]/@href') == [composer], 'Missing public submission handoff')
            groups = main.xpath('.//details[@data-working-group]')
            verify({node.get('id') for node in groups} == set(WORKING_GROUPS), 'Working Group intake coverage changed')
            for group in groups:
                identity = group.get('id')
                intake, = group.xpath('.//*[@data-group-intake]/@href')
                verify(intake.split('?', 1)[0] == composer and
                       parse_qs(urlsplit(intake).query) == {'title': [identity.upper() + ' — ']},
                       f'Wrong public submission destination: {identity}')
                flows = [parse_qs(urlsplit(path).query) for path in group.xpath('.//a[contains(@href,"#contribute")]/@href')]
                expected = [{'group': [identity], 'task': [task]} for task in CONTRIBUTION_TYPES]
                verify(flows == expected, f'Working Group contribution choices changed: {identity}')
                observed['workingGroupContributionRoutes'] += len(flows)
        primary = ' '.join(main.xpath('.//text()[not(ancestor::details[not(@open)]) and not(ancestor::*[@hidden])]'))
        details = [normalized(node) for node in main.xpath('.//details[not(@open) and not(ancestor::details[not(@open)])]')]
        rows.append((route, title, description, normalized(heading), normalized(lead), ' '.join(primary.split()), '\n\n'.join(details)))
    verify(len(rows) == 889, f'Expected 889 clean reviewed page records (66 extended RFC bloat routes removed), got {len(rows)}')
    verify(observed['archiveParentHeadingBindings'] == len(PARENT_COPY), 'Archive parent heading coverage changed')
    verify('.technical-requirements ol { list-style-type: disc; }' in (directory / '_assets/review.css').read_text(),
           'Technical requirements must render list markers as bullets')
    verify(len({row[1] for row in rows}) == len({row[2] for row in rows}) == 889, 'Titles or descriptions are duplicated')
    return rows, dict(pages=len(rows), **observed)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('site', type=Path)
    parser.add_argument('build_receipt', type=Path)
    parser.add_argument('--webcopy', type=Path)
    args = parser.parse_args()
    receipt = json.loads(args.build_receipt.read_text())
    verify(receipt['taskFirstReview'], 'Expected the reviewed candidate')
    rows, result = verify_copy(args.site, receipt)
    if args.webcopy:
        with args.webcopy.open('w', encoding='utf-8', newline='') as handle:
            writer = csv.writer(handle)
            writer.writerow(('route', 'title', 'description', 'h1', 'lead', 'primary_copy', 'reference_disclosures'))
            writer.writerows(rows)
    print(json.dumps(result, indent=2))


if __name__ == '__main__':
    main()
