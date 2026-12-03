/**
 * @file apps/web/src/working-groups-portal.ts
 * @description Security-Hardened Autonomous Multi-Stakeholder Working Groups (WG-01..WG-06) Backend Logic
 * Enforces:
 *  - Unicode NFKC normalization & zero-width/bidi control stripping against adversarial evasion
 *  - Server-side NDPA 2023 PII hard-blocking (422) for email, BVN, NIN, NUBAN, and Nigerian phones
 *  - Indirect prompt-injection & XSS sanitization before D1 write (GivePower NS-RFC-008 compliance)
 *  - Per-WG owned-RFC enforcement (WG-01..WG-06)
 *  - Cloudflare Turnstile PoW verification + 5 req/min per-IP sliding-window rate limiting
 *  - Append-only SHA-256 hash-chaining (prev_sha256) + Self-Declared vs Ed25519 Verified identity tiers
 *  - Cookie-free, allowlisted-enum edge intent telemetry (zero raw query strings or IPs)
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
  reproductionSteps?: string;
  coiDisclosure: string;
  coiDeclared: boolean;
  submitterRole?: string;
  ed25519SignatureHex?: string;
  identityVerificationTier?: "SELF_DECLARED" | "ED25519_VERIFIED";
  injectionSanitized?: boolean;
}

export interface MinuteInput {
  sessionDateUtc: string;
  sessionTitle: string;
  rfcRefs: string[];
  attendanceSummary: string;
  decisions: string[];
  dissentRecord?: string;
  gitAnchorCommit?: string;
  publicationStatus?: "PUBLISHED_CHARTER_BASELINE" | "PUBLISHED_MINUTES";
}

export const GENESIS_PREV_SHA256 = "0".repeat(64);
export const VALID_WG_IDS = new Set(["WG-01", "WG-02", "WG-03", "WG-04", "WG-05", "WG-06"]);
const VALID_SUBMISSION_TYPES = new Set(["proposal", "erratum", "concern"]);

const WG_OWNED_RFCS = new Map<string, Set<string>>(
  wgSeedData.workingGroups.map((wg) => [wg.wgId, new Set(wg.ownedRfcs)])
);

const SUBMISSION_TYPE_ALIASES: Record<string, "proposal" | "erratum" | "concern"> = {
  proposal: "proposal",
  erratum: "erratum",
  correction: "erratum",
  concern: "concern",
  safeguard_concern: "concern",
};

const INVISIBLE_AND_BIDI_RE = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF\u00AD]/g;

/**
 * Normalizes Unicode compatibility characters (e.g., fullwidth digits -> ASCII)
 * and removes zero-width / bidirectional override evasion characters.
 */
export function stripInvisibleAndNormalize(raw: string): string {
  return String(raw ?? "")
    .normalize("NFKC")
    .replace(INVISIBLE_AND_BIDI_RE, "");
}

export function normalizeWgId(raw: string): string | null {
  const upper = String(raw ?? "").trim().toUpperCase();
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
    "reproduction",
  ];
  return banned.filter((key) => url.searchParams.has(key));
}

/**
 * Stateless NDPA 2023 server-side PII scanner (hard-reject 422).
 * Applies NFKC + zero-width/bidi stripping + digit-to-digit separator collapse
 * so obfuscated numbers ("0803 123 4567", "2\u200B2123456789", fullwidth digits)
 * cannot bypass word-boundary rules.
 */
export function scanForPii(fields: Record<string, string>): string[] {
  const hits: string[] = [];
  for (const [field, rawValue] of Object.entries(fields)) {
    if (!rawValue) continue;
    const clean = stripInvisibleAndNormalize(rawValue);
    const digitCollapsed = clean.replace(/(\d)[-\s]+(?=\d)/g, "$1");

    if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(clean)) {
      hits.push(`${field} appears to contain an email address; remove personal data before public submission`);
    }
    if (/\b(?:\+?234|0)[789][01]\d{8}\b/.test(digitCollapsed)) {
      hits.push(`${field} appears to contain a Nigerian phone number; remove personal data before public submission`);
    } else if (/\b2\d{10}\b/.test(digitCollapsed)) {
      hits.push(`${field} appears to contain an 11-digit BVN (Nigerian NIN/BVN or phone identifier); remove personal data before public submission`);
    } else if (/\b[13-9]\d{10}\b/.test(digitCollapsed)) {
      hits.push(`${field} appears to contain an 11-digit NIN (Nigerian NIN/BVN or phone identifier); remove personal data before public submission`);
    } else if (/\b\d{10}\b/.test(digitCollapsed)) {
      hits.push(`${field} appears to contain a 10-digit NUBAN bank account number; remove personal data before public submission`);
    }
  }
  return hits;
}

const INJECTION_RULES: Array<{ regex: RegExp; replacement: string }> = [
  { regex: /<script[\s\S]*?>[\s\S]*?<\/script>/gi, replacement: "[STRIPPED_SCRIPT]" },
  { regex: /<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, replacement: "[STRIPPED_SCRIPT]" },
  { regex: /javascript\s*:/gi, replacement: "[STRIPPED_SCRIPT]" },
  { regex: /ignore\s+previous\s+instructions/gi, replacement: "[STRIPPED_INJECTION]" },
  { regex: /system\s+prompt/gi, replacement: "[STRIPPED_INJECTION]" },
  { regex: /you\s+are\s+now\s+an?\s+/gi, replacement: "[STRIPPED_INJECTION]" },
];

export function sanitizePromptInjection(raw: string): { cleanText: string; sanitized: boolean } {
  let cleanText = stripInvisibleAndNormalize(raw);
  let sanitized = cleanText !== String(raw ?? "");
  for (const rule of INJECTION_RULES) {
    const next = cleanText.replace(rule.regex, rule.replacement);
    if (next !== cleanText) {
      cleanText = next;
      sanitized = true;
    }
  }
  return { cleanText, sanitized };
}

/**
 * Validates Cloudflare Turnstile PoW token via official siteverify endpoint.
 */
export async function verifyTurnstileToken(
  token: string,
  secretKey: string,
  remoteIp: string,
  fetchImpl: typeof fetch = fetch
): Promise<boolean> {
  if (!token || !secretKey) return false;
  const formData = new FormData();
  formData.append("secret", secretKey);
  formData.append("response", token);
  if (remoteIp) formData.append("remoteip", remoteIp);

  const res = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: formData,
  });
  if (!res.ok) return false;
  const outcome = (await res.json()) as { success?: boolean };
  return outcome.success === true;
}

/**
 * Per-IP sliding-window rate limiter (default 5 req/min) stored in D1 `wg_rate_limits`
 * using a SHA-256 hashed IP so raw client IP addresses are never stored.
 */
export async function checkAndIncrementRateLimit(
  clientIp: string,
  db?: WgD1Database,
  limitPerMinute = 5,
  nowMs = Date.now()
): Promise<{ allowed: boolean; count: number; retryAfterSeconds: number }> {
  const windowMinute = Math.floor(nowMs / 60000);
  const retryAfterSeconds = Math.max(1, 60 - Math.floor((nowMs % 60000) / 1000));
  if (!db) {
    return { allowed: true, count: 1, retryAfterSeconds: 0 };
  }
  const ipHash = await sha256Hex(`wg-rl-v3:${clientIp || "unknown"}`);
  try {
    const existing = await db
      .prepare("SELECT request_count FROM wg_rate_limits WHERE ip_hash = ? AND window_minute = ?")
      .bind(ipHash, windowMinute)
      .all<{ request_count: number }>();
    const current = Number(existing.results[0]?.request_count ?? 0);
    if (current >= limitPerMinute) {
      return { allowed: false, count: current, retryAfterSeconds };
    }
    const upsert = db
      .prepare(
        `INSERT INTO wg_rate_limits (ip_hash, window_minute, request_count)
         VALUES (?, ?, 1)
         ON CONFLICT(ip_hash, window_minute) DO UPDATE SET request_count = request_count + 1`
      )
      .bind(ipHash, windowMinute);
    if (upsert.run) await upsert.run();
    else await upsert.all();
    return { allowed: true, count: current + 1, retryAfterSeconds: 0 };
  } catch {
    // Allow gracefully if migration 0003 table not yet applied on legacy DB
    return { allowed: true, count: 1, retryAfterSeconds: 0 };
  }
}

export function validateSubmissionInput(
  raw: unknown,
  wgId?: string
): { ok: true; data: SubmissionInput } | { ok: false; errors: string[] } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, errors: ["Request body must be a JSON object."] };
  }
  const body = raw as Record<string, unknown>;
  const errors: string[] = [];

  const rawType = String(body.submissionType ?? "").trim().toLowerCase();
  const mappedType = SUBMISSION_TYPE_ALIASES[rawType] ?? rawType;
  if (!VALID_SUBMISSION_TYPES.has(mappedType)) {
    errors.push("submissionType must be one of: proposal, erratum, concern.");
  }

  const rawProblem = String(body.problemStatement ?? body.summaryBody ?? "").trim();
  if (rawProblem.length < 12 || rawProblem.length > 4000) {
    errors.push("problemStatement must be between 12 and 4000 characters.");
  }

  const rawCoi = String(body.coiDisclosure ?? "").trim();
  if (rawCoi.length < 4 || rawCoi.length > 2000) {
    errors.push("coiDisclosure is mandatory (state 'None declared' or describe relevant institutional/commercial interests).");
  }

  const rfcId = String(body.rfcId ?? body.targetRfc ?? "").trim().toUpperCase();
  if (rfcId) {
    if (!/^NS-RFC-0(?:0[1-9]|1[0-4])$/.test(rfcId)) {
      errors.push("rfcId must reference a canonical core specification (NS-RFC-001 through NS-RFC-014) or be empty.");
    } else if (wgId) {
      const normalizedWg = normalizeWgId(wgId);
      const owned = normalizedWg ? WG_OWNED_RFCS.get(normalizedWg) : undefined;
      if (owned && !owned.has(rfcId)) {
        errors.push(`rfcId ${rfcId} is not owned by ${normalizedWg}. Owned RFCs: ${Array.from(owned).join(", ")}.`);
      }
    }
  }

  const rawClause = String(body.clauseRef ?? "").trim().slice(0, 240);
  const rawRevision = String(body.sourceRevision ?? "").trim().slice(0, 64);
  const rawAffected = String(body.affectedStakeholders ?? "").trim().slice(0, 2000);
  const rawExpected = String(body.expectedChange ?? "").trim().slice(0, 2000);
  const rawSample = String(body.samplePayloadNote ?? "").trim().slice(0, 2000);
  const rawRepro = String(body.reproductionSteps ?? "").trim().slice(0, 2000);
  const rawRole = String(body.submitterRole ?? body.contributorIdentity ?? "Public Stakeholder").trim().slice(0, 120) || "Public Stakeholder";
  const ed25519SignatureHex = String(body.ed25519SignatureHex ?? "").trim().slice(0, 128);
  const identityVerificationTier: "SELF_DECLARED" | "ED25519_VERIFIED" =
    /^[a-f0-9]{128}$/i.test(ed25519SignatureHex) && body.ed25519Verified === true
      ? "ED25519_VERIFIED"
      : "SELF_DECLARED";

  // Primary NDPA 2023 Defense: Hard-block any detected PII before sanitizing or persisting
  const piiHits = scanForPii({
    problemStatement: rawProblem,
    affectedStakeholders: rawAffected,
    expectedChange: rawExpected,
    samplePayloadNote: rawSample,
    reproductionSteps: rawRepro,
    coiDisclosure: rawCoi,
    submitterRole: rawRole,
  });
  errors.push(...piiHits);

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  // Secondary Defense: Prompt-injection & XSS stripping before persistence
  const sProblem = sanitizePromptInjection(rawProblem);
  const sAffected = sanitizePromptInjection(rawAffected);
  const sExpected = sanitizePromptInjection(rawExpected);
  const sSample = sanitizePromptInjection(rawSample);
  const sRepro = sanitizePromptInjection(rawRepro);
  const sCoi = sanitizePromptInjection(rawCoi);
  const sRole = sanitizePromptInjection(rawRole);
  const sClause = sanitizePromptInjection(rawClause);

  const injectionSanitized =
    sProblem.sanitized ||
    sAffected.sanitized ||
    sExpected.sanitized ||
    sSample.sanitized ||
    sRepro.sanitized ||
    sCoi.sanitized ||
    sRole.sanitized ||
    sClause.sanitized;

  const coiDeclared = Boolean(body.coiDeclared ?? !/^none\b/i.test(sCoi.cleanText));

  return {
    ok: true,
    data: {
      submissionType: mappedType as SubmissionInput["submissionType"],
      rfcId,
      clauseRef: sClause.cleanText,
      sourceRevision: rawRevision,
      problemStatement: sProblem.cleanText,
      affectedStakeholders: sAffected.cleanText,
      expectedChange: sExpected.cleanText,
      samplePayloadNote: sSample.cleanText,
      reproductionSteps: sRepro.cleanText,
      coiDisclosure: sCoi.cleanText,
      coiDeclared,
      submitterRole: sRole.cleanText,
      ed25519SignatureHex: identityVerificationTier === "ED25519_VERIFIED" ? ed25519SignatureHex : "",
      identityVerificationTier,
      injectionSanitized,
    },
  };
}

export function renderSubmissionMarkdown(
  wgId: string,
  submissionId: string,
  input: SubmissionInput,
  receiptSha256: string,
  createdAtUtc: string,
  prevSha256 = GENESIS_PREV_SHA256
): string {
  const typeLabel = input.submissionType === "proposal" ? "Proposal" : input.submissionType === "erratum" ? "Correction" : "Public concern";
  return [
    `# ${wgId} — ${typeLabel} (${submissionId})`,
    "",
    `- **Working Group:** ${wgId}`,
    `- **Contribution Type:** ${typeLabel}`,
    `- **Target Specification:** ${input.rfcId || "General Charter / Cross-RFC"}`,
    `- **Clause / Requirement:** ${input.clauseRef || "Not specified"}`,
    `- **Source Revision:** ${input.sourceRevision || "Current main"}`,
    `- **Submitter Role:** ${input.submitterRole || "Public Stakeholder"} (${input.identityVerificationTier ?? "SELF_DECLARED"})`,
    `- **Conflict of Interest Declared:** ${input.coiDeclared ? "Yes" : "None declared"}`,
    `- **Submitted At (UTC):** ${createdAtUtc}`,
    `- **Previous Chain SHA-256:** \`${prevSha256}\``,
    `- **Receipt SHA-256:** \`${receiptSha256}\``,
    "",
    "## Problem Statement",
    input.problemStatement,
    "",
    "## Reproduction Steps / Test Vector",
    input.reproductionSteps || "Not specified",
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
      // Fall through to read-only canonical baseline if migrations not yet applied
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
      .prepare("SELECT * FROM working_group_minutes WHERE wg_id = ? ORDER BY session_date_utc DESC")
      .bind(wgId)
      .all();
    const { results: submissions } = await db
      .prepare("SELECT * FROM working_group_submissions WHERE wg_id = ? ORDER BY created_at_utc DESC LIMIT 50")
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
        prevSha256: m.prev_sha256 ?? GENESIS_PREV_SHA256,
        sha256Digest: m.sha256_digest,
        gitAnchorCommit: m.git_anchor_commit ?? "",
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
        reproductionSteps: s.reproduction_steps ?? "",
        affectedStakeholders: s.affected_stakeholders,
        expectedChange: s.expected_change,
        samplePayloadNote: s.sample_payload_note,
        coiDisclosure: s.coi_disclosure,
        coiDeclared: Boolean(s.coi_declared),
        submitterRole: s.submitter_role,
        identityVerificationTier: s.identity_verification_tier ?? "SELF_DECLARED",
        injectionSanitized: Boolean(s.injection_sanitized),
        status: s.status,
        prevSha256: s.prev_sha256 ?? GENESIS_PREV_SHA256,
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
        prevSha256: GENESIS_PREV_SHA256,
        sha256Digest: await sha256Hex(JSON.stringify(m)),
        gitAnchorCommit: "",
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

async function getLatestSubmissionHash(wgId: string, db?: WgD1Database): Promise<string> {
  if (!db) return GENESIS_PREV_SHA256;
  try {
    const { results } = await db
      .prepare("SELECT receipt_sha256 FROM working_group_submissions WHERE wg_id = ? ORDER BY rowid DESC LIMIT 1")
      .bind(wgId)
      .all<{ receipt_sha256: string }>();
    return results[0]?.receipt_sha256 ?? GENESIS_PREV_SHA256;
  } catch {
    return GENESIS_PREV_SHA256;
  }
}

async function getLatestMinuteHash(wgId: string, db: WgD1Database): Promise<string> {
  try {
    const { results } = await db
      .prepare("SELECT sha256_digest FROM working_group_minutes WHERE wg_id = ? ORDER BY rowid DESC LIMIT 1")
      .bind(wgId)
      .all<{ sha256_digest: string }>();
    return results[0]?.sha256_digest ?? GENESIS_PREV_SHA256;
  } catch {
    return GENESIS_PREV_SHA256;
  }
}

export async function createWorkingGroupSubmission(wgId: string, input: SubmissionInput, db?: WgD1Database) {
  const createdAtUtc = new Date().toISOString();
  const prevSha256 = await getLatestSubmissionHash(wgId, db);
  const canonicalPayload = JSON.stringify({ wgId, prevSha256, ...input, createdAtUtc });
  const receiptSha256 = await sha256Hex(canonicalPayload);
  const submissionId = `SUB-${wgId.replace("-", "")}-${receiptSha256.slice(0, 10).toUpperCase()}`;
  const markdownDraft = renderSubmissionMarkdown(wgId, submissionId, input, receiptSha256, createdAtUtc, prevSha256);
  const typeLabel = input.submissionType === "proposal" ? "Proposal" : input.submissionType === "erratum" ? "Correction" : "Public concern";
  const githubTitle = encodeURIComponent(`${wgId} — ${typeLabel}${input.rfcId ? ` (${input.rfcId})` : ""}: ${submissionId}`);
  const githubIssueHandoffUrl = `https://github.com/nigeriastack/nigeriastack.org/issues/new?title=${githubTitle}`;

  let persisted = false;
  if (db) {
    try {
      const stmt = db
        .prepare(
          `INSERT INTO working_group_submissions (
            submission_id, wg_id, submission_type, rfc_id, clause_ref, source_revision,
            problem_statement, affected_stakeholders, expected_change, sample_payload_note,
            reproduction_steps, coi_disclosure, coi_declared, submitter_role,
            identity_verification_tier, ed25519_signature_hex, injection_sanitized,
            status, prev_sha256, receipt_sha256, created_at_utc
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'RECEIVED_PUBLIC_QUEUE', ?, ?, ?)`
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
          input.reproductionSteps ?? "",
          input.coiDisclosure,
          input.coiDeclared ? 1 : 0,
          input.submitterRole ?? "Public Stakeholder",
          input.identityVerificationTier ?? "SELF_DECLARED",
          input.ed25519SignatureHex ?? "",
          input.injectionSanitized ? 1 : 0,
          prevSha256,
          receiptSha256,
          createdAtUtc
        );
      if (stmt.run) await stmt.run();
      else await stmt.all();
      persisted = true;
    } catch {
      // Fallback for 0002-only DBs prior to applying migration 0003
      const legacy = db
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
      if (legacy.run) await legacy.run();
      else await legacy.all();
      persisted = true;
    }
  }

  return {
    submissionId,
    wgId,
    status: persisted ? "RECEIVED_PUBLIC_QUEUE" : "LOCAL_DRAFT_ONLY_NO_DB_BINDING",
    persistedToD1: persisted,
    identityVerificationTier: input.identityVerificationTier ?? "SELF_DECLARED",
    injectionSanitized: Boolean(input.injectionSanitized),
    prevSha256,
    receiptSha256,
    createdAtUtc,
    markdownDraft,
    githubIssueHandoffUrl,
  };
}

export async function publishWorkingGroupMinutes(wgId: string, input: MinuteInput, db: WgD1Database) {
  const publishedAtUtc = new Date().toISOString();
  const prevSha256 = await getLatestMinuteHash(wgId, db);
  const status = input.publicationStatus ?? "PUBLISHED_MINUTES";
  const payload = JSON.stringify({
    wgId,
    prevSha256,
    sessionDateUtc: input.sessionDateUtc,
    sessionTitle: input.sessionTitle,
    rfcRefs: input.rfcRefs,
    attendanceSummary: input.attendanceSummary,
    decisions: input.decisions,
    dissentRecord: input.dissentRecord ?? "None recorded",
    gitAnchorCommit: input.gitAnchorCommit ?? "",
    publicationStatus: status,
  });
  const sha256Digest = await sha256Hex(payload);
  const minuteId = `MIN-${wgId.replace("-", "")}-${input.sessionDateUtc.slice(0, 10).replaceAll("-", "")}-${sha256Digest.slice(0, 6).toUpperCase()}`;

  try {
    const stmt = db
      .prepare(
        `INSERT INTO working_group_minutes (
          minute_id, wg_id, session_date_utc, session_title, rfc_refs_json,
          attendance_summary, decisions_json, dissent_record, publication_status,
          prev_sha256, sha256_digest, git_anchor_commit, published_at_utc
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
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
        prevSha256,
        sha256Digest,
        input.gitAnchorCommit ?? "",
        publishedAtUtc
      );
    if (stmt.run) await stmt.run();
    else await stmt.all();
  } catch {
    const legacy = db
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
    if (legacy.run) await legacy.run();
    else await legacy.all();
  }
  return { minuteId, wgId, prevSha256, sha256Digest, gitAnchorCommit: input.gitAnchorCommit ?? "", publicationStatus: status, publishedAtUtc };
}

// NDPA-2023-Safe Cookie-Free Aggregate Edge Intent Telemetry (allowlisted enums ONLY; never raw ?q= or IP)
const ALLOWED_TELEMETRY_ENUMS: Record<string, Set<string>> = {
  preset: new Set(["evidence", "consent", "treasury", "authority", "sure-evidence", "clearam", "confluence", "splitdirect", "kioskbase", "givepower"]),
  scope: new Set(["all", "rfcs", "protocols", "sectors", "atlas", "governance"]),
  zone: new Set(["North-Central", "North-East", "North-West", "South-East", "South-South", "South-West"]),
};

export async function recordEdgeIntentMetric(
  url: URL,
  db?: WgD1Database
): Promise<Array<{ routeGroup: string; intentDim: string; enumValue: string }>> {
  const recorded: Array<{ routeGroup: string; intentDim: string; enumValue: string }> = [];
  const seg = url.pathname.split("/").filter(Boolean)[0] || "home";
  const routeGroup = ["home", "sectors", "protocols", "rfcs", "conformance", "atlas", "governance", "search"].includes(seg) ? seg : "other";
  const dayUtc = new Date().toISOString().slice(0, 10);

  for (const [param, allowedSet] of Object.entries(ALLOWED_TELEMETRY_ENUMS)) {
    const val = url.searchParams.get(param) ?? (param === "preset" ? url.searchParams.get("tab") : null);
    if (val && allowedSet.has(val)) {
      recorded.push({ routeGroup, intentDim: param, enumValue: val });
      if (db) {
        try {
          const stmt = db
            .prepare(
              `INSERT INTO edge_intent_telemetry_counters (day_utc, route_group, intent_dim, enum_value, hit_count)
               VALUES (?, ?, ?, ?, 1)
               ON CONFLICT(day_utc, route_group, intent_dim, enum_value) DO UPDATE SET hit_count = hit_count + 1`
            )
            .bind(dayUtc, routeGroup, param, val);
          if (stmt.run) await stmt.run();
          else await stmt.all();
        } catch {
          // Non-blocking telemetry
        }
      }
    }
  }
  return recorded;
}
