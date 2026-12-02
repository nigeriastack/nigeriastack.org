/**
 * @file apps/web/src/working-groups-portal.ts
 * @description Autonomous Multi-Stakeholder Working Groups (WG-01..WG-06) Backend Logic
 * Supports native Cloudflare D1 persistence for stakeholder submissions (with COI disclosure,
 * zero-PII-in-URL guard, and SHA-256 receipts) and cryptographically hashed meeting decision minutes.
 */

import wgSeedData from "../../../content/governance/working-groups-portal.json";

export interface D1Prepared {
  bind(...values: unknown[]): {
    all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
    run?(): Promise<{ success: boolean }>;
  };
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run?(): Promise<{ success: boolean }>;
}

export interface WgD1Database {
  prepare(query: string): D1Prepared;
}

export interface SubmissionInput {
  submissionType: "proposal" | "erratum" | "concern";
  rfcId?: string;
  clauseRef?: string;
  sourceRevision?: string;
  problemStatement: string;
  affectedStakeholders?: string;
  expectedChange?: string;
  samplePayloadNote?: string;
  coiDisclosure: string;
  coiDeclared: boolean;
  submitterRole?: string;
}

export interface MinuteInput {
  sessionDateUtc: string;
  sessionTitle: string;
  rfcRefs: string[];
  attendanceSummary: string;
  decisions: string[];
  dissentRecord?: string;
  publicationStatus?: "PUBLISHED_CHARTER_BASELINE" | "PUBLISHED_MINUTES";
}

export const VALID_WG_IDS = new Set(["WG-01", "WG-02", "WG-03", "WG-04", "WG-05", "WG-06"]);
const VALID_SUBMISSION_TYPES = new Set(["proposal", "erratum", "concern"]);
const PII_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "email address", regex: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i },
  { label: "Nigerian 11-digit NIN/BVN or phone number", regex: /\b(?:\+?234[789]\d{9}|0[789]\d{9}|\d{11})\b/ },
];

export function normalizeWgId(raw: string): string | null {
  const upper = raw.trim().toUpperCase();
  return VALID_WG_IDS.has(upper) ? upper : null;
}

export async function sha256Hex(payload: string): Promise<string> {
  const bytes = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function detectDraftQueryLeak(url: URL): string[] {
  const banned = [
    "problem",
    "problemStatement",
    "affected",
    "expected",
    "disclosure",
    "coi",
    "coiDisclosure",
    "example",
    "sample",
    "body",
    "draft",
  ];
  return banned.filter((key) => url.searchParams.has(key));
}

export function scanForPii(fields: Record<string, string>): string[] {
  const hits: string[] = [];
  for (const [field, value] of Object.entries(fields)) {
    if (!value) continue;
    for (const rule of PII_PATTERNS) {
      if (rule.regex.test(value)) {
        hits.push(`${field} appears to contain a ${rule.label}; remove personal data before public submission`);
      }
    }
  }
  return hits;
}

export function validateSubmissionInput(raw: unknown): { ok: true; data: SubmissionInput } | { ok: false; errors: string[] } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, errors: ["Request body must be a JSON object."] };
  }
  const body = raw as Record<string, unknown>;
  const errors: string[] = [];
  const submissionType = String(body.submissionType ?? "").trim().toLowerCase();
  if (!VALID_SUBMISSION_TYPES.has(submissionType)) {
    errors.push("submissionType must be one of: proposal, erratum, concern.");
  }
  const problemStatement = String(body.problemStatement ?? "").trim();
  if (problemStatement.length < 12 || problemStatement.length > 4000) {
    errors.push("problemStatement must be between 12 and 4000 characters.");
  }
  const coiDisclosure = String(body.coiDisclosure ?? "").trim();
  if (coiDisclosure.length < 4 || coiDisclosure.length > 2000) {
    errors.push("coiDisclosure is mandatory (state 'None declared' or describe relevant institutional/commercial interests).");
  }
  const rfcId = String(body.rfcId ?? "").trim().toUpperCase();
  if (rfcId && !/^NS-RFC-0(?:0[1-9]|1[0-4])$/.test(rfcId)) {
    errors.push("rfcId must reference a canonical core specification (NS-RFC-001 through NS-RFC-014) or be empty.");
  }
  const clauseRef = String(body.clauseRef ?? "").trim().slice(0, 240);
  const sourceRevision = String(body.sourceRevision ?? "").trim().slice(0, 64);
  const affectedStakeholders = String(body.affectedStakeholders ?? "").trim().slice(0, 2000);
  const expectedChange = String(body.expectedChange ?? "").trim().slice(0, 2000);
  const samplePayloadNote = String(body.samplePayloadNote ?? "").trim().slice(0, 2000);
  const submitterRole = String(body.submitterRole ?? "Public Stakeholder").trim().slice(0, 120) || "Public Stakeholder";
  const coiDeclared = Boolean(body.coiDeclared ?? !/^none\b/i.test(coiDisclosure));

  const piiHits = scanForPii({
    problemStatement,
    affectedStakeholders,
    expectedChange,
    samplePayloadNote,
    coiDisclosure,
    submitterRole,
  });
  errors.push(...piiHits);

  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    data: {
      submissionType: submissionType as SubmissionInput["submissionType"],
      rfcId,
      clauseRef,
      sourceRevision,
      problemStatement,
      affectedStakeholders,
      expectedChange,
      samplePayloadNote,
      coiDisclosure,
      coiDeclared,
      submitterRole,
    },
  };
}

export function renderSubmissionMarkdown(wgId: string, submissionId: string, input: SubmissionInput, receiptSha256: string, createdAtUtc: string): string {
  const typeLabel = input.submissionType === "proposal" ? "Proposal" : input.submissionType === "erratum" ? "Correction" : "Public concern";
  return [
    `# ${wgId} — ${typeLabel} (${submissionId})`,
    "",
    `- **Working Group:** ${wgId}`,
    `- **Contribution Type:** ${typeLabel}`,
    `- **Target Specification:** ${input.rfcId || "General Charter / Cross-RFC"}`,
    `- **Clause / Requirement:** ${input.clauseRef || "Not specified"}`,
    `- **Source Revision:** ${input.sourceRevision || "Current main"}`,
    `- **Submitter Role:** ${input.submitterRole || "Public Stakeholder"}`,
    `- **Conflict of Interest Declared:** ${input.coiDeclared ? "Yes" : "None declared"}`,
    `- **Submitted At (UTC):** ${createdAtUtc}`,
    `- **Receipt SHA-256:** \`${receiptSha256}\``,
    "",
    "## Problem Statement",
    input.problemStatement,
    "",
    "## Affected Stakeholders",
    input.affectedStakeholders || "Not specified",
    "",
    "## Expected Change",
    input.expectedChange || "Not specified",
    "",
    "## Sample Data / Non-PII Reference",
    input.samplePayloadNote || "None supplied",
    "",
    "## Conflict of Interest Disclosure",
    input.coiDisclosure,
  ].join("\n");
}

export async function listWorkingGroups(db?: WgD1Database) {
  if (db) {
    try {
      const { results: groups } = await db
        .prepare("SELECT wg_id, slug, title, charter_remit, scope_examples, owned_rfcs_json, charter_section_ref, meeting_cadence, status FROM working_groups ORDER BY wg_id ASC")
        .all();
      if (groups.length === 6) {
        const { results: minuteCounts } = await db
          .prepare("SELECT wg_id, COUNT(*) AS cnt FROM working_group_minutes GROUP BY wg_id")
          .all<{ wg_id: string; cnt: number }>();
        const { results: subCounts } = await db
          .prepare("SELECT wg_id, COUNT(*) AS cnt FROM working_group_submissions GROUP BY wg_id")
          .all<{ wg_id: string; cnt: number }>();
        const mMap = new Map(minuteCounts.map((r) => [r.wg_id, Number(r.cnt)]));
        const sMap = new Map(subCounts.map((r) => [r.wg_id, Number(r.cnt)]));
        return {
          persistenceMode: "D1_LIVE",
          charterVersion: wgSeedData.charterVersion,
          charterUrl: wgSeedData.charterUrl,
          workingGroups: groups.map((g: any) => ({
            wgId: g.wg_id,
            slug: g.slug,
            title: g.title,
            charterRemit: g.charter_remit,
            scopeExamples: g.scope_examples,
            ownedRfcs: JSON.parse(g.owned_rfcs_json),
            charterSectionRef: g.charter_section_ref,
            meetingCadence: g.meeting_cadence,
            status: g.status,
            publishedMinutesCount: mMap.get(g.wg_id) ?? 0,
            publicSubmissionsCount: sMap.get(g.wg_id) ?? 0,
          })),
        };
      }
    } catch {
      // Fall through to read-only canonical baseline if migration 0002 not yet applied
    }
  }
  return {
    persistenceMode: "READONLY_CANONICAL_FALLBACK",
    charterVersion: wgSeedData.charterVersion,
    charterUrl: wgSeedData.charterUrl,
    workingGroups: wgSeedData.workingGroups.map((g) => ({
      ...g,
      publishedMinutesCount: wgSeedData.baselineMinutes.filter((m) => m.wgId === g.wgId).length,
      publicSubmissionsCount: 0,
    })),
  };
}

export async function getWorkingGroupDetail(wgId: string, db?: WgD1Database) {
  const list = await listWorkingGroups(db);
  const group = list.workingGroups.find((g) => g.wgId === wgId);
  if (!group) return null;

  if (db && list.persistenceMode === "D1_LIVE") {
    const { results: minutes } = await db
      .prepare("SELECT minute_id, wg_id, session_date_utc, session_title, rfc_refs_json, attendance_summary, decisions_json, dissent_record, publication_status, sha256_digest, published_at_utc FROM working_group_minutes WHERE wg_id = ? ORDER BY session_date_utc DESC")
      .bind(wgId)
      .all();
    const { results: submissions } = await db
      .prepare("SELECT submission_id, wg_id, submission_type, rfc_id, clause_ref, source_revision, problem_statement, affected_stakeholders, expected_change, sample_payload_note, coi_disclosure, coi_declared, submitter_role, status, receipt_sha256, created_at_utc FROM working_group_submissions WHERE wg_id = ? ORDER BY created_at_utc DESC LIMIT 50")
      .bind(wgId)
      .all();
    return {
      persistenceMode: "D1_LIVE",
      group,
      minutes: minutes.map((m: any) => ({
        minuteId: m.minute_id,
        wgId: m.wg_id,
        sessionDateUtc: m.session_date_utc,
        sessionTitle: m.session_title,
        rfcRefs: JSON.parse(m.rfc_refs_json),
        attendanceSummary: m.attendance_summary,
        decisions: JSON.parse(m.decisions_json),
        dissentRecord: m.dissent_record,
        publicationStatus: m.publication_status,
        sha256Digest: m.sha256_digest,
        publishedAtUtc: m.published_at_utc,
      })),
      submissions: submissions.map((s: any) => ({
        submissionId: s.submission_id,
        wgId: s.wg_id,
        submissionType: s.submission_type,
        rfcId: s.rfc_id,
        clauseRef: s.clause_ref,
        sourceRevision: s.source_revision,
        problemStatement: s.problem_statement,
        affectedStakeholders: s.affected_stakeholders,
        expectedChange: s.expected_change,
        samplePayloadNote: s.sample_payload_note,
        coiDisclosure: s.coi_disclosure,
        coiDeclared: Boolean(s.coi_declared),
        submitterRole: s.submitter_role,
        status: s.status,
        receiptSha256: s.receipt_sha256,
        createdAtUtc: s.created_at_utc,
      })),
    };
  }

  const baselineMinutes = await Promise.all(
    wgSeedData.baselineMinutes
      .filter((m) => m.wgId === wgId)
      .map(async (m) => ({
        ...m,
        sha256Digest: await sha256Hex(JSON.stringify(m)),
        publishedAtUtc: m.sessionDateUtc,
      }))
  );
  return {
    persistenceMode: "READONLY_CANONICAL_FALLBACK",
    group,
    minutes: baselineMinutes,
    submissions: [],
  };
}

export async function createWorkingGroupSubmission(wgId: string, input: SubmissionInput, db?: WgD1Database) {
  const createdAtUtc = new Date().toISOString();
  const canonicalPayload = JSON.stringify({ wgId, ...input, createdAtUtc });
  const receiptSha256 = await sha256Hex(canonicalPayload);
  const submissionId = `SUB-${wgId.replace("-", "")}-${receiptSha256.slice(0, 10).toUpperCase()}`;
  const markdownDraft = renderSubmissionMarkdown(wgId, submissionId, input, receiptSha256, createdAtUtc);
  const typeLabel = input.submissionType === "proposal" ? "Proposal" : input.submissionType === "erratum" ? "Correction" : "Public concern";
  const githubTitle = encodeURIComponent(`${wgId} — ${typeLabel}${input.rfcId ? ` (${input.rfcId})` : ""}: ${submissionId}`);
  const githubIssueHandoffUrl = `https://github.com/nigeriastack/nigeriastack.org/issues/new?title=${githubTitle}`;

  let persisted = false;
  if (db) {
    const stmt = db
      .prepare(
        `INSERT INTO working_group_submissions (
          submission_id, wg_id, submission_type, rfc_id, clause_ref, source_revision,
          problem_statement, affected_stakeholders, expected_change, sample_payload_note,
          coi_disclosure, coi_declared, submitter_role, status, receipt_sha256, created_at_utc
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'RECEIVED_PUBLIC_QUEUE', ?, ?)`
      )
      .bind(
        submissionId,
        wgId,
        input.submissionType,
        input.rfcId ?? "",
        input.clauseRef ?? "",
        input.sourceRevision ?? "",
        input.problemStatement,
        input.affectedStakeholders ?? "",
        input.expectedChange ?? "",
        input.samplePayloadNote ?? "",
        input.coiDisclosure,
        input.coiDeclared ? 1 : 0,
        input.submitterRole ?? "Public Stakeholder",
        receiptSha256,
        createdAtUtc
      );
    if (stmt.run) {
      await stmt.run();
    } else {
      await stmt.all();
    }
    persisted = true;
  }

  return {
    submissionId,
    wgId,
    status: persisted ? "RECEIVED_PUBLIC_QUEUE" : "LOCAL_DRAFT_ONLY_NO_DB_BINDING",
    persistedToD1: persisted,
    receiptSha256,
    createdAtUtc,
    markdownDraft,
    githubIssueHandoffUrl,
  };
}

export async function publishWorkingGroupMinutes(wgId: string, input: MinuteInput, db: WgD1Database) {
  const publishedAtUtc = new Date().toISOString();
  const status = input.publicationStatus ?? "PUBLISHED_MINUTES";
  const payload = JSON.stringify({
    wgId,
    sessionDateUtc: input.sessionDateUtc,
    sessionTitle: input.sessionTitle,
    rfcRefs: input.rfcRefs,
    attendanceSummary: input.attendanceSummary,
    decisions: input.decisions,
    dissentRecord: input.dissentRecord ?? "None recorded",
    publicationStatus: status,
  });
  const sha256Digest = await sha256Hex(payload);
  const minuteId = `MIN-${wgId.replace("-", "")}-${input.sessionDateUtc.slice(0, 10).replaceAll("-", "")}-${sha256Digest.slice(0, 6).toUpperCase()}`;

  const stmt = db
    .prepare(
      `INSERT INTO working_group_minutes (
        minute_id, wg_id, session_date_utc, session_title, rfc_refs_json,
        attendance_summary, decisions_json, dissent_record, publication_status,
        sha256_digest, published_at_utc
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      minuteId,
      wgId,
      input.sessionDateUtc,
      input.sessionTitle,
      JSON.stringify(input.rfcRefs),
      input.attendanceSummary,
      JSON.stringify(input.decisions),
      input.dissentRecord ?? "None recorded",
      status,
      sha256Digest,
      publishedAtUtc
    );
  if (stmt.run) {
    await stmt.run();
  } else {
    await stmt.all();
  }
  return { minuteId, wgId, sha256Digest, publicationStatus: status, publishedAtUtc };
}
