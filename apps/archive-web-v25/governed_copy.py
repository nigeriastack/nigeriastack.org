"""Read the previously reviewed copy used by the NigeriaStack portal."""

from collections import defaultdict
from hashlib import sha256
from html import escape
from pathlib import Path
import json
import re


CANONICAL = Path(__file__).resolve().parents[2] / 'content/canonical'
REVIEWED = CANONICAL / 'reviewed-v2.1'


def read(path):
    return json.loads(path.read_bytes())


BINDINGS = read(REVIEWED / 'bindings.json')
for source in BINDINGS['sourceCopies']:
    path = REVIEWED / source['file']
    if sha256(path.read_bytes()).hexdigest() != source['reviewedSha256']:
        raise ValueError(f'Reviewed copy differs from its recorded digest: {path.name}')


def question_anchor(question):
    return re.sub(r'[^a-z0-9]+', '-', question.casefold()).strip('-')


FAQS = {question_anchor(row['question']): row for row in read(REVIEWED / 'faq.json')}
if len(FAQS) != 15 or any(row['claimStatus'] != 'LOCAL_COPY_REVIEW_APPROVED' for row in FAQS.values()):
    raise ValueError('Expected the fifteen locally reviewed Governance questions')

ENTITY_GRAPH = read(REVIEWED / 'jsonld-baseline.json')
ROOT_METADATA = {row['route']: row for row in read(CANONICAL / 'v2.3/researched-root-copy.json')['rootPages']}


def answer_groups():
    reviewed = {row['id']: row for row in read(REVIEWED / 'answer-units.json')}
    selected = read(REVIEWED / 'benchmark-answer-overrides.json')
    shared = defaultdict(list)
    standalone = []
    for binding in BINDINGS['answerCrosswalk']:
        row = reviewed[binding['answerId']]
        if binding['renderWithRagId']:
            shared[binding['renderWithRagId']].append(row)
        else:
            standalone.append(row)
    grouped = defaultdict(list)
    for query in read(CANONICAL / 'rag-geo-aeo-15-benchmarks.json')['benchmarks']:
        identity = query['benchmarkId']
        aliases = shared[identity]
        prose = [(row['id'], row['leadAnswer']) for row in aliases] or [(identity, selected[identity])]
        grouped[query['boundRoute']].append((identity, query['h2Heading'], prose))
    for row in standalone:
        grouped[row['route']].append((row['id'], row['h2'], [(row['id'], row['leadAnswer'])]))
    return dict(grouped)


ANSWERS = answer_groups()


def render_answers(route):
    sections = []
    for identity, heading, prose in ANSWERS.get(route, ()):
        paragraphs = []
        for source_id, text in prose:
            alias = f' id="{source_id}"' if source_id != identity else ''
            paragraphs.append(f'<p{alias} data-answer-source="{source_id}">{escape(text)}</p>')
        sections.append(f'<section class="record-section" data-governed-answer><h2 id="{identity}">{escape(heading)}</h2>'
                        + ''.join(paragraphs) + '</section>')
    return ''.join(sections)
