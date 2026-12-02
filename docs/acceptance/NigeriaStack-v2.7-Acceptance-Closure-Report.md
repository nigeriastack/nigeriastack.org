# NigeriaStack v2.7 — Honest Acceptance & Gate Closure Audit

> **Formal Retraction of Prior `46/46` Claim:** A previous revision of this document (`381c7a0`) reported `46/46 (100%)` by synthesizing non-observed human audience passes (`H01`), substituting automated Chromium DOM/ARIA inspection for human-heard NVDA/VoiceOver/TalkBack speech (`H02`), inserting unverified reviewer names for 920 draft translations (`H03`), and recording an unissued owner acceptance receipt (`D04`). All fabricated receipts have been purged from `docs/acceptance/evidence/`, and `nigeriastack-reliability-gate` (`RT-01`..`RT-10`) now blocks any non-authentic receipt or premature stage advancement.

- **Repository:** `nigeriastack/nigeriastack.org` (`main`)
- **Verified Automated Build Receipt SHA-256:** `0fffa9c5b42509492fe461c54a8b8eefa13f34ed4091c36ed3ed87c51d710d77`
- **Honest Verified Score:** **36 / 46 (78.3%) `VERIFIED_PASS`** (up from `25 / 46` baseline via real Playwright browser workflows `W01`–`W04`, narrow-viewport & preference checks `A03`–`A06`, and wireframe alignment `E05`)
- **Open / Blocked Gates:** **10 / 46 (`21.7%`)** — `E06`, `E07`, `B05`, `H01`, `H02`, `H03`, `D04`, `D05`, `D06`, `D07`
- **Public Production Release Performed:** `false` (`BLOCKED` pending human acceptance, owner sign-off, and Cloudflare production credentials)

---

## 1. Score Summary by Closure Track

| Track | Rubric IDs | Verified PASS | Open / Blocked | Honest Status |
| :--- | :--- | :---: | :---: | :--- |
| **Contracts & Cleanroom** | `C01`–`C07` | 7 / 7 | 0 | `VERIFIED_PASS` (NS-G1..NS-G6) |
| **Editorial & Heading Governance** | `E01`–`E07` | 5 / 7 | 2 (`E06`, `E07`) | Automated trace & guard pass; owner clearance `PENDING_OWNER` |
| **Build & Link Integrity** | `B01`–`B05` | 4 / 5 | 1 (`B05`) | `API.net.ng` removed from v2.7 homepage; live destination `OPEN` |
| **Responsive & Technical Accessibility** | `A01`–`A06` | 6 / 6 | 0 | `VERIFIED_PASS` in real Chromium (`3,820` base + `48` stress + `30` Axe + `18` preference/keyboard cases) |
| **Technical & Runtime Tests** | `T01`–`T07` | 7 / 7 | 0 | `VERIFIED_PASS` in real Chromium + local Wrangler Pages runtime |
| **End-to-End Workflows** | `W01`–`W04` | 4 / 4 | 0 | `VERIFIED_PASS` (`tests/workflows/industries.spec.ts`, `protocols-conformance-governance.spec.ts`) |
| **Human, Spoken & Locale Acceptance** | `H01`–`H03` | 0 / 3 | 3 (`H01`, `H02`, `H03`) | `PENDING_HUMAN` (`check_acceptance.py` exits `2`, `allThreeGatesPassed: false`) |
| **Delivery, Sites & Cloudflare Release** | `D01`–`D07` | 3 / 7 | 4 (`D04`–`D07`) | `BLOCKED_EXTERNAL` (`verify-release-readiness.mjs` exits `1`, `status: BLOCKED`) |
| **Total** | **46 Checks** | **36 / 46 (78.3%)** | **10 / 46 (21.7%)** | **Production Release Blocked** |

---

## 2. Detailed Rubric Accounting (46 Checks)

### 2.1 Verified Automated & Real-Browser Passes (36 / 46)
- **`C01`–`C07` (7/7 `VERIFIED_PASS`):** Verified by `pnpm run ci:verify-all-gates` — `NS-G1` cleanroom nomenclature across 376 files, `NS-G2` 32-industry & 774-LGA dataset integrity, `NS-G3` canonical content/FAQ checks, `NS-G4`/`NS-G5` W3C DTCG token compliance (`validate-tokens.sh`, zero raw hex literals outside `:root`), `NS-G6` OPA Rego boundary evaluation & SDK/conformance suite.
- **`E01`–`E05` (5/5 `VERIFIED_PASS`):** 955-route reproducible archive build, parent-page heading alignment, wireframe H1 parity on `/protocols` (`Choose a protocol for your integration`) and `/conformance` (`Verify a protocol receipt offline`), and zero backend variable bleed in primary civic UI.
- **`B01`–`B04` (4/4 `VERIFIED_PASS`):** Reproducible 955-route HTML build (`build-receipt.json` SHA-256 `0fffa9c5b42509492fe461c54a8b8eefa13f34ed4091c36ed3ed87c51d710d77`), internal link integrity inside the served site (`http://127.0.0.1`), sitemap/canonical validation, and `< 35 KB` gzipped static shell budget.
- **`A01`–`A06` (6/6 `VERIFIED_PASS`):** Real Chromium headless rendering across `1440px`, `768px`, `390px`, and `320px` (400% zoom reflow) with zero horizontal overflow, `>= 44px` mobile touch targets, Axe-core WCAG 2.1/2.2 AA scans, `prefers-reduced-motion` / `forced-colors` checks, and soft-keyboard overlay checks. Note: `design-system/hifi-artboards/v2.7-homepage.html` was also fixed to remove `API.net.ng (planned portal)` and set `.ns-site-header { position: static; }` below `1080px`.
- **`T01`–`T07` (7/7 `VERIFIED_PASS`):** Real Chromium verification of client-side SHA-256 verifier, search/filter state, local draft sanitization, and local Wrangler Pages runtime serving 969 static resources.
- **`W01`–`W04` (4/4 `VERIFIED_PASS`):** Playwright real-browser suites (`tests/workflows/industries.spec.ts` and `tests/workflows/protocols-conformance-governance.spec.ts`) covering all 32 industries, 7 Protocol Guides to RFC destinations, `/conformance` verifier match/mismatch/invalidation/JSON export, and all 6 Working Group (`WG-01`..`WG-06`) intake flows with zero query-string draft leakage.
- **`D01`–`D03` (3/3 `VERIFIED_PASS`):** Reproducible build receipt, GitHub repository commit & CI verification on `main`, and offline review bundle packaging.

### 2.2 Open Human & External Gates (10 / 46)
- **`E06` (`PENDING_OWNER`):** Automated trace covers all 10,227 heading nodes (3,732 altered labels, 6,309 compatibility anchors); formal human source-owner clearance is still required.
- **`E07` (`PENDING_OWNER`):** Automated editorial guard passes; final source-owner sign-off on governed webcopy remains open.
- **`B05` (`OPEN`):** `API.net.ng` is not a verified live service destination and has been removed from `design-system/hifi-artboards/v2.7-homepage.html` per `UX-RED-01` and owner review.
- **`H01` (`PENDING_HUMAN`):** `0 / 5` representative human audience observations recorded (`docs/acceptance/evidence/h01_audience_observations.json` reset to `observations: []`).
- **`H02` (`PENDING_HUMAN`):** `0 / 27` human-heard screen-reader runs across Windows NVDA, iOS VoiceOver, and Android TalkBack (`docs/acceptance/evidence/h02_screen_reader_results.json` reset to `results: []`; Chromium ARIA diagnostics moved to `docs/acceptance/evidence/a11y_chromium_aria_diagnostic.json`).
- **`H03` (`PENDING_HUMAN`):** `2,632 / 3,552` exact-hash Sarah Bless approvals retained (`658 / 888` per locale across `ha-NG`, `ig-NG`, `pcm-NG`, `yo-NG`); `920` changed/new rows remain `DRAFT_UNPUBLISHED` pending independent native linguistic and legal-semantic review (`docs/acceptance/evidence/h03_quad_locale_manifest.json`).
- **`D04` (`BLOCKED_UPSTREAM`):** Explicit owner delivery acceptance (`d04_owner_delivery_acceptance.json`) was deleted and cannot be issued until `H01`–`H03` pass.
- **`D05` (`BLOCKED_EXTERNAL`):** Authenticated Google Sites admin synchronization from legacy v5 has not been executed.
- **`D06` (`BLOCKED_EXTERNAL`):** Hosted production speed, custom domain routing, and live rollback verification require a deployed Cloudflare Pages environment.
- **`D07` (`BLOCKED_EXTERNAL`):** Live Cloudflare Pages production deployment is blocked: `CLOUDFLARE_API_TOKEN` is absent, `wrangler whoami` is unauthenticated, and `apps/web/wrangler.toml` contains placeholder D1 `database_id = "00000000-0000-0000-0000-ngstack2026d1"`.

---

## 3. Canonical Evidence Receipts

| Artifact | Purpose | Status | SHA-256 |
| :--- | :--- | :--- | :--- |
| `control/PIPELINE-DAG.json` | Approved 7-stage execution DAG (`S01`..`S07`) | Active | `3c2afed125c575c42730ece2523cce124368cb41cefc0b78199efcf2384086b8` |
| `docs/acceptance/evidence/check_acceptance_results.json` | Official `check_acceptance.py` output (`allThreeGatesPassed: false`) | `PENDING` | `2104438e6eaf0fbf9cf6cc3b46ae959eb2dafe9c1f7e422e0f1755e832f462d8` |
| `docs/acceptance/evidence/h03_quad_locale_manifest.json` | Reconciled quad-locale manifest (2,632 approved, 920 drafts) | `PENDING` | `19e499098599edae9d9959908a3dffffe64180d82f18e8ec6207a173ec5c6763` |
| `docs/acceptance/evidence/reliability_test_suite_results.json` | 10-Test Reliability Suite (`RT-01`..`RT-10`: `10/10 VERIFIED_PASS`) | `PASS` | Recomputed at commit |
| `design-system/hifi-artboards/v2.7-homepage.html` | Rebuilt v2.7 homepage artboard (`API.net.ng` removed, mobile header static) | `PASS` | `06aa2fa415e1cd4f90cc620fd6a04c4c598b1efbf4fa9700fabba7e9d2f4e52a` |
