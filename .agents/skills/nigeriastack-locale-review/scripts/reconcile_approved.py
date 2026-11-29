#!/usr/bin/env python3
"""Carry approved locale decisions forward on exact slots and source digests."""

import argparse
from collections import Counter
import csv
from hashlib import sha256
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'nigeriastack-audience-testing/scripts'))
from check_acceptance import LOCALES, RUNTIME_PLACEHOLDER, decision_valid, nonempty  # noqa: E402

DECISIONS = {
    'linguisticDecision': 'linguistic',
    'legalSemanticDecision': 'legal_semantic',
}
EMPTY_DECISION = {'reviewer': '', 'date': '', 'textSha256': '', 'evidenceRef': ''}


def check(condition, error):
    if not condition:
        raise ValueError(error)


def digest(data):
    return sha256(data).hexdigest()


def indexing(records, key):
    indexed = {key(record): record for record in records}
    check(len(indexed) == len(records), 'Duplicate keys in receipt')
    return indexed


def key(row):
    return row['locale'], row['slot']


def reconcile_submitted(json_bytes, csv_path):
    submitted = indexing(json.loads(json_bytes), key)
    with csv_path.open(encoding='utf-8-sig', newline='') as stream:
        audit = indexing(list(csv.DictReader(stream)), key)
    check(audit.keys() == submitted.keys(), 'Submitted CSV and JSON cover different locale slots')
    check(all(locale in LOCALES for locale, _ in submitted), 'Unknown locale in approved source receipt')
    for row_key, record in submitted.items():
        mirror = audit[row_key]
        translation = record['translation']
        target = digest(translation.encode())
        check(nonempty(translation) and mirror['approved_translation'] == translation
              and mirror['review_state'] == record['reviewState'] == 'APPROVED_FOR_RELEASE'
              and digest(mirror['source'].encode()) == record['englishSha256']
              and mirror['text_sha256'] == target,
              f'Submitted source and translation differ at {row_key}')
        for field, prefix in DECISIONS.items():
            current = record[field]
            check(decision_valid(current, target)
                  and current['reviewer'] == mirror[prefix + '_reviewer']
                  and current['date'] == mirror[prefix + '_date']
                  and current['evidenceRef'] == mirror[prefix + '_evidence'],
                  f'Submitted decision does not match its audit at {row_key}')
    return submitted


def valid_translation(slot, value):
    english = slot['english']
    return (
        nonempty(value)
        and all(english.count(token) == value.count(token) for token in slot.get('protectedTokens', []))
        and Counter(RUNTIME_PLACEHOLDER.findall(english)) == Counter(RUNTIME_PLACEHOLDER.findall(value))
    )


def matching_source(slot, row):
    return row and slot['englishSha256'] == row.get('englishSha256')


def latest_rows(slots, submitted, drafts, new_drafts):
    confirmed = set()
    rows = []
    for locale in sorted(LOCALES):
        for slot in slots.values():
            row = {
                'locale': locale, 'slot': slot['id'], 'englishSha256': slot['englishSha256'],
                'translation': '', 'reviewState': 'DRAFT_UNPUBLISHED',
                'linguisticDecision': EMPTY_DECISION, 'legalSemanticDecision': EMPTY_DECISION,
            }
            identity = key(row)
            old = submitted.get(identity)
            draft = drafts.get(identity)
            adapted = new_drafts.get(slot['english'], {}).get(locale)
            if matching_source(slot, old) and valid_translation(slot, old['translation']):
                confirmed.add(identity)
                row.update(translation=old['translation'], reviewState='LEGAL_SEMANTIC_REVIEW_APPROVED',
                           linguisticDecision=old['linguisticDecision'], legalSemanticDecision=old['legalSemanticDecision'],
                           submittedDecision=old, reconciliation='Exact source and existing decisions retained')
            elif matching_source(slot, draft) and valid_translation(slot, draft['translation']):
                row.update(translation=draft['translation'], reconciliation='Draft retained on exact source')
            elif valid_translation(slot, adapted):
                row.update(translation=adapted, reconciliation='Draft adapted for the current source')
            else:
                row['reconciliation'] = 'Slot needs translation on the current English source'
            rows.append(row)
    return rows, confirmed


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--inventory', type=Path, required=True)
    parser.add_argument('--build-receipt', type=Path, required=True)
    parser.add_argument('--approved-json', type=Path, required=True)
    parser.add_argument('--approved-csv', type=Path, required=True)
    parser.add_argument('--prior-drafts', type=Path)
    parser.add_argument('--new-drafts', type=Path, help='Optional exact-English to locale draft map.')
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    try:
        receipt = digest(args.build_receipt.read_bytes())
        inventory_bytes = args.inventory.read_bytes()
        inventory = json.loads(inventory_bytes)
        check(inventory['buildReceiptSha256'] == receipt and inventory['language'] == 'en-NG',
              'English inventory differs from the source build receipt')
        slots = indexing(inventory['slots'], lambda slot: slot['id'])
        for slot in slots.values():
            check(slot['englishSha256'] == digest(slot['english'].encode()), f'Wrong English digest at {slot["id"]}')
        submitted_bytes = args.approved_json.read_bytes()
        submitted = reconcile_submitted(submitted_bytes, args.approved_csv)
        drafts = indexing(json.loads(args.prior_drafts.read_bytes())['translations'], key) if args.prior_drafts else {}
        new_drafts = json.loads(args.new_drafts.read_bytes()) if args.new_drafts else {}
        rows, confirmed = latest_rows(slots, submitted, drafts, new_drafts)
        totals = {
            'submittedRows': len(submitted),
            'currentRows': len(rows),
            'unalteredApprovals': len(confirmed),
            'preservedDrafts': sum(1 for row in rows if row['reviewState'] == 'DRAFT_UNPUBLISHED' and row['translation']),
            'adaptedDrafts': sum(1 for row in rows if row['reconciliation'] == 'Draft adapted for the current source'),
            'unfilledDrafts': sum(1 for row in rows if not row['translation']),
            'submittedRowsNotApplied': len(submitted) - len(confirmed),
        }
        output = {
            'kind': 'locale-review', 'buildReceiptSha256': receipt, 'inventorySha256': digest(inventory_bytes),
            'renderedBuildReceiptSha256': '', 'translations': rows, 'renderedChecks': [],
            'sourceRecordSha256': {'approvedJson': digest(submitted_bytes), 'approvedCsv': digest(args.approved_csv.read_bytes())},
            'reconciliationSummary': totals,
        }
        with args.output.open('x', encoding='utf-8') as stream:
            json.dump(output, stream, indent=2, ensure_ascii=False)
            stream.write('\n')
        print(json.dumps(totals))
        return 0
    except (OSError, KeyError, TypeError, ValueError) as exc:
        print(f'Locale reconciliation failed: {exc}', file=sys.stderr)
        return 1


if __name__ == '__main__':
    sys.exit(main())
