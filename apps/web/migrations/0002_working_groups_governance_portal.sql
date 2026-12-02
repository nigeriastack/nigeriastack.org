-- File: apps/web/migrations/0002_working_groups_governance_portal.sql
-- Autonomous Multi-Stakeholder Working Groups (WG-01..WG-06) Backend Persistence
-- Target Runtime: Cloudflare D1 (SQLite 3.45+ STRICT)

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS working_groups (
  wg_id TEXT PRIMARY KEY CHECK (wg_id IN ('WG-01', 'WG-02', 'WG-03', 'WG-04', 'WG-05', 'WG-06')),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  charter_remit TEXT NOT NULL,
  scope_examples TEXT NOT NULL,
  owned_rfcs_json TEXT NOT NULL,
  charter_section_ref TEXT NOT NULL,
  meeting_cadence TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ACTIVE_PUBLIC_INTAKE', 'PAUSED', 'ARCHIVED')) DEFAULT 'ACTIVE_PUBLIC_INTAKE',
  updated_at_utc TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
) STRICT;

CREATE TABLE IF NOT EXISTS working_group_minutes (
  minute_id TEXT PRIMARY KEY,
  wg_id TEXT NOT NULL REFERENCES working_groups(wg_id) ON DELETE RESTRICT,
  session_date_utc TEXT NOT NULL,
  session_title TEXT NOT NULL,
  rfc_refs_json TEXT NOT NULL,
  attendance_summary TEXT NOT NULL,
  decisions_json TEXT NOT NULL,
  dissent_record TEXT NOT NULL DEFAULT 'None recorded',
  publication_status TEXT NOT NULL CHECK (publication_status IN ('PUBLISHED_CHARTER_BASELINE', 'PUBLISHED_MINUTES')),
  sha256_digest TEXT NOT NULL,
  published_at_utc TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
) STRICT;

CREATE INDEX IF NOT EXISTS idx_wg_minutes_wg_date ON working_group_minutes(wg_id, session_date_utc DESC);

CREATE TABLE IF NOT EXISTS working_group_submissions (
  submission_id TEXT PRIMARY KEY,
  wg_id TEXT NOT NULL REFERENCES working_groups(wg_id) ON DELETE RESTRICT,
  submission_type TEXT NOT NULL CHECK (submission_type IN ('proposal', 'erratum', 'concern')),
  rfc_id TEXT NOT NULL DEFAULT '',
  clause_ref TEXT NOT NULL DEFAULT '',
  source_revision TEXT NOT NULL DEFAULT '',
  problem_statement TEXT NOT NULL,
  affected_stakeholders TEXT NOT NULL DEFAULT '',
  expected_change TEXT NOT NULL DEFAULT '',
  sample_payload_note TEXT NOT NULL DEFAULT '',
  coi_disclosure TEXT NOT NULL,
  coi_declared INTEGER NOT NULL CHECK (coi_declared IN (0, 1)),
  submitter_role TEXT NOT NULL DEFAULT 'Public Stakeholder',
  status TEXT NOT NULL CHECK (status IN ('RECEIVED_PUBLIC_QUEUE', 'UNDER_WG_REVIEW', 'RESOLVED_IN_MINUTES')) DEFAULT 'RECEIVED_PUBLIC_QUEUE',
  receipt_sha256 TEXT NOT NULL,
  created_at_utc TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
) STRICT;

CREATE INDEX IF NOT EXISTS idx_wg_submissions_wg_created ON working_group_submissions(wg_id, created_at_utc DESC);
