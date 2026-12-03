# NigeriaStack v3.0 ASCII Wireframes — Batch `WF-B4` (Rev 1.1: Sub-National Atlas, Governance & 6 Autonomous WG Sub-Portals)

**Batch ID:** `WF-B4` (Phase 1 of 4 · Rev 1.1 Re-Audit)  
**Covered Routes (`821` routes):**
- `/atlas`, `/atlas/states`, `/atlas/lga-774` — Sub-National Atlas Discovery Hubs (`3`)
- `/atlas/states/{37 codes}` — 36 States + Federal Capital Territory Jurisdiction Profiles (`37`)
- `/atlas/lga-774/{state}/{lga}` — All 774 Constitutional LGAs & FCT Area Council Nodes (`774`, exemplified by `FC-AC-02: Bwari Area Council`)
- `/governance` — Institutional Charter, Anti-Capture Firewall, Five Safeguards & Restored Original 15 Whole-of-Society FAQs (`1`)
- `/governance/{wg-01..wg-06}` — 6 Autonomous D1-Backed Working Group Sub-Portals (`6`, exemplified by `WG-03`)

**Replaces Obsolete Artifact:** `wireframes/atlas/*` and `wireframes/governance/index.md` from `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip` (which had **0** Working Group sub-portal wireframes and thin `"Not yet assessed"` LGA stubs)  
**Defects & Unmet Gaps Remediated (Rev 1.1):**
- **Homepage-Footer-Only Demarcation Compliance:** Removes the top demarcation strip from header and footer across all `821` `/atlas*` and `/governance*` routes (institutional stewardship on `/governance` lives naturally inside the page's own Charter section, never as a repeated chrome strip).
- **Practitioner Rubric Enhancements (`D1`, `D2`, `D5`, `D6`):** Adds Intent-Driven Pathing (Jurisdiction Lookup vs Council Evidence / WG Proposal Filing), Quad-Locale Plain-Language Civic Badge Parity, `AdministrativeArea` / `GovernmentService` / `FAQPage` Schema.org JSON-LD + DOM Accessibility Tree Alignment, and Automated WCAG 2.2 AA CI/CD Gating (`scope="col"`, `aria-sort`, `>=48px` mobile form controls at `16px` font preventing iOS auto-zoom, explicit `<label for>`, `aria-describedby` PII warning, post-submission `tabindex="-1"` focus handoff).

---

## 1. Structural, Semantic, GEO & Accessibility Contract (`WF-B4` Rev 1.1)

- **Clean Secondary Chrome (`VETO-05`):** Uses the clean Global Header and Balanced 4-Column Footer with ZERO Homepage demarcation banner.
- **Zero Fabricated State Rankings (`D3` / `RAG-H2-15` / `NS-FAQ-13`):** Every Atlas view presents verifiable plain-language civic status categories (`[✓ Live Digital Service]`, `[? Active Pilot Program]`, `[0 Paper-Only Registry]`, `[.. Not Yet Assessed]`) inside sortable, keyboard-accessible HTML tables (`<table>`, `<thead>`, `<tbody>`, `<th scope="col" aria-sort="...">`).
- **Two-Layer Honesty on All 774 LGA Nodes (`D1` / `DEF-06`):** Clearly separates **Verified Constitutional Identity & Mandate** (official NBS/INEC name, parent state, council type, Fourth Schedule statutory duties, `SC/CV/343/2024` treasury rule, applicable `LGA-01..14` modules) from **Live Deployment Telemetry** (honestly showing `[.. Not Yet Assessed]` where field verification has not yet been submitted, paired with a direct submission handoff to `WG-05`).
- **Privacy-Preserving Working Group Intake (`D4` / `WG-01..WG-06`):** Submissions execute exclusively via `HTTP POST /api/governance/wg/:slug/submissions` with mandatory Conflict-of-Interest (COI) disclosure and an `aria-describedby` PII warning prohibiting personal phone/NIN/email strings in public comments — zero query-string PII leakage.
- **Restored 15 Original FAQs & Schema.org JSON-LD (`D5`):** Maps `NS-FAQ-01..15` (`audited-faq-nigeriastack-15.json`) into 3 anchored clusters (`#ns-faq-01..15`) on `/governance` emitting valid `FAQPage` JSON-LD, while `/atlas*` emits `AdministrativeArea` + `GovernmentService` JSON-LD and anchors `RAG-H2-15` `<65`-word H2 lead.
- **Automated WCAG 2.2 AA CI/CD Gating (`D6`):** Gated via Playwright + `axe-core` across `1440/768/390/320px`: `>= 48x48px` form controls with `16px` minimum font (preventing iOS auto-zoom), `3px` `:focus-visible` outlines, programmatic `<label for>`, `aria-live="polite"` intake confirmation moving focus cleanly via `tabindex="-1"`, and `+35%` quad-locale badge wrapping with zero horizontal overflow at `320px`.

---

## 2. Entry, Onward Paths & Return/Recovery Map

| Route Family | Intent Split | Primary Onward CTAs (Active Semantic `<a>` Links) | Return & Recovery Rule |
| :--- | :--- | :--- | :--- |
| `/atlas`, `/atlas/states/*` (`39`) | **Informational:** Inspect 8-dimension state readiness · **Operational:** Submit council evidence | Filter by Geopolitical Zone (`?zone=`) or Status (`?status=`) -> Open State Profile -> Jump to any constituent LGA (`/atlas/lga-774/{state}/{lga}`) or submit verified evidence via `/governance/wg-05` | URL-persisted `?zone=&status=&sort=` preserves Browser Back; `aria-live="polite"` announces filtered counts; CSV/JSON-LD provenance export link on `/atlas/states`. |
| `/atlas/lga-774/{state}/{lga}` (`774`) | **Informational:** NBS/INEC identity & status · **Operational:** Launch applicable `LGA-01..14` modules or submit evidence | Click any of the 14 applicable Fourth Schedule modules (`/protocols/lga-governance-stack/lga-01..14`), read `/rfcs/NS-RFC-014`, or file council deployment evidence via `/governance/wg-05` | `<nav aria-label="Breadcrumb"> Home > Atlas > {Parent State} > {Council Name}` + direct return to Parent State roster. |
| `/governance` (`1`) | **Informational:** Charter, Firewall, Five Safeguards & 15 FAQs · **Operational:** Enter 6 WG portals | Open any of the 6 Working Group Sub-Portals (`/governance/wg-01..06`), read full Charter, inspect Five Safeguards, jump directly to any of `#ns-faq-01..15` | Clean in-page sticky jump nav (`Charter | Safeguards | 6 Working Groups | 15 Original FAQs`). |
| `/governance/wg-01..06` (`6`) | **Informational:** Charter remit & SHA-256 minutes · **Operational:** File COI-declared public submission (`HTTP POST`) | Inspect bound Core RFCs (`/rfcs/NS-RFC-*`), expand published Decision Minutes (SHA-256 verified), submit `Proposal / Correction / Concern` (returns persistent D1 receipt ID `wg_sub_...`), filter public ledger | Breadcrumb `Home > Governance > {WG-XX}`; post-submission confirmation banner receives keyboard focus (`tabindex="-1"`, `aria-live="polite"`). |

---

## 3. Sub-National Atlas & 774 LGA Node Pattern — Exemplar: `FC-AC-02` (Bwari Area Council)

### 3.1 Desktop (`1440 CSS px`)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — Atlas Active · ZERO Demarcation Strip]                                               |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Atlas > 774 LGAs & Area Councils > Federal Capital Territory > Bwari            |
| H1: Bwari Area Council — Federal Capital Territory                                                                   |
| Sub-label: Constitutional Area Council (6 of 6 FCT Area Councils) · Live Service Telemetry: [.. Not Yet Assessed]    |
+----------------------------------------------------------------------+-----------------------------------------------+
| [<article> VERIFIED MANDATE & MODULES — 8 cols, 68ch prose]          | [<aside> PROVENANCE & ACTIONS — 4 cols]       |
|                                                                      |                                               |
| H2: Verified Constitutional Identity & Fiscal Scope                  | OFFICIAL IDENTITY PROVENANCE                  |
| Answer-first 40-60 word brief: Bwari is one of six constitutional    | Council Code:    FC-AC-02                     |
| Area Councils in the Federal Capital Territory verified against      | Parent Entity:   Federal Capital Territory    |
| NBS/INEC registries. Under Supreme Court judgment SC/CV/343/2024,    | Geopolitical:    North-Central (FCT)          |
| local revenue across markets, shops, tenements, and civil registries | Source Registry: NBS / INEC Constitutional    |
| settles directly into official council accounts with zero escrow.    |                  774-Council Audit            |
|                                                                      |                                               |
| H2: Live Service Evidence Status (Honest Boundary)                   | LIVE DEPLOYMENT TELEMETRY                     |
| NigeriaStack has not yet received primary field verification of      | Status: [.. Not Yet Assessed]                 |
| live digital service deployments inside Bwari Area Council. Rather   | No synthetic readiness score is assigned.     |
| than inventing a score, this node lists the 14 open municipal        |                                               |
| service specifications ready for zero-license council adoption.      | [ Submit Council Evidence via WG-05 -> ]      |
|                                                                      |   (/governance/wg-05)                         |
| H2: 14 Open Municipal Service Modules Ready for Council Adoption     | [ Return to FCT Profile (6 Councils) -> ]     |
| <table aria-label="Applicable LGA municipal service modules">        |   (/atlas/states/FC)                          |
| | <th scope="col">Module</th>     | <th scope="col">Capability</th>  |                                               |
| +---------------------------------+--------------------------------+ | CITIZEN NON-EXCLUSION STANDARD                |
| | [CouncilComplain ->]            | Drain, road & facility tracking| | Feature-phone USSD (*347*LGA#) + 5 Nigerian   |
| | [IndigeneProof ->]              | 72-hr verifiable residency cert| | languages + paper counter equal standing.     |
| | [MarketCollect ->]              | Direct treasury QR levies      | |                                               |
| | [LandGuard ->]                  | Customary plot dispute checks  | |                                               |
| | ... (+10 additional modules)    | [ View All 14 LGA Modules -> ] | |                                               |
| +---------------------------------+--------------------------------+ |                                               |
+----------------------------------------------------------------------+-----------------------------------------------+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP]                                  |
+======================================================================================================================+
```

### 3.2 Responsive Reflow (`768 / 390 / 320px`) — Atlas State & LGA Nodes

```text
[768px]                                  [390px & 320px (400% Zoom)]
+------------------------------------+   +------------------------------+
| Home > Atlas > FCT > Bwari         |   | <- Back to FCT Profile       |
| H1: Bwari Area Council — FCT       |   | H1: Bwari Area Council (FCT) |
| Badge: [.. Not Yet Assessed]       |   | [.. Not Yet Assessed]        |
| Provenance Card (2-col summary)    |   |------------------------------|
|------------------------------------|   | H2: Constitutional Identity  |
| H2: Verified Identity & Fiscal Rule|   | Answer-first prose (0 scroll)|
| H2: Honest Evidence Boundary       |   | H2: Live Evidence Status     |
| H2: 14 Applicable LGA Modules      |   | [ Submit Evidence (48px) ]   |
| (Clean 2-col module link grid)     |   | H2: 14 Municipal Modules     |
| [ Submit Evidence via WG-05 -> ]   |   | Stacked 48px module links    |
+------------------------------------+   +------------------------------+
```

---

## 4. Governance Hub (`/governance`) & Autonomous Working Group Sub-Portal (`/governance/wg-01..06`)

### 4.1 Governance Hub (`/governance` — `1440 CSS px`)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — Governance Active · ZERO Demarcation Strip]                                          |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Governance, Safeguards & Public FAQs                                            |
| H1: Independent Stewardship, Anti-Capture Firewall & Public FAQs                                                     |
| Jump Nav: [ Charter & Firewall ] [ Five Safeguards ] [ 6 Working Group Portals ] [ Frequently Asked Questions ]      |
+----------------------------------------------------------------------------------------------------------------------+
| [BAND 1: INSTITUTIONAL CHARTER & FOUR-WALL ANTI-CAPTURE FIREWALL — 6 cols | 6 cols]                                  |
| Stewardship Attribution: Independent public-domain commons attributed to DIGITECO (digiteco.org).                    |
| Four Walls: (1) No Payment Escrow · (2) No Paid API Brokerage · (3) No Govt Impersonation · (4) No Vendor Storefront |
+----------------------------------------------------------------------------------------------------------------------+
| [BAND 2: SIX AUTONOMOUS WORKING GROUP SUB-PORTALS — 3 cols x 2 Grid (stacks to 2x3 at 768px, 1x6 at 390/320px)]      |
| +--------------------------------+ +--------------------------------+ +--------------------------------+             |
| | WG-01: Architecture & Exchange | | WG-02: Digital Evidence & Law  | | WG-03: Consent, Privacy & Rev  |             |
| | RFCs: 001, 002, 003            | | RFCs: 005, 013                 | | RFCs: 006, 009, 014            |             |
| | [ Open WG-01 Portal -> ]       | | [ Open WG-02 Portal -> ]       | | [ Open WG-03 Portal -> ]       |             |
| +--------------------------------+ +--------------------------------+ +--------------------------------+             |
| | WG-04: Commerce, Trade & Agri  | | WG-05: Local Registries & Health| | WG-06: Agent Delegation & Safe |             |
| | RFCs: 007, 010, 012            | | RFCs: 004, 011, 014            | | RFCs: 008                      |             |
| | [ Open WG-04 Portal -> ]       | | [ Open WG-05 Portal -> ]       | | [ Open WG-06 Portal -> ]       |             |
| +--------------------------------+ +--------------------------------+ +--------------------------------+             |
+----------------------------------------------------------------------------------------------------------------------+
| [BAND 3: FREQUENTLY ASKED QUESTIONS (Living FAQ Ledger · FAQPage JSON-LD · ZERO India Stack Q&A)]                    |
| Group A: Governance, Registry Custody & Safeguards (NS-FAQ-01, 02, 13, 14)                                           |
| Group B: Digital Evidence, Privacy, Retries, Legal Ethics & AI Safety (NS-FAQ-03, 05, 09, 10, 11, 12)                |
| Group C: 774 LGA Fiscal Autonomy, Ending Roadside Extortion, Non-Exclusion & Land (NS-FAQ-04, 06, 07, 08, 15)        |
| (Each FAQ renders Podmajersky 4-step answer + active RFC/protocol links + deep-link anchor #ns-faq-XX)               |
+======================================================================================================================+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP]                                  |
+======================================================================================================================+
```

### 4.2 Autonomous Working Group Sub-Portal (`/governance/wg-01..06` — Exemplar: `WG-03`, `1440 CSS px`, Security-Hardened Rev 1.2)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — Governance Active · ZERO Demarcation Strip]                                          |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Governance > WG-03: Consent, Privacy and Public Revenue                         |
| H1: WG-03 — Consent, Privacy and Public Revenue                                                                      |
| Sub-label: Status: [✓ Active Public Intake] · Cadence: Bi-weekly open review · Stewardship: DIGITECO Commons         |
+----------------------------------------------------------------------+-----------------------------------------------+
| [LEFT COLUMN — 7 cols: Charter, Minutes & Public Intake Ledger]      | [RIGHT COLUMN — 5 cols: Public Submission]    |
|                                                                      |                                               |
| H2: Charter Remit & Owned Normative RFCs                             | H2: Submit a Public Proposal or Concern       |
| Governs NDPA 2023 / NDPC GAID 2025 revocable consent envelopes and   | (HTTP POST · Edge Turnstile · 5 req/min IP)   |
| zero-escrow direct treasury pass-through routing (SC/CV/343/2024).   |                                               |
| Owned Specs: [NS-RFC-006 ->]  [NS-RFC-009 ->]  [NS-RFC-014 ->]       | <fieldset><legend>Submission Type</legend>    |
|                                                                      | (o) Specification Proposal       (48px row)   |
| H2: Published Decision Minutes (Hash-Chained SHA-256 · Git Anchored) | ( ) Technical / Statutory Correction          |
| +------------------------------------------------------------------+ | ( ) Public Safeguard or Privacy Concern       |
| | 2026-11-18 · Session #04 · Quorum: 11 participants               | |                                               |
| | Decision: Confirmed <60s ClearAm revocation webhook timeout.     | | <label for="wg-rfc">Target Core RFC</label> |
| | Hash Chain: prev:0000... -> sha256:4a9c...e21b  [ Full Minutes ] | | [ NS-RFC-006 v (owned RFCs only · 48px) ]   |
| +------------------------------------------------------------------+ | <label for="wg-clause">Clause Ref</label>     |
|                                                                      | [ e.g. Section 4.2 (48px, 16px font) ]        |
| H2: Live Community Submissions Ledger (Escaped Data-Only Boundary)   | <label for="wg-name">Name & Civic Role</label>|
| Filter (?type=): [ All ] [ Proposals ] [ Corrections ] [ Concerns ]  | [ Self-Declared or optional Ed25519 sig ]     |
| +------------------------------------------------------------------+ | <label for="wg-coi">Mandatory COI</label>     |
| | ID: wg_sub_01JD... · [CORRECTION] · [Self-Declared Role]         | | [ Declare ties or "None" (48px, 16px) ]       |
| | Target: NS-RFC-009 s.3.1 · Digest: sha256:8f2e...                | |                                               |
| | Summary (escaped text): Clarify remitter sub-account routing tag.| | <label for="wg-body">Technical Summary</label>|
| | COI Declared: None · Status: Logged for Next Session             | | <p id="wg-pii-warn">Checked in browser and  |
| +------------------------------------------------------------------+ |  server: NIN, BVN, NUBAN, phone & email are   |
|                                                                      |  blocked (422); scripts/injections stripped.  |
|                                                                      | [ textarea aria-describedby="wg-pii-warn" ]   |
|                                                                      |                                               |
|                                                                      | [ Turnstile Verification Slot (WCAG 2.2 AA) ] |
|                                                                      | (Non-JS / low-bandwidth fallback: GitHub PR)  |
|                                                                      |                                               |
|                                                                      | [ Submit Public Record (HTTP POST)   (48px) ] |
|                                                                      | <div role="alert" aria-live="assertive">      |
|                                                                      | 422 PII Blocked | 403 Turnstile | 429 Limit   |
|                                                                      | <div tabindex="-1" aria-live="polite">        |
|                                                                      | Receipt: wg_sub_... · SHA-256 · Tier Badge    |
+----------------------------------------------------------------------+-----------------------------------------------+
| [WG NAV RAIL] <- WG-02 (Digital Evidence) | [ All 6 Working Groups (/governance) ] | WG-04 (Commerce & Agri) ->      |
+======================================================================================================================+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP]                                  |
+======================================================================================================================+

[768px / 390px / 320px Reflow]: Charter & Owned RFCs render first, followed by Hash-Chained Decision Minutes, then the
full-width Public Submission Composer (every radio, select, input, Turnstile slot, and button >= 48px height, 16px font
preventing iOS auto-zoom, zero horizontal scroll at 320px @ 400% zoom), followed by the escaped Community Submissions Ledger.
```
