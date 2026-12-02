"""Render the approved archive review experience without changing its URL set."""

from html import escape
import json
import re
import subprocess
from urllib.parse import urlencode

from lxml import html

from governed_copy import ENTITY_GRAPH, FAQS, ROOT_METADATA, render_answers
from review_copy import (ATLAS_TASKS, CHECK_COPY, CONTRIBUTION_COPY,
                         GUIDE_COPY, HEADING_COPY, HOME_TASKS, PARENT_COPY,
                         PARENT_RETURN_LABELS, RFC_STATUS_COPY, SECTION_COPY,
                         SECONDARY_COPY, WORKING_GROUPS)
from review_data import ATLAS_SOURCE, CHARTER, GAP_LABELS, GUIDES, LEDGER_SOURCE, SPECIFICATION_REPO

GITHUB_ORG = 'https://github.com/nigeriastack'
CONTRIBUTION_ISSUES = GITHUB_ORG + '/nigeriastack.org/issues'
CONTRIBUTION_TYPES = {'proposal': 'Proposal', 'erratum': 'Correction', 'concern': 'Public concern'}
NUMBERING = re.compile(r'^\s*\d+\.(?:\d+(?:\.\d+)*)?\.?\s*')
TASK_TOPICS = tuple(dict.fromkeys(row[1] for row in GUIDES.values()))
REVIEW_ASSETS = ('tokens.css', 'review.css', 'review.mjs')
COLLECTION_INDEXES = {
    'industries': {'industries'}, 'specifications': {'specifications'},
    'guides': {'guides', 'municipal'}, 'municipal': {'municipal'},
    'atlas': {'states', 'councils'}, 'states': {'states'}, 'councils': {'councils'},
}


def paragraph(value):
    return f'<p>{escape(value)}</p>'


def link(url, label, attrs=''):
    path, delimiter, query = url.partition('?')
    if delimiter and path.startswith('/') and not path.startswith('//'):
        # Static directory hosts can drop query values while adding their slash.
        url = f'{path.rstrip("/")}/?{query}'
    return f'<a href="{escape(url)}"{attrs}>{escape(label)}</a>'


def links(items):
    return '<ul class="link-list">' + ''.join(f'<li>{link(url, label)}</li>' for url, label in items) + '</ul>'


def native_select(name, label, options, prompt='Any'):
    entries = ''.join(f'<option value="{escape(value)}">{escape(text)}</option>' for value, text in options)
    return f'<label>{escape(label)}<select name="{name}"><option value="">{escape(prompt)}</option>{entries}</select></label>'


def input_field(name, label, placeholder=''):
    return f'<label>{escape(label)}<input type="search" name="{name}" maxlength="120" placeholder="{escape(placeholder)}"></label>'


def rfc_link(model, identifier):
    record = model.rfcs[identifier]
    return link(f'/rfcs/{identifier}', record['title'])


def record_links(model, identifiers):
    return links((f'/rfcs/{rfc}', model.rfcs[rfc]['title']) for rfc in identifiers)


def task_nav(items, label):
    entries = ''.join(f'<li>{link(url, title)}{paragraph(description)}</li>' for url, title, description in items)
    return f'<nav class="task-index" aria-label="{escape(label)}"><ul>{entries}</ul></nav>'


def collection(kind, label, fields, table=False, export=False, fallback='#browse-records', filters=''):
    grid = ''
    if table:
        cells = ''.join(f'<th scope="col">{entry}</th>' for entry in ('Industry', 'Sector', 'Gap', 'Maturity', 'Evidence'))
        grid = (f'<div class="table-results"><table><caption>Industry results</caption><thead><tr>{cells}</tr></thead>'
                '<tbody data-results data-columns="title sector gap maturity status"></tbody></table></div>')
    download = '<button type="button" data-export>Export results as JSON</button>' if export else ''
    facets = f'<details class="filter-options" data-filter-options open><summary>More filters</summary><div class="filter-fields">{filters}</div></details>' if filters else ''
    return f'''<section class="collection" data-collection-region aria-label="{escape(label)}">
<form data-collection="{kind}" aria-label="{escape(label)}">
<div class="filter-fields">{fields}</div>{facets}
<div class="form-actions"><button type="submit">Apply</button><button type="button" data-clear>Clear</button>{download}</div>
</form>
<p class="result-status" role="status" aria-live="polite" data-status></p>
{grid}<ul class="record-results{' narrow-results' if table else ''}" data-results></ul>
<div class="form-actions" data-pagination hidden><button type="button" data-previous>Previous results</button><button type="button" data-next>More results</button></div>
<noscript><p>Search and filters use JavaScript. {link(fallback, 'Browse the directory')}.</p></noscript>
</section>'''


def state_options(model):
    return sorted((row['stateCode'], row['stateName']) for row in model.states.values())


def browse(items, title='Browse the full list'):
    return f'<details id="browse-records" class="reference"><summary>{escape(title)}</summary>{links(items)}</details>'


def home(model):
    tasks = tuple(('/governance#safeguards', text, copy) if route == '/governance' else (route, text, copy)
                  for route, text, copy in HOME_TASKS)
    architecture = (
        ('Industry workflows', '/sectors'), ('Open exchange protocols', '/protocols'),
        ('Trusted records', '/protocols/sure-evidence'), ('Public institution systems', '/governance#charter'),
        ('Offline operations', '/protocols/kioskbase-registries'),
    )
    layers = ''.join(f'<li><details><summary>{escape(label)}</summary>{link(url, "Find the relevant standards")}</details></li>'
                     for label, url in architecture)
    audience_ctas = (
        '<section class="audience-tracks" aria-label="Start by role">'
        '<div class="audience-card"><p class="eyebrow">Implementers &amp; Engineers</p>'
        '<p>Read plain-language protocol guides, inspect the 14 Core RFCs with schemas, and verify sample payloads offline for free in your browser.</p>'
        f'<div class="cta-group">{link("/protocols", "Read protocol guides", " class=\"cta-primary\"")}'
        f'{link("/rfcs", "Inspect 14 Core RFCs", " class=\"cta-secondary\"")}'
        f'{link("/conformance", "Verify payloads offline", " class=\"cta-secondary\"")}</div></div>'
        '<div class="audience-card"><p class="eyebrow">Sector Architects, Regulators &amp; Citizens</p>'
        '<p>Inspect corroborated bottlenecks across 32 Nigerian industries, explore 36 States &amp; 774 LGAs, and review Working Groups 01–06 and 15 FAQs.</p>'
        f'<div class="cta-group">{link("/sectors", "Inspect 32 industries", " class=\"cta-primary\"")}'
        f'{link("/atlas", "Explore 36-State &amp; 774-LGA Atlas", " class=\"cta-secondary\"")}'
        f'{link("/governance", "Working Groups &amp; 15 FAQs", " class=\"cta-secondary\"")}</div></div>'
        '</section>'
    )
    return (audience_ctas + '<div class="home-composition">' + task_nav(tasks, 'Choose a task')
            + f'<section class="architecture" id="architecture" aria-label="How systems connect"><p class="panel-title">How systems connect</p><ul>{layers}</ul>'
              f'<p>{link("/rfcs/NS-RFC-001?" + urlencode({"from": "/#architecture"}), model.rfcs["NS-RFC-001"]["title"])}</p></section></div>'
            + links([('/governance#preservation-of-statutory-custody--authority', 'Who owns the records?'),
                     ('/conformance#RAG-H2-14', 'View published test evidence'), (GITHUB_ORG, 'Browse NigeriaStack on GitHub')]))


def industries(model):
    sectors = [(row['name'], row['name']) for row in model.groups]
    gaps = [(name, name) for name in GAP_LABELS]
    maturity = [(value, value) for value in ('Corroborated baseline', 'Research proposal', 'Normative draft')]
    fields = input_field('q', 'Industry or workflow', 'Payments or IND-01')
    filters = (native_select('sector', 'Sector', sectors) + native_select('gap', 'Gap', gaps)
               + native_select('maturity', 'Maturity', maturity)
               + native_select('sort', 'Sort by', [('title', 'Name'), ('id', 'Identifier')], 'Best match'))
    directory = sorted((route, model.industries[route.rsplit('/', 1)[1]]['name'])
                       for route in model.pages if route.startswith('/sectors/'))
    return collection('industries', 'Filter industries', fields, table=True, export=True, filters=filters) + browse(directory, 'Browse all industries')


def municipal_selector(model):
    options = ''.join(f'<option value="{row["moduleId"]}" data-module-route="{route}">{escape(row["canonicalName"])}</option>'
                      for route, row in model.modules.items())
    return f'<label>Choose a municipal workflow<select name="id"><option value="">All workflows</option>{options}</select></label>'


def protocols(model):
    fields = input_field('q', 'Search guides', 'Safe retry') + native_select('topic', 'What do you need to do?', [(value, value) for value in TASK_TOPICS], 'Any task')
    directory = [(route, GUIDE_COPY[route]['h1']) for route in GUIDES]
    municipal = '/protocols/lga-governance-stack'
    return (collection('guides', 'Find a protocol guide', fields) + browse(directory, 'Browse all protocol guides')
            + f'<section class="record-section" aria-label="Municipal integration">'
            + f'<form class="tool" action="{municipal}/" method="get" data-workflow-select>'
            + municipal_selector(model) + '<button type="submit">Show workflow</button></form>'
            + links([(municipal, 'Browse municipal workflows'), ('/atlas/lga-774', 'Find a council'),
                     ('/rfcs/NS-RFC-014', 'View implementation requirements')]) + '</section>')


def registrations(model):
    fields = input_field('id', 'Exact RFC identifier', 'NS-RFC-001') + input_field('q', 'Topic', 'Safe retry')
    filters = (native_select('status', 'Approval status', [(label, label) for label in ('Candidate standard', 'Draft', 'Ratified standard')])
               + native_select('group', 'Working Group', [(key, row['title']) for key, row in WORKING_GROUPS.items()]))
    directory = [(route, record['title']) for identifier, record in model.rfcs.items() for route in [f'/rfcs/{identifier}']]
    return (collection('specifications', 'Search the 14 Core RFCs', fields, filters=filters)
            + browse(directory, 'Browse all 14 Core RFCs')
            + f'<p class="source-action">{link(SPECIFICATION_REPO, "Browse the specification source on GitHub")} · {link("/conformance", "Run local conformance checks")}</p>')


def atlas_tools(model, scope):
    field = input_field('q', 'Place name or directory code', 'AMAC or Federal Capital Territory')
    if scope == 'atlas':
        field += native_select('scope', 'Record type', [('states', 'State or FCT'), ('councils', 'Council or area council')], 'All places')
    if scope in ('atlas', 'councils'):
        options = [(code, label) for code, label in sorted(state_options(model), key=lambda row: row[1])]
        field += native_select('jurisdiction', 'State or territory', options)
    if scope == 'states':
        field += native_select('dimension', 'Service dimension', model.dimensions.items(), 'All dimensions')
    if scope == 'atlas':
        fallback = task_nav(ATLAS_TASKS, 'Browse a directory')
        return fallback + collection(scope, 'Find a place', field, fallback='/atlas/lga-774') + f'<p>{link("/protocols/lga-governance-stack", "Explore proposed municipal workflows")}</p>'
    if scope == 'states':
        directory = [(f'/atlas/states/{code}', name) for code, name in state_options(model)]
    else:
        directory = sorted((route, f'{record["name"]} in {model.states[record["state"]]["stateName"]}') for route, record in model.councils.items())
    other = ('/atlas/lga-774', 'Switch to the council directory') if scope == 'states' else ('/atlas/states', 'Switch to states and the FCT')
    return collection(scope, 'Find a place', field) + browse(directory) + f'<p>{link(*other)}</p>'


def conformance():
    return f'''<span class="bookmark" id="test-input"></span><span class="bookmark" id="payload-input-and-sandbox-configuration"></span>
<form class="tool check-tool" id="local-verifier" aria-label="Sample payload check">
<p id="test-scope">{escape(CHECK_COPY['scope'])}</p>
<button type="button" data-example>{escape(CHECK_COPY['example'])}</button>
<label for="test-payload">{escape(CHECK_COPY['input'])}</label>
<textarea id="test-payload" rows="5" maxlength="8192" aria-describedby="test-scope" required></textarea>
<div class="form-actions">
<button type="submit">{escape(CHECK_COPY['run'])}</button><button type="button" data-receipt hidden>{escape(CHECK_COPY['download'])}</button></div>
<p role="status" data-status></p>
<details class="reference"><summary>Technical details</summary><p>The browser compares the SHA-256 digest of the sample document. The result is unsigned and covers only this comparison.</p></details>
<p>{link('#RAG-H2-14', 'Read the reference test results')}</p><noscript><p>The check uses JavaScript.</p></noscript>
</form>'''


def group_record(model, identifier, group):
    actions = [('proposal', 'Draft a proposal'), ('erratum', 'Draft a correction'), ('concern', 'Draft a concern')]
    draft = links((f'/governance?{urlencode({"group": identifier, "task": key})}#contribute', label) for key, label in actions)
    issue = CONTRIBUTION_ISSUES + '/new?' + urlencode({'title': f'{identifier.upper()} — '})
    issue_tasks = links((CONTRIBUTION_ISSUES + '/new?' + urlencode({'title': f'{identifier.upper()} — {label}: '}),
                         f'Post a {label.lower()} on GitHub') for label in CONTRIBUTION_TYPES.values())
    specs = []
    for rfc in group['rfcs']:
        joint = ' (joint review)' if rfc == 'NS-RFC-014' and identifier == 'wg-03' else ''
        specs.append(f'<li>{rfc_link(model, rfc)}{joint}</li>')
    minutes_html = ''
    for minute in model.wg_minutes_by_group.get(identifier, ()):
        decisions = ''.join(f'<li>{escape(d)}</li>' for d in minute['decisions'])
        minutes_html += (
            f'<details class="reference"><summary>Published governance record: {escape(minute["sessionTitle"])}</summary>'
            f'{paragraph(minute["attendanceSummary"])}<ul>{decisions}</ul>'
            f'{paragraph("Dissent: " + minute["dissentRecord"])}</details>'
        )
    api_endpoint = f'/api/v1/working-groups/{identifier.upper()}'
    return (f'<details class="working-group" id="{identifier}" data-working-group>'
            f'<summary>{escape(group["title"])}</summary>{paragraph(group["remit"])}{paragraph(group["examples"])}'
            f'<ul class="link-list">{"".join(specs)}</ul>{minutes_html}'
            f'<p>{link(CHARTER + "#5-multi-stakeholder-governance--the-6-standards-working-groups", "Read the charter remit")} · '
            f'Autonomous API: <code>POST {escape(api_endpoint)}/submissions</code></p>'
            f'<div data-draft-actions hidden>{draft}</div><noscript>{issue_tasks}</noscript>'
            f'<p>{link(issue, "Open a public GitHub issue for this group", " data-group-intake rel=\"noreferrer\"")}</p></details>')


def draft_form():
    names = [('problem', 'Problem'), ('affected', 'Who it affects'), ('binding', 'Clause or requirement'),
             ('expected', 'Expected change'), ('example', 'Example with sample data'), ('disclosure', 'Relevant interests to disclose')]
    textareas = ''.join(f'<label>{label}<textarea rows="2" maxlength="2000" name="{field}"{" required" if field == "problem" else ""}></textarea></label>' for field, label in names)
    groups = native_select('group', 'Working Group', [(key, row['title']) for key, row in WORKING_GROUPS.items()], 'Choose a group')
    tasks = native_select('task', 'Type of contribution', CONTRIBUTION_TYPES.items(), 'Choose a type')
    issue = link(CONTRIBUTION_ISSUES + '/new', 'Open public issue on GitHub',
                 ' data-open-intake aria-describedby="intake-steps" target="_blank" rel="noopener noreferrer"')
    return f'''<form data-proposal-draft method="dialog" class="tool draft-form" aria-label="Prepare a local draft" hidden>
{paragraph(CONTRIBUTION_COPY['availability'])}{paragraph(CONTRIBUTION_COPY['instructions'])}
<div class="filter-fields">{groups}{tasks}{input_field('rfc', 'RFC identifier, if applicable')}{input_field('revision', 'Source revision, if known')}</div>
{paragraph(CONTRIBUTION_COPY['disclosure'])}{textareas}
<div class="form-actions"><button type="submit">Prepare draft</button><button type="button" data-copy-draft>Copy draft</button>
<button type="button" data-download-draft>Download draft</button></div>
<label>Local draft<textarea data-draft-output rows="6" readonly></textarea></label><p role="status" data-draft-status></p>
<p id="intake-steps">Copy your draft, open the public GitHub form in a new tab, then paste and review it before submitting. On the live D1 Worker portal, submissions also persist via HTTP POST to <code>/api/v1/working-groups/WG-0X/submissions</code> with zero query-string PII leakage.</p>
<p>{issue} · {link(CONTRIBUTION_ISSUES, 'Browse existing issues')}</p>
</form><noscript>{paragraph(CONTRIBUTION_COPY['availability'])}{paragraph(CONTRIBUTION_COPY['instructions'])}
{paragraph(CONTRIBUTION_COPY['disclosure'])}<p>{link('#working-groups', 'Find your Working Group and choose a contribution type')}.</p></noscript>'''


FAQ_TOPICS = {
    'institutional-status--statutory-agency-boundaries': 'Role and responsibilities',
    'technical-protocol--data-security-clarifications': 'Protocols and the Atlas',
    'legal-admissibility--regulatory-scope-definitions': 'Participation and reuse',
}


def governance(model, heading, label, section, faq_topic):
    anchor = heading.get('id')
    if anchor in FAQS:
        faq = FAQS[anchor]
        question = escape(faq['question'])
        return (f'<details class="answer" data-answer="{anchor}" data-faq-topic="{faq_topic}"><summary>{question}</summary>'
                f'{heading_markup(heading, faq["question"])}{paragraph(faq["answer"])}'
                '<button type="button" data-copy-answer>Copy answer link</button><p role="status" data-answer-status></p></details>')
    result = heading_markup(heading, label) + section
    if anchor == 'faqs':
        choices = ''.join(f'<option value="{key}">{topic}</option>' for key, topic in FAQ_TOPICS.items())
        result += ('<label>Choose a topic<select data-faq-filter><option value="">All questions</option>'
                   + choices + '</select></label><p role="status" data-faq-status></p>')
    if anchor == 'charter':
        result += paragraph('The institutional charter sets the independence and participation rules for the commons.') + f'<p>{link(CHARTER, "Read the institutional charter")}</p>'
    if anchor == 'safeguards':
        result += f'<p>{link(CHARTER, "Read the safeguards and disclosure policy")}</p>'
    if anchor == 'working-groups':
        result += '<label>Find a group by topic<select data-group-filter><option value="">All topics</option>' + ''.join(
            f'<option value="{key}">{escape(value["title"])}</option>' for key, value in WORKING_GROUPS.items()) + '</select></label><p role="status" data-group-status></p>'
    pairs = {
        'core-architecture--evidence-working-groups-wg-01--wg-02': ('wg-01', 'wg-02'),
        'financial-consent--commerce-working-groups-wg-03--wg-04': ('wg-03', 'wg-04'),
        'civic-offline--agent-safety-working-groups-wg-05--wg-06': ('wg-05', 'wg-06'),
    }
    if anchor in pairs:
        result += '<div class="group-list">' + ''.join(group_record(model, key, WORKING_GROUPS[key]) for key in pairs[anchor]) + '</div>'
    if anchor == 'submitting-standards-extensions--errata':
        result += draft_form() + f'<p class="source-action">{link(GITHUB_ORG, "Browse the project on GitHub")}</p>'
    return result


def heading_markup(node, value):
    identifier = node.get('id')
    attribute = f' id="{escape(identifier)}"' if identifier else ''
    return f'<{node.tag}{attribute}>{escape(value)}</{node.tag}>'


PRESERVED_SECTIONS = {
    '/': {'open-specifications-and-reference-tooling', 'decoupled-interoperability-without-centralized-databases',
          'core-capability-layer', 'statutory-authority-of-record', 'vendor-neutrality-and-open-licensing-standards'},
    '/governance': {'operational-independence-and-purpose', 'preservation-of-statutory-custody--authority',
                    'specification-licensing-cc0-standard'},
}


def source_paragraphs(heading):
    siblings = []
    for next_node in heading.itersiblings():
        if next_node.tag != 'p':
            break
        siblings.append(html.tostring(next_node, encoding='unicode', with_tail=False))
    return ''.join(siblings)


def archive_outline(route, root, model):
    sections = []
    # Archive labels are the wireframe reference. Keep scoped labels where the
    # old headings themselves assert unsupported browser or sandbox features.
    headings = HEADING_COPY.get(route, {}) if route == '/conformance' else {}
    copy = SECTION_COPY.get(route, {})
    faq_topic = ''
    for node in root.xpath('.//h2|.//h3|.//h4|.//h5|.//h6'):
        anchor = node.get('id', '')
        original = node.text_content()
        if route == '/rfcs' and anchor in ('extended-specification-track-ns-rfc-015-through-ns-rfc-080', 'complete-66-specification-extended-index'):
            continue
        label = headings.get(anchor, NUMBERING.sub('', original))
        if anchor in PRESERVED_SECTIONS.get(route, ()):
            text = source_paragraphs(node)
        else:
            text = paragraph(copy[anchor]) if anchor in copy else ''
        if route == '/governance':
            if anchor in FAQ_TOPICS:
                faq_topic = anchor
            sections.append(governance(model, node, label, text, faq_topic))
            continue
        if route == '/rfcs':
            match = re.match(r'(NS-RFC-\d{3}):', original)
            if match:
                identifier = match.group(1)
                if identifier not in model.rfcs:
                    continue
                label = model.rfcs[identifier]['title']
                text = f'<p>{rfc_link(model, identifier)}</p>'
            if anchor == 'draft-candidate-standard-ratified-standard-extended-track':
                text = paragraph('All 14 Core RFCs (NS-RFC-001 through NS-RFC-014) are Candidate Standards bound to verified Git blob hashes in specs/rfcs/.')
        industry = re.match(r'^(IND-\d{2}):', original)
        if route == '/sectors' and industry:
            identifier = industry.group(1)
            destination = next(path for path in model.pages if path.endswith('/' + identifier))
            label = model.industries[identifier]['name']
            text = f'<p>{link(destination, "Read industry profile")}</p>'
        if route == '/conformance' and anchor in REF_CHECKS:
            text += record_links(model, REF_CHECKS[anchor])
        if route == '/conformance' and anchor == 'test-input':
            sections.append(f'<h3>{escape(label)}</h3><p>{link("#test-payload", "Go to the sample input")}</p>')
            continue
        if anchor in SECTION_LINKS:
            text += links(SECTION_LINKS[anchor])
        sections.append(heading_markup(node, label) + text)
    content = ''.join(sections)
    if route == '/governance':
        return content
    if route == '/conformance':
        return f'<section class="reference-content" aria-label="Check scope and references">{content}</section>'
    return f'<details class="reference" data-outline><summary>Read the reference notes</summary>{content}</details>'


REF_CHECKS = {
    'cryptographic-evidence-checks-sureevidence--ns-rfc-001': ('NS-RFC-005',),
    'consent--revocation-envelopes-clearam--ns-rfc-002': ('NS-RFC-006',),
    'idempotency--treasury-routing-confluence--ns-rfc-003--ns-rfc-009': ('NS-RFC-003', 'NS-RFC-009'),
    'delegated-authority-guardrails-givepower--ns-rfc-008': ('NS-RFC-008',),
}
SECTION_LINKS = {
    'cryptographic-evidence-sureevidence': (('/protocols/sure-evidence', 'Read the SureEvidence guide'), ('/rfcs/NS-RFC-005', 'Read the specification'), ('/conformance', 'Verify sample digest in browser')),
    'permitted-consent-envelopes-clearam': (('/protocols/clearam-consent', 'Read the ClearAm guide'), ('/rfcs/NS-RFC-006', 'Read the specification'), ('/conformance', 'Verify consent sample in browser')),
    'offline-store-and-forward-sync-kioskbase': (('/protocols/kioskbase-registries', 'Read the KioskBase guide'), ('/rfcs/NS-RFC-004', 'Read the specification'), ('/conformance', 'Verify offline digest in browser')),
    'submitting-new-industry-workflow-rfcs': (('/governance#contribute', 'Prepare a contribution'),),
}


def review_footer(wordmark, notice, attribution):
    groups = (
        ('Explore', (('/sectors', 'Industries'), ('/protocols', 'Protocol guides'),
                     ('/rfcs', 'Specifications'), ('/conformance', 'Conformance check'), ('/atlas', 'Atlas'))),
        ('Project', (('/governance#charter', 'Charter'), ('/governance#working-groups', 'Working Groups'),
                     ('https://creativecommons.org/publicdomain/zero/1.0/', 'Open licence'))),
        ('Developer resources', ((GITHUB_ORG, 'NigeriaStack on GitHub'), (SPECIFICATION_REPO, 'Specification source'))),
    )
    navigation = ''.join(f'<nav aria-label="{label}"><p class="footer-label">{label}</p>{links(items)}</nav>'
                         for label, items in groups)
    identity = f'<div class="footer-brand">{wordmark}<p>Independent commons for open technical specifications.</p><p>{link("https://digiteco.org", attribution)}</p></div>'
    return f'<div class="frame footer-inner">{identity}{navigation}</div>' + (f'<div class="frame">{notice}</div>' if notice else '')


def source_notice(archive):
    notice = archive.xpath('./blockquote[1]')[0]
    notice.set('class', 'footer-notice')
    return html.tostring(notice, encoding='unicode')


def child_navigation(route):
    family = '/' + route.split('/')[1]
    if route == '/search':
        family = '/'
    collection_route = family
    if route.startswith('/protocols/lga-governance-stack/'):
        collection_route = '/protocols/lga-governance-stack'
    if route.startswith('/atlas/states/'):
        collection_route = '/atlas/states'
    if route.startswith('/atlas/lga-774/'):
        collection_route = '/atlas/lga-774'
    destinations = tuple(dict.fromkeys((family, collection_route)))
    entries = [link(url, PARENT_RETURN_LABELS[url], ' data-return-collection') for url in destinations]
    if route == '/rfcs/NS-RFC-001':
        entries.append(link('/#architecture', 'Back to how systems connect', ' data-return-architecture hidden'))
    entries.append(link('/search', 'Back to search', ' data-return-search hidden'))
    return '<nav class="record-return" aria-label="Return to browse">' + ''.join(entries) + '</nav>'


def archive_sections(source):
    groups = {}
    for heading in source.xpath('./h2'):
        aliases = []
        for element in heading.itersiblings():
            if element.tag == 'h2':
                break
            aliases.extend(element.xpath('descendant-or-self::*[@id]/@id'))
        groups[heading.get('id')] = aliases
    return groups


def section_body(anchor, aliases, title, content):
    seen = set()
    bookmarks = []
    for alias in aliases:
        if alias not in seen:
            bookmarks.append(f'<span class="bookmark" id="{escape(alias)}"></span>')
            seen.add(alias)
    heading = f'<h2 id="{escape(anchor)}">{escape(title)}</h2>' if anchor else f'<h2>{escape(title)}</h2>'
    return ''.join(bookmarks) + heading + content


def child_sections(source, sections):
    groups = archive_sections(source)
    output = []
    for topic, title, content in sections:
        anchor = None
        aliases = ()
        if topic:
            # Some source IDs include a jurisdiction-specific council count.
            anchor, = (identifier for identifier in groups if identifier.startswith(topic))
            aliases = groups.pop(anchor)
        output.append(f'<section class="record-section">{section_body(anchor, aliases, title, content)}</section>')
    if groups:
        raise ValueError(f'Unmapped archive topics: {", ".join(groups)}')
    return ''.join(output)


def reader_requirements(record):
    pieces = record['markdown'].splitlines()
    first_section = next((index for index, line in enumerate(pieces) if line.startswith('## ')), len(pieces))
    markup = subprocess.run(['pandoc', '-f', 'gfm-raw_html-smart', '-t', 'html5', '--wrap=none'],
                            input='\n'.join(pieces[first_section:]), text=True, capture_output=True, check=True).stdout
    root = html.fragment_fromstring(markup, create_parent='div')
    for node in root.xpath('.//h1|.//h2|.//h3|.//h4|.//h5|.//h6'):
        node.tag = f'h{min(6, max(3, int(node.tag[-1]) + 1))}'
        node.attrib.pop('id', None)
        title = NUMBERING.sub('', node.text_content()).lstrip('\\) ')
        node.clear(keep_tail=True)
        node.text = title
    for table in root.xpath('.//table'):
        for heading in table.xpath('./thead/tr/th'):
            heading.set('scope', 'col')
        wrapper = html.Element('div', {'class': 'table-scroll', 'tabindex': '0', 'role': 'region', 'aria-label': 'Specification table'})
        table.addprevious(wrapper)
        wrapper.append(table)
    # The reader labels this source state in public terms. The linked source retains the literal field values.
    return ''.join(html.tostring(element, encoding='unicode') for element in root).replace('DRAFT_UNPUBLISHED', 'Unpublished draft')


def rfc_reader(route, archive, model):
    identifier = route.rsplit('/', 1)[1]
    record = model.rfcs.get(identifier)
    if record is None:
        raise ValueError(f'Bloated extended stub {identifier} must not be rendered in v2.7 clean build.')
    title = record['title']
    group = record['group']
    contribution = '/governance?' + urlencode({'group': group, 'task': 'erratum', 'rfc': identifier, 'revision': record['blob']}) + '#contribute'
    related = [(f'/governance#{group}', WORKING_GROUPS[group]['title'])]
    if identifier == 'NS-RFC-014':
        related.extend([('/governance#wg-03', 'Joint review with the consent, privacy and public revenue group'), ('/protocols/lga-governance-stack', 'Browse municipal workflows')])
    metadata = (paragraph(RFC_STATUS_COPY['core']) + links(related)
                + '<details class="reference"><summary>Source revision</summary>'
                + f'<p><code>{record["blob"]}</code></p></details>')
    requirements = ('<details class="reference technical-requirements"><summary>Read technical requirements</summary>'
                    + reader_requirements(record) + '</details>')
    check = paragraph(CHECK_COPY['scope']) + f'<p>{link("/conformance", "Run local browser conformance check", " class=\"cta-primary\"")}</p>'
    source = links([(record['url'], 'Read the source specification'), (contribution, 'Prepare a correction for this revision')])
    groups = archive_sections(archive)
    labels = ('Status and Working Group', 'Requirements', 'Verification scope', 'Source and corrections')
    sections = [section_body(anchor, aliases, label, body) for (anchor, aliases), label, body
                in zip(groups.items(), labels, (metadata, requirements, check, source), strict=True)]
    content = (f'<section class="record-section">{sections[0]}</section>'
               f'<div class="reader"><section>{sections[1]}</section>'
               f'<aside aria-label="Source and verification">{sections[2]}{sections[3]}</aside></div>')
    return f'{title} ({identifier})', record['summary'], content, {
        'id': identifier, 'kind': 'specifications', 'status': RFC_STATUS_COPY['core'], 'track': 'Core',
        'group': [group, 'wg-03'] if identifier == 'NS-RFC-014' else [group],
        'meta': {'title': f'{title} | NigeriaStack specification'},
    }


def guide_record(route, archive, model):
    copy = GUIDE_COPY[route]
    topic, primary, related = GUIDES[route][1:4]
    sections = [('1-exchange-overview', topic, paragraph(GUIDES[route][4])),
                ('2-protocol-workflow', 'Applicable specifications', record_links(model, (primary, *related))),
                ('3-normative-specification', 'Verification and source',
                 paragraph(CHECK_COPY['scope'])
                 + links([('/conformance', 'Verify sample payload in browser'), (model.rfcs[primary]['url'], 'Read the source specification')]))]
    return copy['h1'], copy['lead'], child_sections(archive, sections), {'kind': 'guides', 'topics': [topic]}


MECH_LABELS = {
    'MECH-01': 'Access to source records',
    'MECH-02': 'Service coverage',
    'MECH-03': 'Meaning of shared data',
    'MECH-04': 'Transaction continuity',
    'MECH-05': 'Trust in records',
    'MECH-06': 'Offline continuity',
    'MECH-07': 'Commercial and procurement barriers',
    'MECH-08': 'Implementation resources',
}


def industry_record(route, archive, model):
    identifier = route.rsplit('/', 1)[1]
    record = model.industries[identifier]
    category = model.sector_by_industry[identifier]
    proposals = tuple(key for key in record['nigeriaStackIntervention']['rfcs'] if key in model.rfcs)
    provenance = record['assessmentProvenance']
    stewards = ', '.join(record.get('statutoryStewards', []))
    supply = ', '.join(record.get('documentedDomesticSupply', []))
    official_links = [(s['url'], f'{s["publisher"]} — {s["title"]}') for s in record.get('officialStackLinks', [])]
    gap_names = [MECH_LABELS.get(m, m) for m in record.get('residualGapMechanisms', [])]
    primary_gap = gap_names[0] if gap_names else 'Unassigned'
    flow_steps = ''.join(f'<li>{escape(step)}</li>' for step in record.get('userFlowSteps', []))
    sections = [
        ('1-existing-nigerian-services', 'Statutory stewards & verified Nigerian systems',
         paragraph(f'Statutory stewards: {stewards}.')
         + paragraph(f'Documented domestic platforms & market context: {supply}.')
         + (links(official_links) if official_links else '')),
        ('2-cross-provider-interoperability', 'User needs, pain points & failure mode',
         paragraph(f'Target stakeholders: {record.get("targetPersonas", "")}.')
         + paragraph(f'Core user need: {record.get("userNeedSummary", "")}')
         + paragraph(f'Documented failure mode: {record["concreteFailureMode"]}')
         + paragraph(f'Interoperability bottlenecks: {", ".join(gap_names)}.')),
        ('3-relevant-open-specifications', 'Integration userflow & specifications',
         (f'<ul class="flow-steps">{flow_steps}</ul>' if flow_steps else '')
         + record_links(model, proposals)
         + f'<p>{link("/conformance", "Run browser conformance check", " class=\"cta-primary\"")}</p>'),
        ('4-industry-evidence-ledger', 'Evidence baseline & corrections',
         paragraph(f'Corroborated regulatory baseline reviewed {provenance["reviewedOn"]}. {provenance["limitation"]}')
         + links([(LEDGER_SOURCE, 'Read the industry ledger'), ('/governance#contribute', 'Share a source or submit a sector correction')])),
    ]
    return record['name'], f'{category}. {record.get("userNeedSummary", "")}', child_sections(archive, sections), {
        'kind': 'industries', 'id': identifier, 'sector': category, 'gap': primary_gap, 'maturity': 'Corroborated baseline', 'status': 'Corroborated baseline',
        'aliases': [model.rfcs[rfc]['title'] for rfc in proposals] + record.get('statutoryStewards', []) + record.get('documentedDomesticSupply', []),
        'meta': {'description': f'{record["name"]} interoperability baseline, Nigerian statutory stewards, concrete pain points, and integration userflow.'},
    }


def state_record(route, archive, model):
    code = route.rsplit('/', 1)[1]
    record = model.states[code]
    provenance = model.readiness[code]['assessmentProvenance']
    values = ''.join(f'<div><dt>{escape(label)}</dt><dd>Not yet assessed</dd></div>' for label in model.dimensions.values())
    sections = [
        ('1-jurisdictional-overview', 'Directory record',
         paragraph(f'{record["zone"]}. Administrative seat: {record["capital"]}. Council records: {record["lgaCount"]}.')),
        ('2-eight-dimension-service-readiness', 'Service readiness', f'<dl class="fact-list">{values}</dl>'),
        ('3-constitutional-council-roster', 'Councils in this jurisdiction',
         f'<p>{link(f"/atlas/lga-774?jurisdiction={code}", "Browse and filter councils")}</p>'
         + links((url, model.councils[url]['name']) for url in model.councils_by_state[code])),
        ('4-data-provenance', 'Sources and assessment limits',
         paragraph(f'The Atlas found no evidence sufficient to assess these services as of the {next(iter(provenance.values()))["reviewedOn"]} review.')
         + links([(ATLAS_SOURCE + '/subnational-36states-fct-atlas.json', 'Read the state and FCT evidence')])),
    ]
    return record['stateName'], f'Find councils and check what the Atlas has assessed in {record["stateName"]}.', child_sections(archive, sections), {
        'kind': 'states', 'id': code, 'jurisdiction': code, 'aliases': [record['zone']], 'status': 'Not yet assessed',
        'dimension': list(model.dimensions),
        'meta': {'description': f'Read the {record["stateName"]} profile, related council directory and evidence available for service readiness.'},
    }


def council_record(route, archive, model):
    record = model.councils[route]
    code = record['state']
    state = model.states[code]
    audit = record['audit']
    sources = [(model.sources[ref]['url'], model.sources[ref]['publisher']) for ref in audit['sourceRefs'] if ref in model.sources]
    title = record['name']
    jurisdiction = state['stateName']
    identity = 'The reviewed source corroborates the directory name.' if record['checked'] and sources else 'The directory name or source match still needs review.'
    if not record['checked']:
        identity += f' The reviewed registry lists the spelling {record["reviewed_name"]}. Confirm the name with the responsible authority.'
    sections = [
        ('1-local-government-overview', 'Council identity',
         paragraph(f'Directory code: {record["code"]}.') + f'<p>{link(f"/atlas/states/{code}", jurisdiction)}</p>'),
        ('2-municipal-service-workflows', 'Proposed municipal workflows',
         links([('/protocols/lga-governance-stack', 'Browse municipal workflows'), ('/rfcs/NS-RFC-014', 'Read the municipal specification')])),
        ('3-canonical-name-provenance', 'Name and sources', paragraph(identity)
         + paragraph(f'Name reviewed {audit["reviewedOn"]}.')
         + links([*sources, (ATLAS_SOURCE + '/lga-774-constitutional-registry.json', 'Read the council registry')])),
        ('4-local-integration-provenance', 'Service availability',
         paragraph('Ask the council which services are open. The Atlas has yet to assess local service availability.')),
    ]
    return title, f'Council directory entry in {jurisdiction}.', child_sections(archive, sections), {
        'kind': 'councils', 'id': record['code'], 'jurisdiction': code, 'place': jurisdiction, 'aliases': record['aliases'] + [jurisdiction], 'status': 'Directory record',
        'meta': {'title': f'{title} in {jurisdiction} | NigeriaStack Atlas',
                 'description': f'Read the directory record for {title} in {jurisdiction}. Find its name sources and related municipal workflows.'},
    }


MODULE_DETAILS = (
    ('Report a fault or service issue', 'Record the concern. Assign it to the responsible officer and document the response before closing it.'),
    ('Review a building application', 'Record the site and route the application to the competent planning authority for review.'),
    ('Record a sanitation service', 'Record a documented service or discharge and link it to any authorised receipt.'),
    ('Review a shop or stall licence', 'Check the issuing authority and current fee schedule before linking a permit to a receipt.'),
    ('Record a vital event', 'Capture the event for review and reconcile it with the authorised registry.'),
    ('Review a community attestation', 'Route the request to the authorised issuer and record its decision or any evidence still needed.'),
    ('Record a safety inspection', 'Capture a site visit and the authorised clearance, including when it expires.'),
    ('Verify community works', 'Connect the work evidence to the procurement record for review before any authorised payout.'),
    ('Reconcile a property assessment', 'Match parcel boundaries with the applicable schedule and verify the authority before handling payment.'),
    ('Review a market or corridor ticket', 'Check the issuing authority, fee schedule and whether the ticket is recognised across councils.'),
    ('Record a primary health encounter', 'Capture permitted information so the responsible health provider can reconcile it through an authorised system.'),
    ('Reconcile council financial records', 'Compare council records and receipts with bank settlement evidence. Publish only approved aggregates.'),
    ('Manage a customary court record', 'Keep docket control with the competent registrar. Follow restrictions on individual and family records.'),
    ('Connect a parcel to an address', 'Link the field reference to the approved street naming record through an authorised officer.'),
)


def module_record(route, archive, model):
    record = model.modules[route]
    identifier = record['moduleId']
    title, action = MODULE_DETAILS[int(identifier[4:]) - 1]
    sections = [
        ('1-municipal-workflow', 'Authority and service availability',
         paragraph('Confirm who runs the service, how to access it and what it costs. The module is a proposal and deployment has yet to be assessed.')),
        ('2-offline-first-capture', 'Proposed workflow', paragraph(action)),
        ('3-conformance--atlas-integration', 'Specifications and directory', record_links(model, ('NS-RFC-014', 'NS-RFC-004'))
         + links([('/atlas/lga-774', 'Find a council'), ('/governance#wg-05', 'Find the Working Group'),
                  (ATLAS_SOURCE + '/lga-14-service-modules-spec.json', 'Read the module source')])),
    ]
    return title, f'{record["canonicalName"]}. A proposed municipal workflow for the institutions responsible for this service.', child_sections(archive, sections), {
        'kind': 'municipal', 'id': identifier, 'status': 'Research proposal', 'aliases': [record['canonicalName']],
    }


def known_parent(route, model):
    if route == '/':
        return home(model)
    if route == '/sectors':
        return industries(model)
    if route == '/protocols':
        return protocols(model)
    if route == '/rfcs':
        return registrations(model)
    if route == '/atlas':
        return atlas_tools(model, 'atlas')
    if route == '/conformance':
        return conformance()
    return f'<nav class="jump-links" aria-label="Governance tasks"><p>{link("#working-groups", "Find a Working Group")}{link("#charter", "Read the charter")}{link("#safeguards", "Inspect safeguards")}{link("#contribute", "Prepare a contribution")}{link("#faqs", "Common questions")}</p></nav>'


def secondary(route, archive, model):
    copy = SECONDARY_COPY[route]
    params = {'kind': 'directories'}
    if route == '/search':
        fallback = links([(path, name['h1']) for path, name in PARENT_COPY.items() if path != '/'])
        tool = collection('all', 'Search NigeriaStack', input_field('q', 'Name, topic or identifier', 'AMAC or NS-RFC-001'), fallback='#directory-links')
        output = tool + f'<section id="directory-links" class="record-section"><h2>Browse by topic</h2>{fallback}</section>'
    elif route in ('/atlas/states', '/atlas/lga-774'):
        output = atlas_tools(model, 'states' if route.endswith('/states') else 'councils')
    else:
        directory = [(path, MODULE_DETAILS[int(item['moduleId'][4:]) - 1][0]) for path, item in model.modules.items()]
        fields = input_field('q', 'Task or module name') + municipal_selector(model)
        output = collection('municipal', 'Find a municipal workflow', fields) + browse(directory, 'Browse all municipal workflows')
        output += f'<p>{rfc_link(model, "NS-RFC-014")}</p>' + links([('/atlas/lga-774', 'Find a council'), ('/governance#wg-05', 'Find the Working Group')])
        params['kind'] = 'guides'
    return copy['h1'], copy['lead'], output + archive_outline(route, archive, model), {**params, 'meta': copy}


def update_graph(graph, route, title, summary, faq):
    source = json.loads(graph)
    breadcrumb = next(node for node in source['@graph'] if node.get('@type') == 'BreadcrumbList')
    breadcrumb['itemListElement'][-1]['name'] = title
    url = f'https://nigeriastack.org{route}'
    entity = {'@type': 'FAQPage' if faq else 'WebPage', '@id': url + '#entity', 'url': url,
              'name': title, 'description': summary, 'inLanguage': 'en-NG',
              'isPartOf': {'@id': 'https://nigeriastack.org/#website'},
              'publisher': {'@id': 'https://nigeriastack.org/#organization'},
              'breadcrumb': {'@id': breadcrumb['@id']}}
    if faq:
        entity['mainEntity'] = [{'@type': 'Question', 'name': row['question'], 'url': url + '#' + anchor,
                                 'acceptedAnswer': {'@type': 'Answer', 'text': row['answer']}}
                                for anchor, row in faq]
    data = {'@context': ENTITY_GRAPH['@context'], '@graph': [*ENTITY_GRAPH['@graph'], breadcrumb, entity]}
    return json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')


def render_review(route, archive, model, graph, archive_metadata):
    original_h1 = archive.xpath('.//h1')[0]
    notice = source_notice(archive) if route in PARENT_COPY else ''
    if route in PARENT_COPY:
        copy = PARENT_COPY[route]
        title, lead = original_h1.text_content(), copy['lead']
        body = known_parent(route, model) + archive_outline(route, archive, model)
        fields = {'kind': 'parents', 'meta': copy}
    else:
        if route in SECONDARY_COPY:
            render = secondary
        elif route in model.councils:
            render = council_record
        elif route in model.modules:
            render = module_record
        elif route in GUIDES:
            render = guide_record
        elif route.startswith('/atlas/states/'):
            render = state_record
        elif route.startswith('/sectors/'):
            render = industry_record
        elif route.startswith('/rfcs/'):
            render = rfc_reader
        else:
            raise ValueError(f'Missing review binding: {route}')
        title, lead, body, fields = render(route, archive, model)
        body = child_navigation(route) + body
    meta = fields.pop('meta', {})
    if route == '/governance':
        faq = [(node.get('id'), FAQS[node.get('id')]) for node in archive.xpath('.//*[@id]') if node.get('id') in FAQS]
        if len(faq) != len(FAQS):
            raise ValueError('A reviewed question lost its existing Governance fragment')
    else:
        faq = []
    if route in ROOT_METADATA:
        governed = ROOT_METADATA[route]
        seo_title = governed['title']
        # The historical description spans executable suites. Scope this build
        # to the one verified browser check and link the reference receipt.
        description = meta['description'] if route == '/conformance' else governed['metaDescription']
    elif route == '/search':
        seo_title = archive_metadata['seo_title']
        description = meta['description']
    else:
        seo_title = meta.get('title', title + ' | NigeriaStack')
        description = meta.get('description', lead)
    opening = original_h1.getnext()
    if route in ('/', '/atlas', '/governance') and opening is not None and opening.tag == 'p':
        opening.set('class', 'lead')
        intro = html.tostring(opening, encoding='unicode', with_tail=False)
    else:
        intro = f'<p class="lead">{escape(lead)}</p>'
    root = html.fragment_fromstring(heading_markup(original_h1, title) + intro + body + render_answers(route), create_parent='div')
    return root, seo_title, description, update_graph(graph, route, title, description, faq), notice, {'title': title, **fields}
