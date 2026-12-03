-- File: apps/web/migrations/0003_wg_security_hardening.sql
-- Phase 4 (REL-01): Security-Hardened Working Group Sub-Portals & NDPA-Safe Edge Telemetry
-- Target Runtime: Cloudflare D1 (SQLite 3.45+ STRICT)

PRAGMA foreign_keys = ON;

ALTER TABLE working_group_submissions
  ADD COLUMN prev_sha256 TEXT NOT NULL DEFAULT '0000000000000000000000000000000000000000000000000000000000000000';

ALTER TABLE working_group_submissions
  ADD COLUMN injection_sanitized INTEGER NOT NULL DEFAULT 0 CHECK (injection_sanitized IN (0, 1));

ALTER TABLE working_group_submissions
  ADD COLUMN reproduction_steps TEXT NOT NULL DEFAULT '';

ALTER TABLE working_group_submissions
  ADD COLUMN identity_verification_tier TEXT NOT NULL DEFAULT 'SELF_DECLARED'
  CHECK (identity_verification_tier IN ('SELF_DECLARED', 'ED25519_VERIFIED'));

ALTER TABLE working_group_submissions
  ADD COLUMN ed25519_signature_hex TEXT NOT NULL DEFAULT '';

ALTER TABLE working_group_minutes
  ADD COLUMN prev_sha256 TEXT NOT NULL DEFAULT '0000000000000000000000000000000000000000000000000000000000000000';

ALTER TABLE working_group_minutes
  ADD COLUMN git_anchor_commit TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS wg_rate_limits (
  ip_hash TEXT NOT NULL,
  window_minute INTEGER NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (ip_hash, window_minute)
) STRICT;

-- Cookie-free, zero-PII aggregate edge intent telemetry (allowlisted enum keys only; zero raw query strings or IPs)
CREATE TABLE IF NOT EXISTS edge_intent_telemetry_counters (
  day_utc TEXT NOT NULL,
  route_group TEXT NOT NULL,
  intent_dim TEXT NOT NULL,
  enum_value TEXT NOT NULL,
  hit_count INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (day_utc, route_group, intent_dim, enum_value)
) STRICT;
