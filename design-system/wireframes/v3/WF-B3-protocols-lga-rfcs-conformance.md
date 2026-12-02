# NigeriaStack v3.0 ASCII Wireframes — Batch `WF-B3` (Protocols, 14 LGA Modules, 14 Core RFCs & Conformance)

**Batch ID:** `WF-B3` (Phase 1 of 4)  
**Covered Routes (`39` routes):**
- `/protocols` — Protocol Integration Hub (`1`)
- `/protocols/{7 core protocol slugs}` — 7 Core Protocol Developer Integration Guides (`7`)
- `/protocols/lga-governance-stack` + `/protocols/lga-governance-stack/{LGA-01..14}` — Municipal Governance Stack & 14 Service Modules (`15`)
- `/rfcs` + `/rfcs/NS-RFC-001..014` — Normative RFC Registry & 14 Core Split-Pane Specification Readers (`15`; **0** bloated `NS-RFC-015..080` routes)
- `/conformance` — Interactive Browser Conformance & Interoperability Testbed (`1`)

**Replaces Obsolete Artifact:** `wireframes/protocols/*`, `wireframes/rfcs/*`, and `wireframes/conformance/*` from `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip` (permanently dropping all 66 unauthorized `NS-RFC-015..080` wireframes)  
**Defects Remediated:** `DEF-02`, `DEF-05`, `DEF-06` (adds full dual-channel citizen USSD `*347*LGA#` + offline PWA council workflows on `LGA-01..14`, true split-pane RFC + JSON Schema/OpenAPI/Gherkin readers, and full 6-scenario browser testbench on `/conformance`).

---

## 1. Structural & Accessibility Contract (`WF-B3`)

- **Split-Pane RFC Reader (`NS-KB-12` Alignment):** On `1440px`, every RFC reader pairs left-hand RFC 2119 normative prose (`7 cols`) with a sticky right-hand dark technical inspector (`5 cols`, `--ns-surface-terminal #0D1512`) holding `[ JSON Schema ]`, `[ OpenAPI 3.1.1 ]`, `[ Sequence ]`, and `[ Gherkin ITB ]` tabs. At `<= 768px`, the right pane converts to an inline tabbed panel above/below sections so code never clips or forces horizontal scroll at `320px`.
- **Dual-Channel Grassroots Inclusion on LGA Modules (`NS-FAQ-08`):** Every `LGA-01..14` page explicitly wires a side-by-side (or stacked on mobile) comparison of **Citizen Feature-Phone USSD (`*347*LGA#`, 5 languages)** and **Council Officer Offline PWA (`<35 KB`, local SQLite sync)** alongside the Fourth Schedule constitutional authority and `SC/CV/343/2024` zero-escrow treasury rule.
- **Zero Server Storage Notice on `/conformance`:** Interactive browser verification runs 100% client-side (WebCrypto / WASM) and explicitly labels downloaded JSON results as *unsigned local verification receipts* alongside the CLI attestation command (`npx @nigeriastack/conformance-cli`).
- **Bound RAG/AEO H2 Targets:** `RAG-H2-06..12` (7 Protocol Guides), `RAG-H2-13` (LGA Governance Stack), `RAG-H2-14` (Conformance Testbed).

---

## 2. Entry, Onward Paths & Return/Recovery Map

| Route Family | Entry Path | Primary Onward CTAs (Active Semantic Links) | Return & Recovery Rule |
| :--- | :--- | :--- | :--- |
| `/protocols` & 7 Guides | Nav `Protocols`, Homepage Track A, Sector Profile workflows | Each guide links to its normative RFC (`/rfcs/NS-RFC-*`), preloaded browser test (`/conformance?preset=...`), open SDK package (`github.com/nigeriastack/joinbody-reference-sdks`), and owning Working Group (`/governance/wg-xx`) | Breadcrumb `Home > Protocols > {Guide}`; tab switches update URL hash (`#lifecycle`, `#sdk`, `#errors`). |
| `/protocols/lga-governance-stack/*` (`15`) | `/protocols`, `/atlas/lga-774/*`, Search | Links to `NS-RFC-014` (`/rfcs/NS-RFC-014`), `NS-RFC-009` treasury rule (`/rfcs/NS-RFC-009`), 774 LGA Directory (`/atlas/lga-774`), Conformance preset (`/conformance?preset=splitdirect`), and `WG-05` (`/governance/wg-05`) | Breadcrumb `Home > Protocols > LGA Governance Stack > {LGA-XX}`; bottom Previous/Next module rail (`LGA-01..LGA-14`). |
| `/rfcs` & `NS-RFC-001..014` (`15`) | Nav `RFCs`, Homepage Track A, Protocol Guides | Download raw Markdown / JSON Schema / OpenAPI; run bound Gherkin scenario in `/conformance`; submit formal clause proposal or correction in owning `/governance/wg-xx?rfc=NS-RFC-XXX` | Sticky section TOC + `Back to 14 Core RFCs` breadcrumb; RFC 2119 keyword filter (`All / MUST / SHALL / MUST NOT`) resets cleanly. |
| `/conformance` | Nav `Conformance`, Homepage Track A, all Guides/RFCs/Sectors | Deep-linkable `?preset=` query selects matching test suite immediately; outputs link straight to failing RFC clause and `WG` intake if an ambiguity is found | Sample valid & tamper/expired fixtures included for one-click testing; `[Reset Payload]` restores clean sample state without reload. |

---

## 3. Protocol Integration Guide Pattern (`/protocols/{slug}`) — Exemplar: `SureEvidence`

### 3.1 Desktop (`1440 CSS px`)

```text
+======================================================================================================================+
| [GLOBAL CHROME: Sovereign Demarcation Strip + Primary Header (Protocols Active)]                                     |
+======================================================================================================================+
| Breadcrumb: Home > Protocols > SureEvidence (Digital Evidence Seals)                                                 |
| H1: SureEvidence — Tamper-Evident Official Records Under Evidence Act Section 84                                     |
| RAG-H2-06 Lead (<65 words): Package court orders, land searches, academic diplomas, and LGA certificates into        |
| verifiable credentials carrying a SHA-256 hash, hardware signature, Section 84(2)/(4) declaration, and offline QR.   |
| Primary Actions: [ Test a Sample Seal in Browser -> (/conformance?preset=sure-evidence) ]  [ Read NS-RFC-005 -> ]    |
+----------------------------------------------------------------------+-----------------------------------------------+
| [MAIN INTEGRATION HANDBOOK — 8 cols, 68ch prose]                     | [QUICK REFERENCE RAIL — 4 cols, sticky]       |
|                                                                      |                                               |
| H2: Real-World Problem Solved                                        | NORMATIVE SPEC:  NS-RFC-005 (Ratified Core)   |
| Courts, banks, and employers face forged paper letters and altered   | WORKING GROUP:   WG-02 (Digital Evidence)     |
| PDFs with no low-cost way to verify authenticity offline.            | OPEN SDK:        @nigeriastack/sure-evidence  |
|                                                                      | LICENSE:         CC0-1.0 Spec / Apache-2.0 SDK|
| H2: Participant Roles & Custody Boundary                             |                                               |
| | Role | Responsibility | Custody Limit |                            | STATUTORY ANCHOR                              |
| | Issuing Registry | Signs record hash & s.84 attestation | Keeps DB | Evidence Act 2011 s. 84(2) & s. 84(4)         |
| | Relying Verifier | Scans QR offline against public key  | No lock  |                                               |
|                                                                      | RELATED SECTORS                               |
| H2: Four-Step Integration Lifecycle                                  | -> Judiciary & Legal Records (IND-21)         |
| 1. Canonicalize record payload & compute SHA-256 digest.             | -> Construction, Land & Titles (IND-17)       |
| 2. Sign with registry Ed25519 key + attach s. 84 regularity fields.  | -> Education & Credentials (IND-20)           |
| 3. Render high-contrast offline QR seal on PDF or printed form.      |                                               |
| 4. Verify anywhere offline — any 1-byte edit triggers TAMPER_ALERT.  | [ File a Spec Correction in WG-02 -> ]        |
|                                                                      |                                               |
| H2: Reference Code & Failure Recovery                                |                                               |
| [ Tab: TypeScript SDK ] [ Tab: Verification Flow ] [ Tab: Error Codes]|                                              |
| (Dark terminal #0D1512 snippet with Copy button)                     |                                               |
+----------------------------------------------------------------------+-----------------------------------------------+
| [BALANCED 4-COLUMN ARCHITECTURAL FOOTER]                                                                             |
+======================================================================================================================+
```

---

## 4. LGA Governance Stack Module Pattern (`/protocols/lga-governance-stack/{LGA-01..14}`) — Exemplar: `LGA-01`

### 4.1 Desktop (`1440 CSS px`) & Responsive Reflow (`768 / 390 / 320px`)

```text
+======================================================================================================================+
| Breadcrumb: Home > Protocols > LGA Governance Stack > LGA-01: CouncilComplain                                        |
| H1: CouncilComplain — Civic Works, Drainage & Public Facility Issue Tracking                                         |
| Constitutional Anchor: 1999 CFRN Fourth Schedule Para 1(b), (e), (h) · Direct Treasury Mandate: SC/CV/343/2024       |
+----------------------------------------------------------------------------------------------------------------------+
| [DUAL-CHANNEL INCLUSION SPLIT — 6 cols Grassroots Citizen | 6 cols Local Council Officer (stacks cleanly <=768px)]   |
| CHANNEL A: CITIZEN WITHOUT A SMARTPHONE (NON-EXCLUSION)     | CHANNEL B: COUNCIL WORKS DESK (OFFLINE-FIRST PWA)      |
| 1. Dial *347*LGA# from any basic GSM phone (no data plan).  | 1. Runs in <35 KB browser shell during grid/4G outages.|
| 2. Choose language: English, Hausa, Yoruba, Igbo, Pidgin.   | 2. Logs ticket locally in SQLite WASM with HLC clock.  |
| 3. Report blocked drain, broken bore-hole, or refuse pile.  | 3. Auto-syncs when network returns; flags >300s drift. |
| 4. Receive SMS ticket ID + SLA deadline & ward dispatch.    | 4. Publishes tamper-evident completion proof (s.84 QR).|
+-------------------------------------------------------------+--------------------------------------------------------+
| [STATUTORY & REVENUE BOUNDARY BAND]                                                                                  |
| - Zero smartphone exclusion: Paper counter & USSD channels carry equal legal standing to web submissions.            |
| - Direct council accountability: Any associated permit/clearance fee settles 100% into the LGA treasury (0 escrow).  |
| - Actions: [ Browse All 774 Councils (/atlas/lga-774) ] [ Read NS-RFC-014 ] [ Test Offline Sync (/conformance) ]     |
+----------------------------------------------------------------------------------------------------------------------+
| [MODULE RAIL] <- Parent: LGA Governance Stack (14 Modules) | Next Module: LGA-02 BuildClear ->                       |
+======================================================================================================================+

[390px / 320px Reflow]: Channel A (USSD *347*LGA#) appears FIRST above Channel B (Council PWA), full width, zero
overflow, 48px touch targets on USSD info box and navigation buttons.
```

---

## 5. Normative Core RFC Split-Pane Reader (`/rfcs/NS-RFC-001..014`) — 4-Viewport Wireframe

### 5.1 Desktop (`1440 CSS px` — True Split-Pane Workbench)

```text
+======================================================================================================================+
| [GLOBAL CHROME: Sovereign Demarcation Strip + Primary Header (RFCs Active)]                                          |
+======================================================================================================================+
| Breadcrumb: Home > Normative RFCs > NS-RFC-005                                                                       |
| H1: NS-RFC-005 — SureEvidence: Evidence Act Section 84 Cryptographic Credentials                                     |
| Metadata Bar: Status: [✓ Ratified Core] · License: CC0-1.0 · Working Group: [WG-02 ->] · Git Blob: Verified          |
| RFC 2119 Filter: [ All Clauses ] [ MUST / SHALL ] [ MUST NOT ] [ SHOULD ]   [ Download Raw .md ] [ Test in ITB -> ]  |
+----------------------------------------------------------------------+-----------------------------------------------+
| [LEFT PANE — 7 cols: Normative Specification Prose]                  | [RIGHT PANE — 5 cols: Sticky Dark Inspector]  |
|                                                                      | [ JSON Schema ] [ OpenAPI ] [ Sequence ] [ITB]|
| Section 1. Purpose & Statutory Scope                                 | +-------------------------------------------+ |
| Section 2. Normative Terminology (RFC 2119)                          | | {                                         | |
| Section 3. Cryptographic Envelope & Hash Canonicalization            | |   "$schema": "https://json-schema.org/..."| |
|   [MUST] Issuing nodes MUST canonicalize payload JSON before         | |   "title": "Section84VerifiableCredential"| |
|          computing the SHA-256 digest and Ed25519 signature.         | |   "required": ["recordHash", "ed25519Sig",| |
|   [MUST NOT] Intermediaries MUST NOT store master registry tables.   | |                "s84Declaration", "hlcTs"] | |
| Section 4. Section 84(2) & 84(4) Regularity Attestation Fields       | | }                                         | |
| Section 5. Offline QR Rendering & Tamper Rejection Rules             | +-------------------------------------------+ |
| Section 6. Conformance Verification Vectors                          | [ Copy Schema ]   [ Open in /conformance -> ] |
|                                                                      |                                               |
| [ Submit Clause Proposal or Correction via WG-02 (/governance/wg-02)]| BOUND GHERKIN SCENARIOS                       |
|                                                                      | - Scenario: Valid s.84 seal verifies offline  |
|                                                                      | - Scenario: 1-byte tamper raises REJECT_HASH  |
+----------------------------------------------------------------------+-----------------------------------------------+
| [RFC NAV RAIL] <- NS-RFC-004 (KioskBase Sync) | [ All 14 Core RFCs (/rfcs) ] | NS-RFC-006 (ClearAm Consent) ->       |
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
| Mode Switch:                       |   | RFC 2119: [ All Clauses v ]  |
| [ Normative Prose ] [ Code/Schema ]|   |------------------------------|
|------------------------------------|   | Linear Normative Prose       |
| Active Pane Renders Full Width     |   | (68ch max, wraps cleanly)    |
| (zero crushed split columns)       |   |------------------------------|
|                                    |   | [v] JSON Schema / OpenAPI /  |
|                                    |   |     Gherkin Inspector Drawer |
|                                    |   |     (pre-wrap + horizontal   |
|                                    |   |      scroll isolated INSIDE  |
|                                    |   |      code box only, never    |
|                                    |   |      the viewport)           |
+------------------------------------+   +------------------------------+
```

---

## 6. Interactive Browser Conformance Testbed (`/conformance`) — 4-Viewport Wireframe

### 6.1 Desktop (`1440 CSS px`) & Responsive Summary (`768 / 390 / 320px`)

```text
+======================================================================================================================+
| [GLOBAL CHROME: Sovereign Demarcation Strip + Primary Header (Conformance Active)]                                   |
+======================================================================================================================+
| Breadcrumb: Home > Conformance Testbed                                                                               |
| H1: Test & Verify NigeriaStack Integration Rules in Your Browser                                                     |
| RAG-H2-14 Lead (<65 words): Run client-side compliance checks without sending private records to a central server,   |
| inspect exact pass/fail reasons, and download unsigned verification receipts or run the open CLI verifier.           |
+----------------------------------------------------------------------------------------------------------------------+
| [SCENARIO PRESET BAR — 6 Executable Conformance Suites (URL-bound via ?preset=...)]                                  |
| [1. SureEvidence s.84 Seal] [2. ClearAm NDPA Consent] [3. Confluence Safe Retry]                                     |
| [4. SplitDirect Zero Escrow] [5. KioskBase Clock Drift] [6. GivePower AI Approval]                                   |
+------------------------------------------------------------------+---------------------------------------------------+
| [LEFT WORKBENCH — 7 cols: Payload & Interactive Controls]        | [RIGHT RESULT CONSOLE — 5 cols: Live Diagnostics] |
| Active Suite: 1. SureEvidence — Evidence Act s. 84 Hash & Seal   | STATUS: [✓ PASS — VERIFIED LOCALLY]               |
| Quick Fixtures: [ Load Valid Sample ] [ Load Tampered Sample ]   |                                                   |
|                                                                  | CHECKLIST (DETERMINISTIC ASSERTIONS):             |
| Document Payload (JSON — editable, stays 100% in browser RAM):   | [✓] SHA-256 canonical digest matches declared hash|
| +--------------------------------------------------------------+ | [✓] Section 84(2) device regularity fields present|
| | { "documentType": "LGA_INDIGENE_CERT", "issuer": "FC-AC-02", | | [✓] Signing key matches issuer public registry  |
| |   "declaredSha256": "9f86d0...", "s84Regularity": true }     | | [✓] Offline QR payload fits <= 2,953 byte cap   |
| +--------------------------------------------------------------+ |                                                   |
|                                                                  | LOCAL PRIVACY & RECEIPT BOUNDARY                  |
| [ Run Browser Conformance Check ]   [ Reset Sample ]             | Executed offline via WebCrypto (0 bytes uploaded).|
|                                                                  | [ Download Unsigned JSON Receipt ]                |
|                                                                  |                                                   |
|                                                                  | AUTOMATED CI / CLI VERIFICATION                   |
|                                                                  | $ npx @nigeriastack/conformance-cli verify        |
|                                                                  | [ Copy CLI Command ]  [ Read NS-RFC-005 -> ]      |
+------------------------------------------------------------------+---------------------------------------------------+
| [BALANCED 4-COLUMN ARCHITECTURAL FOOTER]                                                                             |
+======================================================================================================================+

[768px / 390px / 320px Reflow]: Scenario presets convert to a native <select> dropdown at <=390px; Payload Editor sits
above Live Result Console with aria-live="polite" status announcement when "Run Browser Conformance Check" is clicked;
all buttons >= 48px height, zero horizontal viewport scroll at 320px.
```
