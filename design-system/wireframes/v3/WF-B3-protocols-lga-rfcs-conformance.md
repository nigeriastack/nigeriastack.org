# NigeriaStack v3.0 ASCII Wireframes — Batch `WF-B3` (Rev 1.1: Protocols, 14 LGA Modules, 14 Core RFCs & Conformance)

**Batch ID:** `WF-B3` (Phase 1 of 4 · Rev 1.1 Re-Audit)  
**Covered Routes (`39` routes):**
- `/protocols` — Protocol Integration Hub (`1`)
- `/protocols/{7 core protocol slugs}` — 7 Core Protocol Developer Integration Guides (`7`)
- `/protocols/lga-governance-stack` + `/protocols/lga-governance-stack/{LGA-01..14}` — Municipal Governance Stack & 14 Service Modules (`15`)
- `/rfcs` + `/rfcs/NS-RFC-001..014` — Normative RFC Registry & 14 Core Split-Pane Specification Readers (`15`; **0** bloated `NS-RFC-015..080` routes)
- `/conformance` — Interactive Browser Conformance & Interoperability Testbed (`1`)

**Replaces Obsolete Artifact:** `wireframes/protocols/*`, `wireframes/rfcs/*`, and `wireframes/conformance/*` from `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip` (permanently dropping all 66 unauthorized `NS-RFC-015..080` wireframes)  
**Defects & Unmet Gaps Remediated (Rev 1.1):**
- **Homepage-Footer-Only Demarcation Compliance:** Removes the top demarcation strip from header and footer across all `39` routes in `WF-B3`.
- **Practitioner Rubric Enhancements (`D1`, `D2`, `D5`, `D6`):** Adds Intent-Driven Pathing (Learning/Spec Inspection vs Direct `?preset=` Execution), Multi-Lingual USSD (`*347*LGA#`) + Quad-Locale Plain-Language Validation, 40–60 Word Answer-First Leads (`RAG-H2-06..14`), Programmatic DOM & Schema.org (`TechArticle`, `SoftwareApplication`) Semantics, and Automated WCAG 2.2 AA CI/CD Gating (`role="tablist"`, `aria-selected`, `aria-controls`, isolated `<pre>` scroll, `aria-live="polite"` testbed output).

---

## 1. Structural, Semantic, GEO & Accessibility Contract (`WF-B3` Rev 1.1)

- **Clean Secondary Chrome (`VETO-05`):** Uses the clean Global Header and Balanced 4-Column Footer with ZERO Homepage demarcation strip.
- **Intent-Driven Workbench Pathing (`D1`):** Every Protocol Guide, LGA Module, and RFC Reader pairs **Informational Comprehension** (problem solved, custody boundary, statutory anchors) with **Immediate Operational Execution** (one-click `?preset=` launch into `/conformance`, copyable SDK snippets, and RFC clause submission in `/governance/wg-xx`).
- **Split-Pane RFC Reader (`D6` / `NS-KB-12`):** On `1440px`, every RFC reader pairs left-hand RFC 2119 normative prose (`7 cols`) with a sticky right-hand dark inspector (`5 cols`, `--ns-surface-terminal #0D1512`) using accessible ARIA tab controls (`role="tablist"`, `aria-selected`, `aria-controls`) for `[ JSON Schema ]`, `[ OpenAPI 3.1.1 ]`, `[ Sequence ]`, and `[ Gherkin ITB ]`. At `<= 768px`, the right pane converts to an inline tabbed drawer; code blocks wrap/scroll strictly inside `<pre tabindex="0">` without ever causing viewport horizontal overflow at `320px`.
- **Dual-Channel Grassroots Inclusion & Multi-Lingual USSD (`D2` / `NS-FAQ-08`):** Every `LGA-01..14` page validates plain-language readability for both **Citizen Feature-Phone USSD (`*347*LGA#` in English, Hausa, Yorùbá, Igbo, and Nigerian Pidgin)** and **Council Officer Offline PWA (`<35 KB`, local SQLite sync)** alongside the Fourth Schedule constitutional mandate and `SC/CV/343/2024` zero-escrow treasury rule.
- **DOM Semantic Hierarchy & Schema.org JSON-LD (`D5`):** Logical `H1 -> H2 -> H3` progression inside `<main>` and `<article>`, programmatic `<table>`/`<thead>`/`<tbody>`/`<th scope="col">` role matrices, `<65`-word H2 leads (`RAG-H2-06..14`), and validated `TechArticle` (Guides & RFCs) + `SoftwareApplication` (`/conformance`) JSON-LD.
- **Automated WCAG 2.2 AA CI/CD Gating (`D6`):** Verified via Playwright + `axe-core` across `1440/768/390/320px`: `>= 44x44px` tap targets (`>= 48x48px` on `/conformance` controls and mobile inputs with `16px` font), explicit `3px` `:focus-visible` states, explicit `<label for>` bindings, and `aria-live="polite"` status updates when browser conformance checks run.

---

## 2. Entry, Onward Paths & Return/Recovery Map

| Route Family | Intent Split | Primary Onward CTAs (Active Semantic `<a>` Links) | Return & Recovery Rule |
| :--- | :--- | :--- | :--- |
| `/protocols` & 7 Guides | **Informational:** Integration pattern & roles · **Operational:** SDK + `/conformance?preset=` | Each guide links to its Git-verified RFC (`/rfcs/NS-RFC-*`), preloaded browser test (`/conformance?preset=...`), Apache-2.0 SDK (`@nigeriastack/*`), and owning WG (`/governance/wg-xx`) | `<nav aria-label="Breadcrumb"> Home > Protocols > {Guide}`; URL hash/query persists active code tab across Browser Back. |
| `/protocols/lga-governance-stack/*` (`15`) | **Citizen/Officer Execution:** USSD `*347*LGA#` & `<35 KB` PWA · **Policy:** Fourth Schedule & `SC/CV/343/2024` | Links to `/rfcs/NS-RFC-014`, `/rfcs/NS-RFC-009`, `/atlas/lga-774`, `/conformance?preset=splitdirect`, and `/governance/wg-05` | Breadcrumb `Home > Protocols > LGA Governance Stack > {LGA-XX}` + Previous/Next module rail (`LGA-01..LGA-14`). |
| `/rfcs` & `NS-RFC-001..014` (`15`) | **Normative Inspection:** RFC 2119 clauses + Schemas · **Governance:** Clause feedback | Download raw Markdown / JSON Schema / OpenAPI; run bound Gherkin scenario in `/conformance?preset=...`; file proposal/correction in `/governance/wg-xx?rfc=NS-RFC-XXX` | Sticky section TOC + `Back to 14 Core RFCs`; URL-persisted `?clause=MUST` filter resets cleanly with `[All Clauses]`. |
| `/conformance` | **Operational Verification:** 6 browser test suites (0 bytes uploaded) | URL-bound `?preset=` selects matching suite immediately; diagnostic outputs link straight to failing RFC clause and owning WG portal | Valid + tamper/expired sample fixtures included; `[Reset Sample]` restores clean payload; downloaded JSON explicitly marked *unsigned local receipt* alongside `npx @nigeriastack/conformance-cli`. |

---

## 3. Protocol Integration Guide Pattern (`/protocols/{slug}`) — Exemplar: `SureEvidence`

### 3.1 Desktop (`1440 CSS px`)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — Protocols Active · ZERO Demarcation Strip]                                           |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Protocols > SureEvidence (Digital Evidence Seals)                               |
| H1: SureEvidence — Tamper-Evident Official Records Under Evidence Act Section 84                                     |
| RAG-H2-06 Answer-First Lead (<65 words): Package court orders, land searches, academic diplomas, and LGA             |
| certificates into verifiable credentials carrying a SHA-256 hash, Ed25519 signature, Section 84(2)/(4) declaration,  |
| and offline-scannable QR seal.                                                                                       |
| Operational Actions: [ Test a Sample Seal Offline -> (/conformance?preset=sure-evidence) ]  [ Read NS-RFC-005 -> ]   |
+----------------------------------------------------------------------+-----------------------------------------------+
| [<article> INTEGRATION HANDBOOK — 8 cols, 68ch prose]                | [<aside> QUICK REFERENCE RAIL — 4 cols]       |
|                                                                      |                                               |
| H2: Real-World Problem Solved                                        | NORMATIVE SPEC:  NS-RFC-005 (Ratified Core)   |
| Courts, banks, and employers face forged paper letters and altered   | WORKING GROUP:   WG-02 (Digital Evidence)     |
| PDFs with no low-cost way to verify authenticity offline.            | OPEN SDK:        @nigeriastack/sure-evidence  |
|                                                                      | LICENSE:         CC0-1.0 Spec / Apache-2.0 SDK|
| H2: Participant Roles & Custody Boundary                             |                                               |
| <table aria-label="SureEvidence participant roles">                  | STATUTORY ANCHOR                              |
| | <th scope="col">Role</th> | <th scope="col">Duty</th> | <th scope="col">Custody</th> | Evidence Act 2011 s. 84(2) & (4) |
| | Issuing Registry | Signs hash & s.84 attestation | Keeps master DB |                                               |
| | Relying Verifier | Scans QR offline via pubkey   | Zero lock-in    | RELATED SECTORS                               |
|                                                                      | -> Judiciary & Legal Records (IND-21)         |
| H2: Four-Step Integration Lifecycle                                  | -> Construction, Land & Titles (IND-17)       |
| 1. Canonicalize record payload & compute SHA-256 digest.             | -> Education & Credentials (IND-20)           |
| 2. Sign with registry Ed25519 key + attach s. 84 regularity fields.  |                                               |
| 3. Render high-contrast offline QR seal on PDF or printed form.      | [ File a Spec Correction in WG-02 -> ]        |
| 4. Verify anywhere offline — any 1-byte edit triggers TAMPER_ALERT.  |                                               |
|                                                                      |                                               |
| H2: Reference Code & Failure Recovery (role="tablist")               |                                               |
| [ Tab: TypeScript SDK ] [ Tab: Verification Flow ] [ Tab: Error Codes]|                                              |
| (<pre tabindex="0"> Dark terminal #0D1512 snippet with Copy button)  |                                               |
+----------------------------------------------------------------------+-----------------------------------------------+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP]                                  |
+======================================================================================================================+
```

---

## 4. LGA Governance Stack Module Pattern (`/protocols/lga-governance-stack/{LGA-01..14}`) — Exemplar: `LGA-01`

### 4.1 Desktop (`1440 CSS px`) & Responsive Reflow (`768 / 390 / 320px`)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — Protocols Active · ZERO Demarcation Strip]                                           |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Protocols > LGA Governance Stack > LGA-01: CouncilComplain                      |
| H1: CouncilComplain — Civic Works, Drainage & Public Facility Issue Tracking                                         |
| Constitutional Anchor: 1999 CFRN Fourth Schedule Para 1(b), (e), (h) · Direct Treasury Mandate: SC/CV/343/2024       |
+----------------------------------------------------------------------------------------------------------------------+
| [DUAL-CHANNEL INCLUSION SPLIT — 6 cols Grassroots Citizen | 6 cols Local Council Officer (stacks cleanly <=768px)]   |
| CHANNEL A: CITIZEN WITHOUT A SMARTPHONE (NON-EXCLUSION)     | CHANNEL B: COUNCIL WORKS DESK (OFFLINE-FIRST PWA)      |
| 1. Dial *347*LGA# from any basic GSM phone (no data plan).  | 1. Runs in <35 KB browser shell during grid/4G outages.|
| 2. Choose language: English, Hausa, Yoruba, Igbo, Pidgin    | 2. Logs ticket locally in SQLite WASM with HLC clock.  |
|    (quad-locale plain-language USSD prompts validated).     | 3. Auto-syncs when network returns; flags >300s drift. |
| 3. Report blocked drain, broken bore-hole, or refuse pile.  | 4. Publishes tamper-evident completion proof (s.84 QR).|
| 4. Receive SMS ticket ID + SLA deadline & ward dispatch.    |                                                        |
+-------------------------------------------------------------+--------------------------------------------------------+
| [STATUTORY & REVENUE BOUNDARY BAND]                                                                                  |
| - Zero smartphone exclusion: Paper counter & USSD channels carry equal legal standing to web submissions.            |
| - Direct council accountability: Any associated permit/clearance fee settles 100% into the LGA treasury (0 escrow).  |
| - Actions: [ Browse All 774 Councils (/atlas/lga-774) ] [ Read NS-RFC-014 ] [ Test Offline Sync (/conformance) ]     |
+----------------------------------------------------------------------------------------------------------------------+
| [MODULE RAIL] <- Parent: LGA Governance Stack (14 Modules) | Next Module: LGA-02 BuildClear ->                       |
+======================================================================================================================+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP]                                  |
+======================================================================================================================+

[390px / 320px Reflow]: Channel A (USSD *347*LGA#) appears FIRST above Channel B (Council PWA), full width, zero
overflow, >=48px touch targets on USSD info box and navigation buttons, +35% quad-locale label headroom.
```

---

## 5. Normative Core RFC Split-Pane Reader (`/rfcs/NS-RFC-001..014`) — 4-Viewport Wireframe

### 5.1 Desktop (`1440 CSS px` — True 7/5 Split-Pane Workbench)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — RFCs Active · ZERO Demarcation Strip]                                                |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Normative RFCs > NS-RFC-005                                                     |
| H1: NS-RFC-005 — SureEvidence: Evidence Act Section 84 Cryptographic Credentials                                     |
| Metadata Bar: Status: [✓ Ratified Core] · License: CC0-1.0 · Working Group: [WG-02 ->] · Git Blob: Verified          |
| RFC 2119 Filter (?clause=): [ All Clauses ] [ MUST / SHALL ] [ MUST NOT ] [ SHOULD ] [ Raw .md ] [ Test in ITB -> ]  |
+----------------------------------------------------------------------+-----------------------------------------------+
| [LEFT PANE — 7 cols: Normative Specification Prose (<article>)]      | [RIGHT PANE — 5 cols: Sticky Dark Inspector]  |
|                                                                      | role="tablist":                               |
| Section 1. Purpose & Statutory Scope                                 | [ JSON Schema ] [ OpenAPI ] [ Sequence ] [ITB]|
| Section 2. Normative Terminology (RFC 2119)                          | +-------------------------------------------+ |
| Section 3. Cryptographic Envelope & Hash Canonicalization            | | <pre tabindex="0" style="overflow-x:auto">| |
|   [MUST] Issuing nodes MUST canonicalize payload JSON before         | | { "$schema": "https://json-schema.org/..."| |
|          computing the SHA-256 digest and Ed25519 signature.         | |   "title": "Section84VerifiableCredential"| |
|   [MUST NOT] Intermediaries MUST NOT store master registry tables.   | |   "required": ["recordHash", "ed25519Sig",| |
| Section 4. Section 84(2) & 84(4) Regularity Attestation Fields       | |                "s84Declaration", "hlcTs"]}| |
| Section 5. Offline QR Rendering & Tamper Rejection Rules             | +-------------------------------------------+ |
| Section 6. Conformance Verification Vectors                          | [ Copy Schema ]   [ Open in /conformance -> ] |
|                                                                      |                                               |
| [ Submit Clause Proposal or Correction via WG-02 (/governance/wg-02)]| BOUND GHERKIN SCENARIOS                       |
|                                                                      | - Scenario: Valid s.84 seal verifies offline  |
|                                                                      | - Scenario: 1-byte tamper raises REJECT_HASH  |
+----------------------------------------------------------------------+-----------------------------------------------+
| [RFC NAV RAIL] <- NS-RFC-004 (KioskBase Sync) | [ All 14 Core RFCs (/rfcs) ] | NS-RFC-006 (ClearAm Consent) ->       |
+======================================================================================================================+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP]                                  |
+======================================================================================================================+
```

### 5.2 Tablet (`768px`), Mobile (`390px`) & 400% Zoom (`320px`) — RFC Reader

```text
[768px]                                  [390px & 320px (400% Zoom)]
+------------------------------------+   +------------------------------+
| Home > RFCs > NS-RFC-005           |   | <- All 14 Core RFCs          |
| H1: NS-RFC-005 — SureEvidence      |   | H1: NS-RFC-005 SureEvidence  |
| [✓ Ratified] [WG-02] [Test ITB ->] |   | [✓ Ratified] [WG-02 Portal]  |
|------------------------------------|   |------------------------------|
| [v] Jump to Section TOC            |   | [v] Section Jump Menu        |
| Mode Switch (role="tablist"):      |   | RFC 2119: [ All Clauses v ]  |
| [ Normative Prose ] [ Code/Schema ]|   |------------------------------|
|------------------------------------|   | Linear Normative Prose       |
| Active Pane Renders Full Width     |   | (68ch max, wraps cleanly)    |
| (zero crushed split columns)       |   |------------------------------|
|                                    |   | [<details> JSON Schema /     |
|                                    |   |  OpenAPI / Gherkin Inspector]|
|                                    |   | (<pre tabindex="0"> isolated |
|                                    |   |  horizontal scroll only)     |
+------------------------------------+   +------------------------------+
```

---

## 6. Interactive Browser Conformance Testbed (`/conformance`) — 4-Viewport Wireframe

### 6.1 Desktop (`1440 CSS px`) & Responsive Summary (`768 / 390 / 320px`)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — Conformance Active · ZERO Demarcation Strip]                                         |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Conformance Testbed                                                             |
| H1: Test & Verify NigeriaStack Integration Rules in Your Browser                                                     |
| RAG-H2-14 Answer-First Lead (<65 words): Run client-side compliance checks without sending private records to any    |
| central server, inspect exact pass/fail reasons, and download unsigned verification receipts or run the open CLI.    |
+----------------------------------------------------------------------------------------------------------------------+
| [SCENARIO PRESET BAR — 6 Executable Conformance Suites (URL-bound via ?preset=..., role="tablist")]                   |
| [1. SureEvidence s.84 Seal] [2. ClearAm NDPA Consent] [3. Confluence Safe Retry]                                     |
| [4. SplitDirect Zero Escrow] [5. KioskBase Clock Drift] [6. GivePower AI Approval]                                   |
+------------------------------------------------------------------+---------------------------------------------------+
| [LEFT WORKBENCH — 7 cols: Payload & Interactive Controls]        | [RIGHT RESULT CONSOLE — 5 cols: Live Diagnostics] |
| Active Suite: 1. SureEvidence — Evidence Act s. 84 Hash & Seal   | <div aria-live="polite" role="status">            |
| Quick Fixtures: [ Load Valid Sample ] [ Load Tampered Sample ]   | STATUS: [✓ PASS — VERIFIED LOCALLY]               |
|                                                                  |                                                   |
| <label for="ns-payload">Document Payload (JSON — 100% local)</label> CHECKLIST (DETERMINISTIC ASSERTIONS):           |
| +--------------------------------------------------------------+ | [✓] SHA-256 canonical digest matches declared hash|
| | id="ns-payload" (16px font, >=48px controls, zero upload)     | | [✓] Section 84(2) device regularity fields present|
| | { "documentType": "LGA_INDIGENE_CERT", "issuer": "FC-AC-02", | | [✓] Signing key matches issuer public registry  |
| |   "declaredSha256": "9f86d0...", "s84Regularity": true }     | | [✓] Offline QR payload fits <= 2,953 byte cap   |
| +--------------------------------------------------------------+ | </div>                                            |
|                                                                  | LOCAL PRIVACY & UNSIGNED RECEIPT BOUNDARY         |
| [ Run Browser Conformance Check (48px) ]   [ Reset Sample ]      | Executed offline via WebCrypto (0 bytes uploaded).|
|                                                                  | [ Download Unsigned JSON Receipt ]                |
|                                                                  |                                                   |
|                                                                  | AUTOMATED CI / CLI VERIFICATION                   |
|                                                                  | $ npx @nigeriastack/conformance-cli verify        |
|                                                                  | [ Copy CLI Command ]  [ Read NS-RFC-005 -> ]      |
+------------------------------------------------------------------+---------------------------------------------------+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP]                                  |
+======================================================================================================================+

[768px / 390px / 320px Reflow]: Scenario presets convert to a native <select> (<label for="ns-preset-select">, 48px
height, 16px font) at <=390px; Payload Editor sits above Live Result Console with aria-live="polite" announcement on
check completion; zero horizontal viewport overflow at 320px @ 400% zoom.
```
