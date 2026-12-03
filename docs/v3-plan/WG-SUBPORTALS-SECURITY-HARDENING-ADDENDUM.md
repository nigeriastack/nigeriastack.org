# NigeriaStack v3.0 Phase 4 (`REL-01`) Addendum — Security-Hardened Working Group Sub-Portals (`WG-01..WG-06`)

**Status:** Approved Addendum for Phase 4 (`REL-01`) Backend Build  
**Applies To:** `apps/web/migrations/0003_wg_security_hardening.sql`, `apps/web/src/working-groups-portal.ts`, `apps/web/src/worker.ts`, and `tests/security/wg-subportals.spec.ts`  
**Front-End Counterparts Synced:** `content/v3-webcopy/WC-08-governance-15faqs-6wg-portals.md`, `design-system/wireframes/v3/WF-B4-atlas-governance-6wg-portals.md`, and Phase 3 Hi-Fi Artboard `UX-B4`.

---

## 1. Required Backend Upgrades (Phase 4 `REL-01`)

| Security Layer | Existing `0002` Baseline | Phase 4 (`REL-01`) Hardened Implementation | Threat Mitigated |
| :--- | :--- | :--- | :--- |
| **Edge Gatekeeping** | Open `HTTP POST /api/governance/wg/:slug/submissions` | Cloudflare Turnstile PoW verification (`https://challenges.cloudflare.com/turnstile/v0/siteverify` via `env.TURNSTILE_SECRET_KEY`, bypassed only when `env.NS_TEST_BYPASS_TURNSTILE === "1"` in local Vitest) + sliding-window IP rate limit (`5 req/min` per `CF-Connecting-IP`) returning `403` / `429`. | D1 storage exhaustion DoS & automated Sybil flooding |
| **Per-WG RFC Ownership** | Global `NS-RFC-001..014` regex check | Strict check binding dynamic `:slug` (`wg-01..wg-06`) against that specific Working Group's `ownedRfcs` (`WG-06` accepts only `NS-RFC-008`, etc.); rejects unowned RFCs with `422`. | Cross-WG ledger pollution & misrouted errata |
| **NDPA 2023 PII Guard (Hard-Block Primary)** | Blocks email + raw 11-digit NIN/BVN/phone (`422`) | Retain **hard-reject (`422`)** as primary NDPA defense so raw citizen PII is never silently persisted. Run Unicode `NFKC` normalization (collapsing fullwidth/mathematical digits) and strip zero-width/bidi format characters (`\u200B-\u200F`, `\u202A-\u202E`, `\u2060-\u206F`, `\uFEFF`, `\u00AD`) before digit-to-digit separator collapse (`(\d)[-\s]+(?=\d)`), checking 10-digit NUBAN, distinct BVN (`\b2\d{10}\b`), NIN (`\b[13-9]\d{10}\b`), phone, and email with stateless non-`/g` regexes. | Client-side bypass, Unicode/zero-width evasion & NDPA 2023 s. 24–37 data leakage |
| **Indirect Prompt-Injection, XSS & Anti-Slop PoC Guard** | Plain text storage without tag/instruction stripping | Run `NFKC` + invisible-character stripping before neutralizing `<script>`, `<iframe>`, `javascript:`, and indirect prompt-injection directives (`ignore previous instructions`, `system prompt`, `you are now a`); set `injection_sanitized = 1`; support optional `reproduction_steps` (PoC/test-vector field) to filter low-effort automated report slop; render ledger output as HTML-escaped plain text inside explicit data-only boundaries (`GivePower NS-RFC-008`). | Zero-click agent hijacking, stored XSS & automated AI-slop submissions |
| **Tamper-Evident Hash-Chaining & Identity Tier** | Standalone `receipt_sha256` per record | Add `prev_sha256` hash-chain linkage per Working Group (`working_group_submissions` + `working_group_minutes`) anchored to public Git commit digests, plus `identity_verification_tier` (`SELF_DECLARED` default vs. optional `ED25519_VERIFIED` delegate signature). | Database tampering & statutory-official impersonation |
| **Cookie-Free Edge Intent Telemetry (NDPA Safe)** | No edge intent route tracking | Log strictly **cookie-free, aggregate allowlisted enum counters** (`route_group`, `preset`, `scope`, `macro_sector`) at Worker edge—NEVER storing raw free-text `?q=` search strings, IP addresses, or session IDs. | Persona funnel blind spots without NDPA 2023 tracking violations |
| **Safe Error Handling** | Standard error responses | Return structured JSON errors (`400`, `403`, `422`, `429`, `500`) without exposing `err.message` or internal SQLite/D1 stack details. | Schema & internal error disclosure |

---

## 2. Planned D1 Schema Migration (`apps/web/migrations/0003_wg_security_hardening.sql`)

```sql
ALTER TABLE working_group_submissions ADD COLUMN prev_sha256 TEXT NOT NULL DEFAULT '0000000000000000000000000000000000000000000000000000000000000000';
ALTER TABLE working_group_submissions ADD COLUMN injection_sanitized INTEGER NOT NULL DEFAULT 0;
ALTER TABLE working_group_submissions ADD COLUMN identity_verification_tier TEXT NOT NULL DEFAULT 'SELF_DECLARED'
  CHECK (identity_verification_tier IN ('SELF_DECLARED', 'ED25519_VERIFIED'));
ALTER TABLE working_group_submissions ADD COLUMN ed25519_signature_hex TEXT;

ALTER TABLE working_group_minutes ADD COLUMN prev_sha256 TEXT NOT NULL DEFAULT '0000000000000000000000000000000000000000000000000000000000000000';
ALTER TABLE working_group_minutes ADD COLUMN git_anchor_commit TEXT;

CREATE TABLE IF NOT EXISTS wg_rate_limits (
  ip_hash TEXT NOT NULL,
  window_minute INTEGER NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (ip_hash, window_minute)
);
```

---

## 3. PRD Draft Code Defects Explicitly Prevented

1. No `import { WebCrypto } from "node:crypto"` — use Cloudflare Workers native `crypto.subtle`.
2. No stateful `/g` regex `.test()` + `.replace()` pairing (which skips matches via `lastIndex` mutation).
3. Distinct BVN (`\b2\d{10}\b`) vs. NIN (`\b[13-9]\d{10}\b`) checks after whitespace/hyphen normalization so BVN is not swallowed by NIN.
4. Verified Cloudflare Turnstile endpoint (`https://challenges.cloudflare.com/turnstile/v0/siteverify`), never a stripped placeholder URL.
5. Dynamic `:slug` binding (`wg-01..wg-06`) — never hardcoded `"wg-01"`.
6. No `details: err.message` leaked in `500` responses.

---

## 4. Required Automated Security Verification Tests (`REL-01` & `REL-02`)

- **Negative Test 1 (`400` / `403`):** Missing or invalid Turnstile token is rejected without writing to D1.
- **Negative Test 2 (`429`):** 6th submission within 60 seconds from the same `CF-Connecting-IP` returns `429 Too Many Requests`.
- **Negative Test 3 (`422`):** Unowned `targetRfc` (e.g., submitting `NS-RFC-005` to `WG-06`), missing COI, or obfuscated NIN/BVN/NUBAN/phone/email returns `422` with zero D1 persistence.
- **Negative Test 4 (Sanitization):** Payload containing `<script>` or `ignore previous instructions` is stripped before persistence (`injection_sanitized = 1`) and HTML-escaped on ledger read.
- **Positive Test 5 (Hash Chain):** Consecutive submissions in `WG-03` link `submission[n].prev_sha256 === submission[n-1].receipt_sha256` and return both `receiptId` and `sha256Hash`.
