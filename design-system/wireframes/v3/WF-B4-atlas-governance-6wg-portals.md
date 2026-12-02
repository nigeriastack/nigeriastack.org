# NigeriaStack v3.0 ASCII Wireframes — Batch `WF-B4` (Sub-National Atlas, Governance & 6 Autonomous Working Group Sub-Portals)

**Batch ID:** `WF-B4` (Phase 1 of 4 — Phase 1 Closing Batch)  
**Covered Routes (`821` routes):**
- `/atlas`, `/atlas/states`, `/atlas/lga-774` — Sub-National Atlas Discovery Hubs (`3`)
- `/atlas/states/{37 codes}` — 36 States + Federal Capital Territory Jurisdiction Profiles (`37`)
- `/atlas/lga-774/{state}/{lga}` — All 774 Constitutional LGAs & FCT Area Council Nodes (`774`, exemplified by `FC-AC-02: Bwari Area Council`)
- `/governance` — Institutional Charter, Anti-Capture Firewall, Five Safeguards & Restored Original 15 Whole-of-Society FAQs (`1`)
- `/governance/{wg-01..wg-06}` — 6 Autonomous D1-Backed Working Group Sub-Portals (`6`, exemplified by `WG-03`)

**Replaces Obsolete Artifact:** `wireframes/atlas/*` and `wireframes/governance/index.md` from `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip` (which had **0** Working Group sub-portal wireframes and thin `"Not yet assessed"` LGA stubs)  
**Defects Remediated:** `DEF-04` (restores original 15 FAQs `NS-FAQ-01..15`, eliminating India Stack Q&A), `DEF-05` (adds first-ever 4-viewport wireframes for `/governance/wg-01..06`), `DEF-06` (rebuilds `FC-AC-02` and all 774 LGA nodes with verified constitutional provenance, Fourth Schedule module links, and honest unassessed-telemetry boundaries).

---

## 1. Structural & Accessibility Contract (`WF-B4`)

- **Zero Fabricated State Rankings (`RAG-H2-15` & `NS-FAQ-13`):** Every Atlas view presents verifiable evidence categories (`[✓ Live Digital Service]`, `[? Active Pilot Program]`, `[0 Paper-Only Registry]`, `[.. Not Yet Assessed]`) inside sortable, keyboard-accessible HTML tables (`<thead>`, `scope="col"`, `aria-sort`).
- **Two-Layer Honesty on All 774 LGA Nodes (`DEF-06`):** Clearly separates **Verified Constitutional Identity & Mandate** (official NBS/INEC name, parent state, council type, Fourth Schedule statutory responsibilities, `SC/CV/343/2024` treasury rule, applicable `LGA-01..14` modules) from **Live Deployment Telemetry** (honestly showing `[.. Not Yet Assessed]` where live field verification has not yet been submitted, paired with a direct submission handoff to `WG-05`).
- **Privacy-Safe Working Group Intake (`WG-01..WG-06`):** Submissions execute exclusively via `HTTP POST /api/governance/wg/:slug/submissions` with mandatory Conflict-of-Interest (COI) declaration and a client+server privacy notice warning against personal phone/NIN/email PII in public comment bodies — zero query-string draft leakage.
- **Restored 15 Original FAQs (`audited-faq-nigeriastack-15.json`):** Organized into 3 clear thematic clusters (`01 Governance & Registries`, `02 Evidence, Privacy, Resilience & AI`, `03 774 LGAs, Grassroots Inclusion & Land`) with deep-linkable `#ns-faq-01..15` anchors and valid `FAQPage` JSON-LD.

---

## 2. Entry, Onward Paths & Return/Recovery Map

| Route Family | Entry Path | Primary Onward CTAs (Active Semantic Links) | Return & Recovery Rule |
| :--- | :--- | :--- | :--- |
| `/atlas`, `/atlas/states/*` (`39`) | Nav `Atlas`, Homepage Track B, Search | Filter by Geopolitical Zone -> Open State Profile -> Inspect 8-dimension readiness table & jump to any constituent LGA (`/atlas/lga-774/{state}/{lga}`) or submit verified evidence via `/governance/wg-05` | URL-persisted zone/status filters (`?zone=...&status=...`); CSV/JSON-LD provenance export link on `/atlas/states`. |
| `/atlas/lga-774/{state}/{lga}` (`774`) | State Profile roster, `/atlas/lga-774`, Search | Click any of the 14 applicable Fourth Schedule modules (`/protocols/lga-governance-stack/lga-01..14`), inspect `NS-RFC-014`, or file council deployment evidence via `/governance/wg-05` | Breadcrumb `Home > Atlas > {Parent State} > {Council Name}` + direct return to Parent State roster. |
| `/governance` (`1`) | Nav `Governance`, Non-Impersonation Strip, Footer | Open any of the 6 Working Group Sub-Portals (`/governance/wg-01..06`), read full Charter, inspect Five Safeguards, jump directly to any of `NS-FAQ-01..15` | Clean in-page sticky jump nav (`Charter | Safeguards | 6 Working Groups | 15 Original FAQs`). |
| `/governance/wg-01..06` (`6`) | `/governance` WG cards, RFC readers, Sector profiles | Inspect bound Core RFCs (`/rfcs/NS-RFC-*`), read published Decision Minutes (with SHA-256 digest), submit a COI-declared `Proposal / Correction / Concern` (returns persistent D1 receipt ID), browse public intake ledger | Breadcrumb `Home > Governance > {WG-XX}`; post-submission confirmation banner stays on page with accessible focus management (`tabindex="-1"`). |

---

## 3. Sub-National Atlas & 774 LGA Node Pattern — Exemplar: `FC-AC-02` (Bwari Area Council)

### 3.1 Desktop (`1440 CSS px`)

```text
+======================================================================================================================+
| [GLOBAL CHROME: Sovereign Demarcation Strip + Primary Header (Atlas Active)]                                         |
+======================================================================================================================+
| Breadcrumb: Home > Atlas > 774 LGAs & Area Councils > Federal Capital Territory > Bwari Area Council                 |
| H1: Bwari Area Council — Federal Capital Territory                                                                   |
| Sub-label: Constitutional Area Council (6 of 6 FCT Area Councils) · Live Service Telemetry: [.. Not Yet Assessed]    |
+----------------------------------------------------------------------+-----------------------------------------------+
| [LEFT COLUMN — 8 cols: Verified Mandate & Applicable Modules]        | [RIGHT RAIL — 4 cols: Provenance & Actions]   |
|                                                                      |                                               |
| H2: Verified Constitutional Identity & Fiscal Scope                  | OFFICIAL IDENTITY PROVENANCE                  |
| Narrative brief: Bwari is one of the six Area Councils of the        | Council Code:    FC-AC-02                     |
| Federal Capital Territory recognized under the 1999 Constitution.    | Parent Entity:   Federal Capital Territory    |
| Under Supreme Court judgment SC/CV/343/2024, local council revenue   | Geopolitical:    North-Central (FCT)          |
| collected across markets, shops, tenements, and civil registries     | Source Registry: NBS / INEC Constitutional    |
| must settle directly into official council accounts with zero        |                  774-Council Audit            |
| intermediary escrow.                                                 |                                               |
|                                                                      | LIVE DEPLOYMENT TELEMETRY                     |
| H2: Live Service Evidence Status (Honest Boundary)                   | Status: [.. Not Yet Assessed]                 |
| NigeriaStack has not yet received primary field verification of      | No synthetic readiness score is assigned.     |
| live digital service deployments inside Bwari Area Council. Rather   |                                               |
| than inventing a score, this node lists the 14 open municipal        | [ Submit Council Evidence via WG-05 -> ]      |
| service specifications ready for zero-license adoption.              |   (/governance/wg-05?council=FC-AC-02)        |
|                                                                      | [ Return to FCT Profile (6 Councils) -> ]     |
| H2: 14 Open Municipal Service Modules Ready for Council Adoption     |   (/atlas/states/FC)                          |
| +-------------------------------+----------------------------------+ |                                               |
| | Municipal Service Module      | Citizen & Council Capability     | | CITIZEN NON-EXCLUSION STANDARD              |
| +-------------------------------+----------------------------------+ | Feature-phone USSD (*347*LGA#) + 5 Nigerian   |
| | [CouncilComplain ->]          | Drain, road & facility tracking  | | languages + paper counter equal standing.   |
| | [IndigeneProof ->]            | 72-hr verifiable residency cert  | |                                               |
| | [MarketCollect ->]            | Direct treasury QR market levies | |                                               |
| | [LandGuard ->]                | Customary plot dispute checks    | |                                               |
| | ... (+10 additional modules)  | [ View All 14 LGA Modules -> ]   | |                                               |
| +-------------------------------+----------------------------------+ |                                               |
+----------------------------------------------------------------------+-----------------------------------------------+
| [BALANCED 4-COLUMN ARCHITECTURAL FOOTER]                                                                             |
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
| H2: Verified Identity & Fiscal Rule|   | Crisp narrative (0 overflow) |
| H2: Honest Evidence Boundary       |   | H2: Live Evidence Status     |
| H2: 14 Applicable LGA Modules      |   | [ Submit Evidence (WG-05) ]  |
| (Clean 2-col module link grid)     |   | H2: 14 Municipal Modules     |
| [ Submit Evidence via WG-05 -> ]   |   | Stacked 48px module links    |
+------------------------------------+   +------------------------------+
```

---

## 4. Governance Hub (`/governance`) & Autonomous Working Group Sub-Portal (`/governance/wg-01..06`)

### 4.1 Governance Hub (`/governance` — `1440 CSS px`)

```text
+======================================================================================================================+
| [GLOBAL CHROME: Sovereign Demarcation Strip + Primary Header (Governance Active)]                                    |
+======================================================================================================================+
| Breadcrumb: Home > Governance, Safeguards & 15 FAQs                                                                  |
| H1: Independent Stewardship, Anti-Capture Firewall & 15 Whole-of-Society FAQs                                        |
| Jump Nav: [ Charter & Firewall ] [ Five Safeguards ] [ 6 Working Group Portals ] [ 15 Original FAQs ]                |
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
| [BAND 3: RESTORED ORIGINAL 15 WHOLE-OF-SOCIETY FAQs (audited-faq-nigeriastack-15.json — ZERO India Stack Q&A)]       |
| Group A: Governance, Registry Custody & Safeguards (NS-FAQ-01, 02, 13, 14)                                           |
| Group B: Digital Evidence, Privacy, Retries, Legal Ethics & AI Safety (NS-FAQ-03, 05, 09, 10, 11, 12)                |
| Group C: 774 LGA Fiscal Autonomy, Ending Roadside Extortion, Non-Exclusion & Land (NS-FAQ-04, 06, 07, 08, 15)        |
| (Each FAQ renders full Podmajersky 4-step answer + bound RFC/protocol links + deep-link anchor #ns-faq-XX)           |
+======================================================================================================================+
```

### 4.2 Autonomous Working Group Sub-Portal (`/governance/wg-01..06` — Exemplar: `WG-03`, `1440 CSS px`)

```text
+======================================================================================================================+
| [GLOBAL CHROME: Sovereign Demarcation Strip + Primary Header (Governance Active)]                                    |
+======================================================================================================================+
| Breadcrumb: Home > Governance > WG-03: Consent, Privacy and Public Revenue                                           |
| H1: WG-03 — Consent, Privacy and Public Revenue                                                                      |
| Sub-label: Status: [✓ Active Public Intake] · Cadence: Bi-weekly open review · Stewardship: DIGITECO Commons         |
+----------------------------------------------------------------------+-----------------------------------------------+
| [LEFT COLUMN — 7 cols: Charter, Minutes & Public Intake Ledger]      | [RIGHT COLUMN — 5 cols: Public Submission]    |
|                                                                      |                                               |
| H2: Charter Remit & Owned Normative RFCs                             | H2: Submit a Public Proposal or Concern       |
| Governs NDPA 2023 / NDPC GAID 2025 revocable consent envelopes and   | (HTTP POST to D1 backend · Zero query PII)    |
| zero-escrow direct treasury pass-through routing (SC/CV/343/2024).   |                                               |
| Owned Specs: [NS-RFC-006 ->]  [NS-RFC-009 ->]  [NS-RFC-014 ->]       | Submission Type (Radio — 44px rows):          |
|                                                                      | (o) Specification Proposal                    |
| H2: Published Meeting Decision Minutes (SHA-256 Verified)            | ( ) Technical / Statutory Correction          |
| +------------------------------------------------------------------+ | ( ) Public Safeguard or Privacy Concern       |
| | 2026-11-18 · Session #04 · Quorum: 11 participants               | |                                               |
| | Decision: Confirmed <60s ClearAm revocation webhook timeout.     | | Target RFC & Clause: [ NS-RFC-006 v ]       |
| | Digest: sha256:4a9c...e21b  [ Expand Full Minutes ]              | | Clause Ref (opt):    [ e.g. Section 4.2  ]  |
| +------------------------------------------------------------------+ |                                               |
|                                                                      | Contributor Name & Affiliation:               |
| H2: Live Community Submissions Ledger (D1 Persisted)                 | [ Name / Organization                       ] |
| Filter: [ All ] [ Proposals ] [ Corrections ] [ Public Concerns ]    |                                               |
| +------------------------------------------------------------------+ | Mandatory Conflict-of-Interest Disclosure:    |
| | ID: wg_sub_01JD... · [CORRECTION] · NS-RFC-009 s.3.1             | | [ Declare commercial/agency ties or "None"] |
| | Summary: Clarify remitter sub-account routing tag for state IRS. | |                                               |
| | COI Declared: None · Status: Logged for Next Session             | | Technical Summary (Do NOT enter NIN/phone): |
| +------------------------------------------------------------------+ | [ Multi-line accessible textarea            ] |
|                                                                      |                                               |
|                                                                      | [ Submit Public Record (HTTP POST)   (48px) ] |
|                                                                      | Confirmation: Returns persistent receipt ID   |
+----------------------------------------------------------------------+-----------------------------------------------+
| [WG NAV RAIL] <- WG-02 (Digital Evidence) | [ All 6 Working Groups (/governance) ] | WG-04 (Commerce & Agri) ->      |
+======================================================================================================================+

[768px / 390px / 320px Reflow]: Charter & Owned RFCs render first, followed by Published Decision Minutes, then the
full-width Public Submission Composer (every radio, select, input, and button >= 48px height, 16px font to prevent iOS
zoom, zero horizontal scroll at 320px), followed by the stacked Community Submissions Ledger.
```
