# NigeriaStack v3.0 ASCII Wireframes — Batch `WF-B1` (Global Chrome, Homepage `/` & Search `/search`)

**Batch ID:** `WF-B1` (Phase 1 of 4)  
**Covered Routes (`2` core pages + global chrome shared across all `895` routes):**
- Global Chrome (Non-Impersonation Strip, Navigation Shell, Breadcrumbs, Balanced 4-Column Footer)
- `/` — Homepage (Sovereign DPI Blueprint & Role-Based Entry)
- `/search` — Global Registry & FTS5 Specification Search

**Replaces Obsolete Artifact:** `wireframes/index.md` and `wireframes/search/index.md` from `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip`  
**Defects Remediated:** `DEF-01` (eliminates stacked green-outline button column and double-escaped `&amp;` CTA labels), `DEF-05` (replaces minimal stub header with full role-based task IA), `DEF-07` (replaces sparse 2-column footer with a balanced 4-column Swiss-blueprint footer).

---

## 1. Structural & Accessibility Contract (`WF-B1`)

- **Grid System:** 12-column Swiss architectural hairline grid (`max-width: 1440px`, `1px` structural dividers via `--ns-border-hairline`, `68ch` reading measure cap).
- **Zero SaaS Chrome (`VETO-01`):** No `Sign In`, `Sign Up`, `Request API Key`, `Pricing`, or `Book a Demo` buttons anywhere in header, body, or footer; zero cross-domain links to commercial portals.
- **Keyboard & Focus Order:** `1. Skip to main content` -> `2. Non-impersonation charter link` -> `3. Primary nav (6 links + Search)` -> `4. Main H1 & Role Tracks` -> `5. Interactive Hourglass / Search Results` -> `6. 4-Column Footer`. Focus indicator is `3px solid var(--ns-border-focus)` with `2px` offset.
- **Touch & Zoom Reflow:** Every interactive element meets `>= 44px x 44px` minimum hit target (`WCAG 2.2 SC 2.5.8`); zero horizontal overflow (`scrollWidth <= clientWidth`) at `1440px`, `768px`, `390px`, and `320px` (400% zoom).
- **Quad-Locale Expansion (+35%):** All nav labels, button captions, badge pills, and footer headers wrap cleanly to 2 lines without clipping when translated into Hausa, Yoruba, Igbo, or Nigerian Pidgin.
- **Bound RAG/AEO H2 Targets on `/`:** `RAG-H2-01` (Independence & Firewall), `RAG-H2-02` (5-Layer Hourglass without Central Databases), `RAG-H2-03` (Five Public Safeguards).

---

## 2. Entry, Onward Paths & Return/Recovery Map

| Route | Entry Path | Primary Onward CTAs (Active Semantic Links) | Return & Recovery Rule |
| :--- | :--- | :--- | :--- |
| `/` | Direct root load, shared link, brand wordmark from any child route | **Track A (Engineers):** `/protocols`, `/rfcs`, `/conformance` · **Track B (Architects/Regulators/Citizens):** `/sectors`, `/atlas`, `/governance` · **Architecture:** `/rfcs/NS-RFC-001` · **Safeguards:** `/governance#safeguards` | Brand wordmark always returns to `/`. No dead-end modal traps. |
| `/search` | Header Search (`⌘K` / `/`), deep link `/search?q=...&scope=...` | Direct jumps to matched `/sectors/*`, `/protocols/*`, `/rfcs/*`, `/atlas/*`, `/governance/wg-*`, `/governance#faq-*` | Query string (`q`, `scope`, `page`) persisted in URL; Browser Back restores exact filter state and scroll position; zero-result state shows 6 curated collection jump links + query reset button. |

---

## 3. Global Chrome & Homepage (`/`) — 4-Viewport Wireframes

### 3.1 Desktop (`1440 CSS px` — 12-Column Swiss Blueprint Grid)

```text
+======================================================================================================================+
| [SOVEREIGN DEMARCATION STRIP — Full Width, 36px min-height, 1px bottom hairline]                                     |
| Independent open specification & conformance commons (CC0-1.0) · Not a federal regulator or payment switch  [Charter]|
+======================================================================================================================+
| [PRIMARY HEADER — 64px height, 1px bottom structural rule]                                                           |
| NIGERIASTACK          Industries   Protocols   RFCs   Conformance   Atlas   Governance       [ Search specs...  / ]  |
+======================================================================================================================+
| [BAND 1: HERO & FACTUAL LEDGER — 8 cols Editorial Lead | 4 cols Factual Scope Rail]                                  |
|                                                                  | SCOPE LEDGER (VERIFIED BASELINE)                  |
| H1: Open Technical Specifications for Nigeria's                  | +-----------------------------------------------+ |
|     Digital Public Infrastructure                                | | 32 Industries       | 14 Core Normative RFCs  | |
|                                                                  | +---------------------+-------------------------+ |
| Lead (Podmajersky 4-step): Connect Nigerian payment switches,    | | 36 States + FCT     | 774 LGAs & Area Councils| |
| court registries, health clinics, and local councils without     | +---------------------+-------------------------+ |
| handing master databases to a central vendor. Free public-domain | | 6 Working Groups    | 0 Paywalls / 0 Escrow   | |
| standards (CC0-1.0) with offline verification in your browser.   | +-----------------------------------------------+ |
|                                                                  | Stewardship: Independent Commons (DIGITECO)       |
+------------------------------------------------------------------+---------------------------------------------------+
| [BAND 2: DUAL ROLE-BASED ENTRY TRACKS — 6 cols Engineers | 6 cols Architects, Regulators & Citizens]                 |
| 01 / IMPLEMENTERS & ENGINEERS                                    | 02 / ARCHITECTS, REGULATORS & CITIZENS            |
| Build, sign, retry, and test compliant integrations.             | Audit gaps, state coverage, and public rules.     |
|                                                                  |                                                   |
| -> Read Plain-Language Protocol Guides        (/protocols)       | -> Inspect 32-Industry Capability Ledger (/sectors)|
|    SureEvidence, ClearAm, Confluence, KioskBase, 14 LGA Modules  |    Domestic platforms, bottlenecks, RFC bindings  |
| -> Inspect 14 Normative RFCs & Schemas        (/rfcs)            | -> Explore 36-State & 774-LGA Atlas      (/atlas) |
|    Split-pane RFC 2119 prose + OpenAPI 3.1.1 & JSON Schema       |    Honest readiness evidence, zero fake rankings  |
| -> Run Free Browser Conformance Checks        (/conformance)     | -> Review Charter, 6 Working Groups & 15 FAQs     |
|    Offline WASM/SHA-256 validator & Gherkin test vectors         |    Public intake portals & anti-capture rules     |
|                                                                  |    (/governance)                                  |
+------------------------------------------------------------------+---------------------------------------------------+
| [BAND 3: RAG-H2-02 — INTERACTIVE 5-LAYER HOURGLASS SCHEMATIC (7 cols) | LAYER INSPECTOR PANEL (5 cols)]              |
| H2: How do the five layers of the Nigeria Stack connect public registries and private apps without centralizing data?|
| Lead (<65 words, RAG-H2-02 direct answer)...                                                                         |
|                                                                  | SELECTED LAYER: [L4] OPEN EXCHANGE & CONSENT      |
|  [L5] SECTORAL OPEN NETWORKS (32 Industries & 14 LGA Modules)    | Protocols: Confluence · ClearAm · MarketLink      |
|       ------------------------------------------------------     |            GivePower · SplitDirect                |
|  [L4] == ACTIVE ==> OPEN EXCHANGE, CONSENT & AGENT SAFETY        | Normative Specs: NS-RFC-002, 003, 006, 007, 008   |
|       ------------------------------------------------------     | Statutory Limit: Zero shadow DB; <60s revocation; |
|  [L3] BASE REGISTRIES, S.84 EVIDENCE SEALS & LEGAL AST           |                  0 kobo platform escrow.          |
|       ------------------------------------------------------     |                                                   |
|  [L2] STATUTORY FOUNDATION RAILS (NIMC · CAC · NIBSS · NRS)      | [ Open NS-RFC-001 Hourglass Specification -> ]    |
|       ------------------------------------------------------     | [ Open Protocol Integration Guides -> ]           |
|  [L1] OFFLINE EDGE PWA (<35KB), HLC CRDT & USSD (*347*LGA#)      |                                                   |
|                                                                  |                                                   |
|  [v] View Accessible Tabular Layer Matrix (always keyboard/SR reachable without SVG dependency)                      |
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
| [BALANCED 4-COLUMN ARCHITECTURAL FOOTER — 3 cols x 4, 1px top structural border, zero sparse gaps]                   |
| STANDARDS & SPECS          | SECTOR & ATLAS DATA        | GOVERNANCE & COMMUNITY     | OPEN SOURCE & CHARTER         |
| - 7 Core Protocol Guides   | - 32-Industry Ledger       | - Institutional Charter    | - GitHub (nigeriastack/*)     |
| - 14 LGA Municipal Modules | - 36 States & FCT Atlas    | - 6 Working Group Portals  | - CC0-1.0 / Apache-2.0 License|
| - 14 Normative Core RFCs   | - 774 LGAs & Area Councils | - 15 Whole-of-Society FAQs | - Non-Impersonation Policy    |
| - Browser Conformance Bed  | - Evidence Sources Ledger  | - Public Proposal Intake   | - Accessibility & 5 Languages |
+----------------------------------------------------------------------------------------------------------------------+
| NigeriaStack.org (v3.0) · Independent Open Technical Commons attributed to DIGITECO (digiteco.org) · Zero Tracking   |
+======================================================================================================================+
```

### 3.2 Tablet (`768 CSS px` — 8-Column Grid)

```text
+========================================================================+
| Independent open specification commons (CC0-1.0) · Not a regulator     |
+========================================================================+
| NIGERIASTACK                                [ Search / ]   [ Menu v ]  |
+========================================================================+
| H1: Open Technical Specifications for Nigeria's Digital Public         |
|     Infrastructure                                                     |
| Lead (4-step civic summary, max 68ch)...                               |
| +----------------------------------+---------------------------------+ |
| | 32 Industries | 14 Core RFCs     | 36 States + FCT | 774 Councils  | |
| +----------------------------------+---------------------------------+ |
+------------------------------------+-----------------------------------+
| 01 / IMPLEMENTERS & ENGINEERS      | 02 / ARCHITECTS, REGULATORS &     |
| -> Protocol Guides (/protocols)    |      CITIZENS                     |
| -> 14 Normative RFCs (/rfcs)       | -> 32-Industry Ledger (/sectors)  |
| -> Browser Conformance             | -> 36-State & 774-LGA Atlas       |
|    (/conformance)                  | -> Charter, 6 WGs & 15 FAQs       |
+------------------------------------+-----------------------------------+
| H2: 5-Layer Hourglass (Interactive Accordion Stack — 1 col full width) |
| [L5] Sectoral Open Networks                                      [+]   |
| [L4] Open Exchange, Consent & Agent Safety (Expanded)            [-]   |
|      Protocols, RFC links, Statutory limit, CTA -> NS-RFC-001          |
| [L3] Base Registries, s.84 Evidence Seals & Legal AST            [+]   |
| [L2] Statutory Foundation Rails (NIMC · CAC · NIBSS · NRS)       [+]   |
| [L1] Offline Edge PWA (<35KB) & USSD (*347*LGA#)                 [+]   |
+------------------------------------------------------------------------+
| H2: Five Public Safeguards (2-col grid + 5th full-width rule bar)      |
| [ 01 EXIT ] [ 02 CODE ] / [ 03 AUDIT ] [ 04 GOVERN ] / [ 05 FORK ]     |
+========================================================================+
| FOOTER (2x2 Balanced Grid — 4 columns collapse cleanly to 2x2)         |
| STANDARDS & SPECS               | SECTOR & ATLAS DATA                  |
| GOVERNANCE & COMMUNITY          | OPEN SOURCE & CHARTER                |
+========================================================================+
```

### 3.3 Mobile (`390 CSS px` — Single-Column Flow, `>= 44px` Touch Targets)

```text
+--------------------------------------+
| Independent DPI Commons · Not a Govt |
| Agency [Charter]                     |
+--------------------------------------+
| NIGERIASTACK       [Search] [Menu =] |
+--------------------------------------+
| H1: Open Technical Specifications    |
| for Nigeria's Digital Public         |
| Infrastructure                       |
|                                      |
| Lead paragraph (16px Public Sans,    |
| 1.55 line height)...                 |
|                                      |
| [ 32 Industries ]  [ 14 Core RFCs ]  |
| [ 36 States+FCT ]  [ 774 Councils ]  |
+--------------------------------------+
| 01 / IMPLEMENTERS & ENGINEERS        |
| > Protocol Guides        (/protocols)|
| > 14 Normative RFCs          (/rfcs) |
| > Conformance Testbed (/conformance) |
+--------------------------------------+
| 02 / ARCHITECTS, REGULATORS &        |
|      CITIZENS                        |
| > 32-Industry Ledger      (/sectors) |
| > 36-State & 774-LGA Atlas  (/atlas) |
| > Charter, 6 WGs & 15 FAQs           |
|                        (/governance) |
+--------------------------------------+
| H2: 5-Layer Hourglass (Accordion)    |
| [v] L5..L1 expandable rows (48px ea) |
+--------------------------------------+
| H2: Five Public Safeguards           |
| 01 Exit · 02 Code · 03 Audit ·       |
| 04 Govern · 05 Fork (stacked rules)  |
+--------------------------------------+
| FOOTER (4 stacked collapsible groups |
| or clean 1-col list, 44px link rows) |
+--------------------------------------+
```

### 3.4 Reflow & 400% Zoom (`320 CSS px` — Zero Horizontal Overflow)

```text
+------------------------------+
| Independent DPI Commons      |
| Not a government agency      |
+------------------------------+
| NIGERIASTACK        [Menu =] |
| [ Search specifications... ] |
+------------------------------+
| H1: Open Technical           |
| Specifications for Nigeria's |
| Digital Public Infrastructure|
|                              |
| Lead text wraps cleanly at   |
| 100% width; zero fixed px    |
| widths; zero horizontal bar. |
|                              |
| - 32 Industries              |
| - 14 Normative Core RFCs     |
| - 36 States, FCT & 774 LGAs  |
| - 6 Working Groups           |
+------------------------------+
| 01 / ENGINEERS               |
| [Protocol Guides ->]   (48px)|
| [14 Normative RFCs ->] (48px)|
| [Conformance Bed ->]   (48px)|
+------------------------------+
| 02 / ARCHITECTS & CITIZENS   |
| [32-Industry Ledger->](48px) |
| [State & LGA Atlas ->](48px) |
| [Charter & 15 FAQs ->](48px) |
+------------------------------+
| H2: 5-Layer Hourglass        |
| Pure linear details/summary  |
| list (no SVG overflow).      |
+------------------------------+
| FOOTER (Single column, 44px  |
| vertical tap spacing)        |
+------------------------------+
```

---

## 4. Global Registry Search (`/search`) — 4-Viewport Wireframes

### 4.1 Desktop (`1440 CSS px`)

```text
+======================================================================================================================+
| [GLOBAL CHROME: Non-Impersonation Strip + Primary Header (Search Active)]                                            |
+======================================================================================================================+
| Breadcrumb: Home > Search Registry                                                                                   |
| H1: Search Specifications, Industries, States, LGAs & Working Groups                                                 |
|                                                                                                                      |
| +------------------------------------------------------------------------------------------+ +---------------------+ |
| | Search by keyword, RFC ID, industry code, state, or LGA (e.g. "Section 84", "IND-18")    | | [ Search Registry ] | |
| +------------------------------------------------------------------------------------------+ +---------------------+ |
|                                                                                                                      |
| SCOPE FILTERS: [ All (895) ]  [ Industries (32) ]  [ Protocols & LGA (22) ]  [ RFCs (14) ]  [ Atlas (811) ] [ WGs ]  |
+----------------------------------------------------------------------------------------------------------------------+
| [LEFT RAIL — 3 cols: Refine & Quick Examples]         | [RESULTS STREAM — 9 cols: FTS5 Ranked Results]               |
| Quick Searches:                                       | Showing 12 matches for "Section 84" (sorted by authority)    |
| - Evidence Act s. 84                                  |                                                              |
| - Direct treasury (SC/CV/343/2024)                    | 1. [PROTOCOL] SureEvidence — Section 84 Verifiable Seals     |
| - Offline clinics & courts                            |    /protocols/sure-evidence · Binds NS-RFC-005               |
| - Roadside levies & market tickets                    |    Snippet: Issue tamper-evident court orders & council...   |
| - Bwari Area Council (FC-AC-02)                       | ------------------------------------------------------------ |
|                                                       | 2. [RFC] NS-RFC-005 — Evidence Act s. 84 Credential Profile  |
| Result Authority Order:                               |    /rfcs/NS-RFC-005 · Owned by WG-02                         |
| 1. Normative RFCs                                     |    Snippet: Cryptographic hash, hardware seal & QR payload...|
| 2. Protocol & LGA Guides                              | ------------------------------------------------------------ |
| 3. Industry Profiles & Atlas Records                  | [EMPTY / NO-RESULTS RECOVERY STATE]:                         |
| 4. Working Groups & 15 FAQs                           | "No records matched '<query>'. Reset filters or browse:"     |
|                                                       | -> 32 Industries · 7 Protocols · 14 RFCs · 774 LGAs · 6 WGs  |
+======================================================================================================================+
| [BALANCED 4-COLUMN ARCHITECTURAL FOOTER]                                                                             |
+======================================================================================================================+
```

### 4.2 Tablet (`768px`), Mobile (`390px`) & 400% Zoom Reflow (`320px`)

```text
[768px]                                  [390px & 320px]
+------------------------------------+   +------------------------------+
| Home > Search Registry             |   | Home > Search                |
| [ Search input... ] [ Search ]     |   | [ Search input...          ] |
| Scope chips wrap cleanly (2 rows)  |   | [ Search Registry   (48px) ] |
| [v] Quick example queries drawer   |   | Scope: [Select / Wrapping    |
|------------------------------------|   |         filter chips (44px)] |
| Results Stream (full width, 1 col) |   |------------------------------|
| 1. [TYPE] Title                    |   | Results Stream (1 col, 100%) |
|    Snippet + Canonical route badge |   | Zero horizontal scroll at    |
| 2. [TYPE] Title                    |   | 320px; long URNs wrap via    |
| [Reset Filters] / [Browse Hubs]    |   | overflow-wrap: anywhere.     |
+------------------------------------+   +------------------------------+
```
