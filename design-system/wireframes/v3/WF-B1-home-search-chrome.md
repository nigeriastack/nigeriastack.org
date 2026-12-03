# NigeriaStack v3.0 ASCII Wireframes — Batch `WF-B1` (Rev 1.1: Global Chrome, Homepage `/` & Search `/search`)

**Batch ID:** `WF-B1` (Phase 1 of 4 · Rev 1.1 Re-Audit)  
**Covered Routes (`2` core pages + global chrome shared across all `895` routes):**
- Global Chrome (Clean Primary Navigation Shell, Breadcrumbs, Balanced 4-Column Footer; Homepage-Only Footer Demarcation Rule)
- `/` — Homepage (Sovereign DPI Blueprint, Intent-Driven Dual Role Entry & 5-Layer Hourglass)
- `/search` — Global Registry & FTS5 Specification Search

**Replaces Obsolete Artifact:** `wireframes/index.md` and `wireframes/search/index.md` from `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip`  
**Defects & Unmet Gaps Remediated (Rev 1.1):**
- **Homepage-Footer-Only Demarcation Mandate:** Removes the top header demarcation bar from ALL pages; restricts *"Independent open specification & conformance commons (CC0-1.0) · Not a federal regulator or payment switch [Charter]"* **strictly to the Homepage (`/`) footer ONLY** and omits it from `/search` and all other `894` routes.
- **`DEF-01` & `DEF-07`:** Eliminates stacked green-outline button cards, double-escaped `&amp;` CTA labels, and sparse 2-column footers.
- **Practitioner Rubric Enhancements (`D1`, `D2`, `D5`, `D6`):** Adds Intent-Driven Navigation Routing (Informational vs Operational Execution), Privacy-Preserving Edge Pathway Telemetry, Quad-Locale Plain-Language Readability + 40–60 Word Answer-First Leads, Schema.org JSON-LD + DOM Accessibility-Tree Hierarchy, and Automated WCAG 2.2 AA CI/CD Gating.

---

## 1. Structural, Semantic, GEO & Accessibility Contract (`WF-B1` Rev 1.1)

- **Demarcation Placement Rule (`VETO-05`):** Global header contains ZERO top demarcation banner. The exact line `"Independent open specification & conformance commons (CC0-1.0) · Not a federal regulator or payment switch [Charter]"` renders **only** in the dedicated bottom rule of the Homepage (`/`) `<footer>` and never on `/search` or any child route.
- **Intent-Driven Navigation Routing (`D1`):** Above-the-fold layout distinguishes **Operational Execution Intent** (test payloads, sign records, inspect RFC schemas, submit WG proposals) from **Informational & Policy Evaluation Intent** (compare 32 industries, inspect 36 States & 774 LGAs, read governance safeguards & 15 FAQs).
- **Privacy-Preserving Conversion & Pathway Telemetry (`D1`):** Cloudflare Worker edge metrics record anonymous aggregate route transitions (`/` -> `/protocols`, `/` -> `/conformance?preset=*`, `/search` -> target route) with zero cookies, zero client tracking pixels, and zero PII.
- **Quad-Locale Readability & Answer-First Craft (`D2`):** Primary H2 sections open with self-contained 40-to-60-word direct answers (`RAG-H2-01..03`) written under Ultra-Humanization natural prose rules; all interactive labels accommodate `+35%` text expansion and verified plain-language civic glossary parity across English, Hausa, Yorùbá, Igbo, and Nigerian Pidgin.
- **DOM Semantic Hierarchy & Schema.org JSON-LD (`D5`):** Strict `<header>` -> `<nav aria-label="Primary">` -> `<main id="main-content">` -> `<section>` / `<article>` -> `<footer>` landmarks with unbroken `H1 -> H2 -> H3` progression and programmatic `<table>`/`<thead>`/`<tbody>`/`<th scope="col">` equivalents so LLM/RAG parsers read structure directly from the DOM accessibility tree. Emits validated `WebSite`, `Organization` (DIGITECO stewardship), and `SearchAction` JSON-LD on `/`, backed by periodic sampled GEO citation checks on `RAG-H2-01..15`.
- **Automated WCAG 2.2 AA CI/CD Gating (`D6`):** Gated on every commit via Playwright + `axe-core` across `1440px`, `768px`, `390px`, and `320px` (400% native zoom): `scrollWidth <= clientWidth`, `>= 44x44px` tap targets (`>= 48x48px` mobile inputs, `16px` font), explicit `3px solid var(--ns-border-focus)` `:focus-visible` outlines (`2px` offset), programmatic `<label for>` bindings, and `aria-live="polite"` result announcements on `/search`.

---

## 2. Entry, Onward Paths & Return/Recovery Map

| Route | Intent Split | Primary Onward CTAs (Active Semantic `<a>` Links) | Return & Recovery Rule |
| :--- | :--- | :--- | :--- |
| `/` | **Operational:** Engineers & Integrators · **Informational:** Architects, Regulators & Citizens | **Track A (Operational):** `/protocols`, `/rfcs`, `/conformance` · **Track B (Informational/Civic):** `/sectors`, `/atlas`, `/governance` · **Architecture:** `/rfcs/NS-RFC-001` · **Safeguards:** `/governance#safeguards` | Brand wordmark always returns to `/`. Zero modal traps. Homepage footer holds the exclusive non-impersonation demarcation notice + `[Charter]` link. |
| `/search` | **Lookup & Intent Filtering:** Keyword, RFC ID, Industry Code, State, LGA, or WG | Direct semantic links to matched `/sectors/*`, `/protocols/*`, `/rfcs/*`, `/atlas/*`, `/governance/wg-*`, `/governance#ns-faq-*` | URL query (`?q=...&scope=...&intent=...`) persists across Browser Back/Forward; `aria-live="polite"` announces hit counts; zero-result state shows query reset + 6 collection hubs. |

---

## 3. Global Chrome & Homepage (`/`) — 4-Viewport Wireframes

### 3.1 Desktop (`1440 CSS px` — 12-Column Swiss Blueprint Grid)

```text
+======================================================================================================================+
| [<header> PRIMARY NAVIGATION SHELL — 64px height, 1px bottom structural rule, ZERO top demarcation strip]            |
| [Skip to main content (focus-visible)]                                                                               |
| NIGERIASTACK          Industries   Protocols   RFCs   Conformance   Atlas   Governance       [ Search specs...  / ]  |
+======================================================================================================================+
| [<main id="main-content"> BAND 1: HERO & VERIFIED SCOPE LEDGER — 8 cols Editorial Lead | 4 cols Factual Scope Rail]  |
|                                                                  | SCOPE LEDGER (VERIFIED BASELINE)                  |
| H1: Open Technical Specifications for Nigeria's                  | +-----------------------------------------------+ |
|     Digital Public Infrastructure                                | | 32 Industries       | 14 Core Normative RFCs  | |
|                                                                  | +---------------------+-------------------------+ |
| Lead (40-60 word answer-first Podmajersky brief): Connect        | | 36 States + FCT     | 774 LGAs & Area Councils| |
| Nigerian payment switches, court registries, health clinics,     | +---------------------+-------------------------+ |
| and local councils without surrendering master databases to any  | | 6 Working Groups    | 0 Paywalls / 0 Escrow   | |
| central vendor. Free public-domain standards (CC0-1.0) with      | +-----------------------------------------------+ |
| offline browser verification and zero commercial gatekeeping.    | Direct Execution: [ Run Browser Conformance -> ]  |
+------------------------------------------------------------------+---------------------------------------------------+
| [BAND 2: INTENT-DRIVEN DUAL ROLE ENTRY TRACKS — 6 cols Operational Execution | 6 cols Informational & Civic Audit]   |
| 01 / IMPLEMENTERS & ENGINEERS (OPERATIONAL EXECUTION)            | 02 / ARCHITECTS, REGULATORS & CITIZENS (EVALUATE) |
| Build, sign, retry, and test compliant integrations.             | Audit gaps, state coverage, and public rules.     |
|                                                                  |                                                   |
| -> Read Plain-Language Protocol Guides        (/protocols)       | -> Inspect 32-Industry Capability Ledger (/sectors)|
|    SureEvidence, ClearAm, Confluence, KioskBase, 14 LGA Modules  |    Domestic platforms, bottlenecks, RFC bindings  |
| -> Inspect 14 Normative RFCs & Schemas        (/rfcs)            | -> Explore 36-State & 774-LGA Atlas      (/atlas) |
|    Split-pane RFC 2119 prose + OpenAPI 3.1.1 & JSON Schema       |    Honest readiness evidence, zero fake rankings  |
| -> Run Free Browser Conformance Checks        (/conformance)     | -> Review Charter, 6 Working Groups & 15 FAQs     |
|    Offline WASM/WebCrypto validator & Gherkin test vectors       |    Public intake portals & anti-capture rules     |
|                                                                  |    (/governance)                                  |
+------------------------------------------------------------------+---------------------------------------------------+
| [BAND 3: RAG-H2-02 — INTERACTIVE 5-LAYER HOURGLASS SCHEMATIC (7 cols) | LAYER INSPECTOR PANEL (5 cols)]              |
| H2: How do the five layers of the Nigeria Stack connect public registries and private apps without centralizing data?|
| Lead (<65 words, RAG-H2-02 direct answer)...                                                                         |
|                                                                  | SELECTED LAYER: [L4] OPEN EXCHANGE & CONSENT      |
|  [L5] SECTORAL OPEN NETWORKS (32 Industries & 14 LGA Modules)    | Protocols: Confluence · ClearAm · MarketLink      |
|       ------------------------------------------------------     |            GivePower · SplitDirect                |
|  [L4] == ACTIVE (aria-selected=true) ==> OPEN EXCHANGE & CONSENT | Normative Specs: NS-RFC-002, 003, 006, 007, 008   |
|       ------------------------------------------------------     | Statutory Limit: Zero shadow DB; <60s revocation; |
|  [L3] BASE REGISTRIES, S.84 EVIDENCE SEALS & LEGAL AST           |                  0 kobo platform escrow.          |
|       ------------------------------------------------------     |                                                   |
|  [L2] STATUTORY FOUNDATION RAILS (NIMC · CAC · NIBSS · NRS)      | [ Open NS-RFC-001 Hourglass Specification -> ]    |
|       ------------------------------------------------------     | [ Open Protocol Integration Guides -> ]           |
|  [L1] OFFLINE EDGE PWA (<35KB), HLC CRDT & USSD (*347*LGA#)      |                                                   |
|                                                                  |                                                   |
|  [<details> Accessible <table> Layer Matrix (scope="col", always DOM/AT & LLM-parser readable without SVG)]          |
+----------------------------------------------------------------------------------------------------------------------+
| [BAND 4: RAG-H2-01 & RAG-H2-03 — FIVE PUBLIC SAFEGUARDS & ANTI-CAPTURE FIREWALL (5 Equal Hairline Columns)]         |
| H2: How does Nigeria Stack guarantee exit rights, open code, public audits, governance, and self-hosting?            |
| Lead (<65 words, RAG-H2-03 direct answer)...                                                                         |
| +--------------------+--------------------+--------------------+--------------------+--------------------+           |
| | 01 / EXIT          | 02 / CODE          | 03 / AUDIT         | 04 / GOVERN        | 05 / FORK          |           |
| | <60s revocation,   | CC0-1.0 specs &    | Daily verifiable   | 6 autonomous WGs   | Self-host any node |           |
| | USSD non-exclusion | Apache-2.0 SDKs    | cryptographic logs | with COI rules     | with zero keys     |           |
| +--------------------+--------------------+--------------------+--------------------+--------------------+           |
| [ Read Full Safeguards & 15 Original FAQs -> (/governance) ]   [ Browse Open GitHub Repositories -> ]                |
+======================================================================================================================+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — 3 cols x 4, 1px top structural border, zero sparse gaps]          |
| STANDARDS & SPECS          | SECTOR & ATLAS DATA        | GOVERNANCE & COMMUNITY     | OPEN SOURCE & CHARTER         |
| - 7 Core Protocol Guides   | - 32-Industry Ledger       | - Institutional Charter    | - GitHub (nigeriastack/*)     |
| - 14 LGA Municipal Modules | - 36 States & FCT Atlas    | - 6 Working Group Portals  | - CC0-1.0 / Apache-2.0 License|
| - 14 Normative Core RFCs   | - 774 LGAs & Area Councils | - 15 Whole-of-Society FAQs | - Accessibility & 5 Languages |
| - Browser Conformance Bed  | - Evidence Sources Ledger  | - Public Proposal Intake   | - Search Registry (/search)   |
+----------------------------------------------------------------------------------------------------------------------+
| [HOMEPAGE-ONLY FOOTER DEMARCATION NOTICE — RESTRICTED EXCLUSIVELY TO `/` FOOTER; NEVER ON ANY OTHER PAGE]            |
| Independent open specification & conformance commons (CC0-1.0) · Not a federal regulator or payment switch [Charter] |
+======================================================================================================================+
```

### 3.2 Tablet (`768 CSS px` — 8-Column Grid)

```text
+========================================================================+
| [<header> CLEAN NAV — ZERO TOP DEMARCATION BAR]                        |
| NIGERIASTACK                                [ Search / ]   [ Menu v ]  |
+========================================================================+
| H1: Open Technical Specifications for Nigeria's Digital Public         |
|     Infrastructure                                                     |
| Lead (40-60 word answer-first brief, max 68ch)...                      |
| +----------------------------------+---------------------------------+ |
| | 32 Industries | 14 Core RFCs     | 36 States + FCT | 774 Councils  | |
| +----------------------------------+---------------------------------+ |
+------------------------------------+-----------------------------------+
| 01 / OPERATIONAL (ENGINEERS)       | 02 / EVALUATE (ARCHITECTS/CIVIC)  |
| -> Protocol Guides (/protocols)    | -> 32-Industry Ledger (/sectors)  |
| -> 14 Normative RFCs (/rfcs)       | -> 36-State & 774-LGA Atlas       |
| -> Browser Conformance             | -> Charter, 6 WGs & 15 FAQs       |
|    (/conformance)                  |    (/governance)                  |
+------------------------------------+-----------------------------------+
| H2: 5-Layer Hourglass (Interactive Accordion Stack — aria-expanded)    |
| [L5] Sectoral Open Networks                                      [+]   |
| [L4] Open Exchange, Consent & Agent Safety (Expanded)            [-]   |
| [L3..L1] Base Registries · Statutory Rails · Offline Edge PWA    [+]   |
| [<details> Programmatic <table> Layer Matrix]                          |
+------------------------------------------------------------------------+
| H2: Five Public Safeguards (2x2 grid + 5th full-width rule bar)        |
+========================================================================+
| FOOTER (2x2 Balanced Grid)                                             |
| HOMEPAGE-ONLY FOOTER DEMARCATION: Independent open specification &     |
| conformance commons (CC0-1.0) · Not a federal regulator... [Charter]   |
+========================================================================+
```

### 3.3 Mobile (`390 CSS px`) & 400% Zoom Reflow (`320 CSS px`)

```text
[390 CSS px — >=44px/48px targets]       [320 CSS px — 400% Zoom Reflow]
+--------------------------------------+ +------------------------------+
| NIGERIASTACK       [Search] [Menu =] | | NIGERIASTACK        [Menu =] |
+--------------------------------------+ | [ Search specs...   (48px) ] |
| H1: Open Technical Specifications    | +------------------------------+
| for Nigeria's Digital Public         | | H1: Open Technical           |
| Infrastructure                       | | Specifications for Nigeria's |
|                                      | | Digital Public Infrastructure|
| Lead paragraph (16px, wraps cleanly) | | Lead wraps at 100% width;    |
| [ 32 Industries ]  [ 14 Core RFCs ]  | | zero fixed px overflow.      |
| [ 36 States+FCT ]  [ 774 Councils ]  | | - 32 Industries · 14 RFCs    |
+--------------------------------------+ | - 36 States+FCT · 774 LGAs   |
| 01 / OPERATIONAL (ENGINEERS)         | +------------------------------+
| > Protocol Guides        (48px row)  | | 01 / ENGINEERS               |
| > 14 Normative RFCs      (48px row)  | | [Protocol Guides ->]  (48px) |
| > Conformance Testbed    (48px row)  | | [14 Normative RFCs ->](48px) |
+--------------------------------------+ | [Conformance Bed ->]  (48px) |
| 02 / EVALUATE (ARCHITECTS & CITIZENS)| | 02 / ARCHITECTS & CITIZENS   |
| > 32-Industry Ledger     (48px row)  | | [32-Industry Ledger->](48px) |
| > 36-State & 774-LGA Atlas (48px)    | | [State & LGA Atlas ->](48px) |
| > Charter, 6 WGs & 15 FAQs (48px)    | | [Charter & 15 FAQs ->](48px) |
+--------------------------------------+ +------------------------------+
| H2: 5-Layer Hourglass (Accordion)    | | H2: 5-Layer Hourglass        |
| H2: Five Public Safeguards (stacked) | | Pure linear <details> list   |
+--------------------------------------+ +------------------------------+
| FOOTER (4 stacked link groups)       | | FOOTER (1-col, 44px rows)    |
| HOMEPAGE-ONLY FOOTER DEMARCATION     | | HOMEPAGE-ONLY DEMARCATION    |
| NOTICE [Charter]                     | | NOTICE [Charter]             |
+--------------------------------------+ +------------------------------+
```

---

## 4. Global Registry Search (`/search`) — 4-Viewport Wireframes

*Note: Per the Homepage-Footer-Only Demarcation Rule, `/search` omits the demarcation notice from both header and footer.*

### 4.1 Desktop (`1440 CSS px`)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — Search Active · ZERO Demarcation Strip]                                              |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Search Registry                                                                 |
| H1: Search Specifications, Industries, States, LGAs & Working Groups                                                 |
|                                                                                                                      |
| <label for="ns-search-q">Search NigeriaStack registry</label>                                                        |
| +------------------------------------------------------------------------------------------+ +---------------------+ |
| | id="ns-search-q" (16px font, >=48px height, placeholder: "Section 84", "IND-18", "Bwari")| | [ Search Registry ] | |
| +------------------------------------------------------------------------------------------+ +---------------------+ |
|                                                                                                                      |
| SCOPE FILTERS (URL-persisted ?scope=): [ All (895) ] [ Industries (32) ] [ Protocols & LGA (22) ] [ RFCs (14) ]      |
|                                        [ Atlas (811) ] [ Governance & WGs (7) ]                                      |
| INTENT FILTER (URL-persisted ?intent=): [ All Intents ] [ Operational / Build & Test ] [ Informational / Audit ]     |
+----------------------------------------------------------------------------------------------------------------------+
| [LEFT RAIL — 3 cols: Refine & Quick Examples]         | [RESULTS STREAM — 9 cols: FTS5 Ranked Results]               |
| Quick Searches:                                       | <p aria-live="polite">Showing 12 matches for "Section 84"</p>|
| - Evidence Act s. 84                                  |                                                              |
| - Direct treasury (SC/CV/343/2024)                    | 1. [PROTOCOL] SureEvidence — Section 84 Verifiable Seals     |
| - Offline clinics & courts                            |    /protocols/sure-evidence · Binds NS-RFC-005               |
| - Roadside levies & market tickets                    |    Snippet: Issue tamper-evident court orders & council...   |
| - Bwari Area Council (FC-AC-02)                       | ------------------------------------------------------------ |
|                                                       | 2. [RFC] NS-RFC-005 — Evidence Act s. 84 Credential Profile  |
| Authority Ranking Order:                              |    /rfcs/NS-RFC-005 · Owned by WG-02                         |
| 1. Normative RFCs                                     |    Snippet: Cryptographic hash, hardware seal & QR payload...|
| 2. Protocol & LGA Guides                              | ------------------------------------------------------------ |
| 3. Industry Profiles & Atlas Records                  | [ZERO-RESULTS RECOVERY STATE]:                               |
| 4. Working Groups & 15 Original FAQs                  | "No records matched '<query>'. Reset filters or browse:"     |
|                                                       | [ Reset Query ] · 32 Industries · 7 Protocols · 14 RFCs      |
+======================================================================================================================+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP ON NON-HOME PAGES]                |
+======================================================================================================================+
```

### 4.2 Tablet (`768px`), Mobile (`390px`) & 400% Zoom Reflow (`320px`)

```text
[768px]                                  [390px & 320px (400% Zoom)]
+------------------------------------+   +------------------------------+
| Home > Search Registry             |   | Home > Search                |
| [ Search input (48px) ] [ Search ] |   | <label> Search Registry      |
| Scope + Intent chips wrap cleanly  |   | [ Search input (48px, 16px) ]|
| [v] Quick example queries drawer   |   | [ Search Registry   (48px) ] |
|------------------------------------|   | Scope: [ Select / Wrap 44px ]|
| aria-live="polite" result count    |   | Intent: [ All / Ops / Info ] |
| Results Stream (full width, 1 col) |   |------------------------------|
| [Reset Filters] / [Browse Hubs]    |   | Results Stream (1 col, 100%) |
| Balanced 2x2 Footer (no Home bar)  |   | Zero horizontal scroll at    |
+------------------------------------+   | 320px; long URNs wrap via    |
                                         | overflow-wrap: anywhere.     |
                                         +------------------------------+
```
