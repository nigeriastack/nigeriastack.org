import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  createWorkingGroupSubmission,
  detectDraftQueryLeak,
  getWorkingGroupDetail,
  listWorkingGroups,
  publishWorkingGroupMinutes,
  validateSubmissionInput,
  type WgD1Database,
} from "../../apps/web/src/working-groups-portal.ts";

function createSqliteD1Adapter(): { db: WgD1Database; raw: DatabaseSync } {
  const raw = new DatabaseSync(":memory:");
  const root = process.cwd();
  raw.exec(fs.readFileSync(path.join(root, "apps/web/migrations/0001_ngstack_d1_fts5_schema.sql"), "utf8"));
  raw.exec(fs.readFileSync(path.join(root, "apps/web/migrations/0002_working_groups_governance_portal.sql"), "utf8"));
  raw.exec(fs.readFileSync(path.join(root, "scripts/seed-d1-from-canonical-json.sql"), "utf8"));

  const db: WgD1Database = {
    prepare(query: string) {
      const stmt = raw.prepare(query);
      return {
        bind(...values: unknown[]) {
          return {
            async all<T = Record<string, unknown>>() {
              return { results: stmt.all(...(values as any[])) as T[] };
            },
            async run() {
              stmt.run(...(values as any[]));
              return { success: true };
            },
          };
        },
        async all<T = Record<string, unknown>>() {
          return { results: stmt.all() as T[] };
        },
        async run() {
          stmt.run();
          return { success: true };
        },
      };
    },
  };
  return { db, raw };
}

test("Working Groups portal lists all 6 WGs and charter baseline minutes from live SQLite/D1", async () => {
  const { db, raw } = createSqliteD1Adapter();
  try {
    const res = await listWorkingGroups(db);
    assert.equal(res.persistenceMode, "D1_LIVE");
    assert.equal(res.workingGroups.length, 6);
    assert.deepEqual(res.workingGroups[0].ownedRfcs, ["NS-RFC-001", "NS-RFC-002", "NS-RFC-003"]);
    assert.deepEqual(res.workingGroups[5].ownedRfcs, ["NS-RFC-008"]);
    for (const wg of res.workingGroups) {
      assert.equal(wg.publishedMinutesCount, 1);
      assert.equal(wg.publicSubmissionsCount, 0);
    }
  } finally {
    raw.close();
  }
});

test("Working Groups portal persists valid submission with COI disclosure and returns SHA-256 receipt", async () => {
  const { db, raw } = createSqliteD1Adapter();
  try {
    const validated = validateSubmissionInput({
      submissionType: "erratum",
      rfcId: "NS-RFC-003",
      clauseRef: "Section 4.2 UNKNOWN_TIMEOUT state transition",
      problemStatement: "Specify maximum retry backoff ceiling when NIP confirmation webhook is delayed past 90 seconds.",
      affectedStakeholders: "Commercial banks, PSP switches, and state treasury integrators.",
      expectedChange: "Add deterministic 120-second reconciliation query window before terminal failure.",
      coiDisclosure: "None declared — independent civil-society engineering reviewer.",
      coiDeclared: false,
      submitterRole: "Payment Systems Architect",
    });
    assert.equal(validated.ok, true);
    if (!validated.ok) return;

    const receipt = await createWorkingGroupSubmission("WG-01", validated.data, db);
    assert.equal(receipt.persistedToD1, true);
    assert.equal(receipt.status, "RECEIVED_PUBLIC_QUEUE");
    assert.match(receipt.receiptSha256, /^[a-f0-9]{64}$/);
    assert.match(receipt.submissionId, /^SUB-WG01-[A-F0-9]{10}$/);

    const detail = await getWorkingGroupDetail("WG-01", db);
    assert.ok(detail);
    assert.equal(detail.submissions.length, 1);
    assert.equal(detail.submissions[0].submissionId, receipt.submissionId);
    assert.equal(detail.submissions[0].rfcId, "NS-RFC-003");
  } finally {
    raw.close();
  }
});

test("Working Groups portal blocks query-string draft leaks, raw PII, missing COI, and bloated NS-RFC-015..080 IDs", () => {
  const leaked = detectDraftQueryLeak(new URL("https://nigeriastack.org/api/v1/working-groups/WG-01/submissions?problem=secret&coi=x"));
  assert.deepEqual(leaked, ["problem", "coi"]);

  const piiRejected = validateSubmissionInput({
    submissionType: "concern",
    rfcId: "NS-RFC-006",
    problemStatement: "Contact john.doe@example.com or 08031234567 about consent expiry bug.",
    coiDisclosure: "None declared",
  });
  assert.equal(piiRejected.ok, false);
  if (!piiRejected.ok) {
    assert(piiRejected.errors.some((e) => e.includes("email address")));
    assert(piiRejected.errors.some((e) => e.includes("NIN/BVN or phone")));
  }

  const bloatedRfcRejected = validateSubmissionInput({
    submissionType: "proposal",
    rfcId: "NS-RFC-050",
    problemStatement: "Attempt to bind a deleted extended archive stub identifier.",
    coiDisclosure: "None declared",
  });
  assert.equal(bloatedRfcRejected.ok, false);

  const missingCoi = validateSubmissionInput({
    submissionType: "proposal",
    rfcId: "NS-RFC-005",
    problemStatement: "Add Ed25519 key rotation grace period for state judiciary signing keys.",
    coiDisclosure: "",
  });
  assert.equal(missingCoi.ok, false);
});

test("Working Groups portal publishes hashed meeting decision minutes to D1", async () => {
  const { db, raw } = createSqliteD1Adapter();
  try {
    const published = await publishWorkingGroupMinutes(
      "WG-02",
      {
        sessionDateUtc: "2026-12-02T10:00:00Z",
        sessionTitle: "WG-02 Session 02 — SureEvidence Key Rotation & LawTree Bilingual Anchors",
        rfcRefs: ["NS-RFC-005", "NS-RFC-013"],
        attendanceSummary: "Open public technical session (recorded in meeting archive)",
        decisions: ["Approved 30-day overlapping key rotation window in NS-RFC-005 draft."],
        dissentRecord: "None recorded",
      },
      db
    );
    assert.match(published.sha256Digest, /^[a-f0-9]{64}$/);
    const detail = await getWorkingGroupDetail("WG-02", db);
    assert.ok(detail);
    assert.equal(detail.minutes.length, 2);
    assert.equal(detail.minutes[0].minuteId, published.minuteId);
  } finally {
    raw.close();
  }
});
