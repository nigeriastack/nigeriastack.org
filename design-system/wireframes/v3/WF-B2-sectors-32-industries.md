# NigeriaStack v3.0 ASCII Wireframes — Batch `WF-B2` (Rev 1.1: 32-Industry Directory `/sectors` & Sector Profile Pattern)

**Batch ID:** `WF-B2` (Phase 1 of 4 · Rev 1.1 Re-Audit)  
**Covered Routes (`33` routes):**
- `/sectors` — 32-Industry Capability Ledger & Interoperability Directory
- `/sectors/{macro-sector}/{IND-01..32}` — All 32 Whole-of-Economy Industry Profile Pages (exemplified below using `IND-18: Climate, Weather & Environmental Data`)

**Replaces Obsolete Artifact:** `wireframes/sectors/index.md` and `wireframes/sectors/*/IND-*/index.md` from `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip`  
**Defects & Unmet Gaps Remediated (Rev 1.1):**
- **Homepage-Footer-Only Demarcation Compliance:** Omits the Homepage-only demarcation notice from header and footer across all `33` `/sectors*` routes.
- **`DEF-03` & `DEF-05`:** Eliminates robotic key-value bullets, raw inline parenthetical paths (`(/protocols/...)`), and hollow `IND-18` `Assessment: Not yet assessed` / `Gap: Unassigned` stubs.
- **Practitioner Rubric Enhancements (`D1`, `D2`, `D5`, `D6`):** Adds Intent-Driven Pathing (Informational Audit vs Operational Protocol/Conformance Execution), 40–60 word Answer-First H2 leads, Quad-Locale Plain-Language Readability (+35% buffer), DOM `<table>`/`<thead>`/`<tbody>`/`<th scope="col">` + `ItemList`/`TechArticle` JSON-LD semantics, and CI/CD automated WCAG 2.2 AA gating (`aria-sort`, `aria-live="polite"` filter announcements, `:focus-visible`).

---

## 1. Structural, Semantic, GEO & Accessibility Contract (`WF-B2` Rev 1.1)

- **Clean Secondary Chrome (`VETO-05`):** Uses the clean Global Header and Balanced 4-Column Footer with ZERO Homepage demarcation banner.
- **Intent-Driven Pathing (`D1`):** Every `/sectors` row and every `IND-01..32` profile separates **Informational Evidence Audit** (statutory stewards, active Nigerian domestic supply, verified HTTPS citations) from **Operational Execution** (clickable step-by-step protocol guides, preloaded `/conformance?preset=...` checks, and `WG-01..06` proposal submission).
- **Domestic Supply First (`D3` / `NS-FAQ-13`):** Every sector profile names existing live Nigerian rails and public institutions first before detailing the missing interoperability link.
- **Ultra-Humanization & Progressive Disclosure (`D2`):** Replaces key-value database dumps with natural `68ch` editorial prose following answer-first 40–60 word H2 intros; internal keys (`IND-18`, `MECH-01..08`, `BB-01..12`, evidence source hashes) stay strictly inside `<details class="ns-tech-drawer">`.
- **DOM Semantic Hierarchy & Schema.org JSON-LD (`D5`):** Logical `H1 -> H2 -> H3` progression inside `<main>` and `<article>`. `/sectors` emits `ItemList` JSON-LD and anchors `RAG-H2-04` and `RAG-H2-05` `<65`-word H2 blocks; each `IND-XX` emits `TechArticle` JSON-LD with verified statutory entity names (`CBN`, `NIBSS`, `NiMet`, `NIHSA`, `NESREA`, `NIMC`, `CAC`).
- **Automated WCAG 2.2 AA CI/CD Gating (`D6`):** Programmatic `<table>` with `<thead>`, `<tbody>`, `<th scope="col">`, `aria-sort` on sortable columns, `aria-live="polite"` announcing filtered row counts on `/sectors`, `>= 44x44px` tap targets (`>= 48px` on mobile controls), `3px` `:focus-visible` outlines, and zero horizontal overflow down to `320px` (400% native zoom) with `+35%` quad-locale wrapping.

---

## 2. Entry, Onward Paths & Return/Recovery Map

| Route | Intent Split | Primary Onward CTAs (Active Semantic `<a>` Links) | Return & Recovery Rule |
| :--- | :--- | :--- | :--- |
| `/sectors` | **Informational:** Filter & compare 32 sectors · **Operational:** Jump into industry workflows | Filter by 8 Macro-Sectors (`?sector=`) or keyword (`?q=`) -> Open any of `32` profiles (`/sectors/{cat}/{IND-XX}`) · Jump to `/protocols` · Jump to `/conformance` | URL query (`?sector=...&q=...&sort=...`) persists across Browser Back/Forward; `aria-live="polite"` announces matched count; `[Reset Filters]` restores all 32 rows. |
| `/sectors/{cat}/{IND-XX}` | **Informational:** Stewards, domestic supply & operational challenge · **Operational:** Clickable protocol & testbed steps | Numbered workflow steps with active `<a>` links -> Protocol Guides (`/protocols/*`), Core RFCs (`/rfcs/NS-RFC-*`), Preloaded Browser Test (`/conformance?preset=...`), Owning WG Sub-Portal (`/governance/wg-xx`) | `<nav aria-label="Breadcrumb"> Home > Industries > {Macro-Sector} > {Industry}` + bottom Previous/Next industry links & `Back to 32-Industry Directory` preserving prior filter query. |

---

## 3. 32-Industry Directory (`/sectors`) — 4-Viewport Wireframes

### 3.1 Desktop (`1440 CSS px`)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — Industries Active · ZERO Demarcation Strip]                                          |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Industries                                                                      |
| H1: Interoperability Standards Across 32 Nigerian Industries                                                         |
| Lead (40-60 word answer-first brief): Select your sector to verify active Nigerian platforms and public stewards,    |
| inspect the documented coordination gap, and launch the open protocol guides and browser conformance tests built to  |
| connect domestic systems without vendor lock-in.                                                                     |
+----------------------------------------------------------------------------------------------------------------------+
| [RAG-H2-05 & RAG-H2-04 EDITORIAL BRIEF — 2 Equal Hairline Columns (6 cols | 6 cols)]                                 |
| H2: How does Nigeria Stack work alongside existing       | H2: What are the eight everyday digital bottlenecks       |
|     Nigerian payment, identity, logistics & health rails?|     slowing down Nigeria's 32 industries?                 |
| Lead (<65 words, RAG-H2-05: NIBSS, Paystack, Moniepoint, | Lead (<65 words, RAG-H2-04: plain-language summary of the |
| Remita, Shipbubble, Termii, Dojah, Helium Health, AFEX)  | 8 friction patterns — technical MECH codes in drawer)     |
|                                                          | [<details class="ns-tech-drawer"> MECH-01..MECH-08 Map]   |
+----------------------------------------------------------+-----------------------------------------------------------+
| [FILTER TOOLBAR — URL-persisted ?sector= & ?q=, <label for="sector-filter-q">, aria-live="polite" result counter]   |
| Macro-Sector (8): [ All (32) ] [ Finance (6) ] [ Identity (2) ] [ Commerce & Logistics (7) ] [ Health/Ed (3) ]       |
| [ Agriculture, Land & Climate (3) ] [ Energy & Addressing (3) ] [ Telecom/Cyber (4) ] [ Justice & Gov (4) ]          |
| [ Search 32 industries (48px height, 16px font)... ]               <span aria-live="polite">Showing 32 of 32</span>  |
+----------------------------------------------------------------------------------------------------------------------+
| [<table aria-label="32-Industry Capability Ledger"> — Programmatic <thead>, <th scope="col" aria-sort="...">]        |
| INDUSTRY & MACRO-SECTOR        | STATUTORY STEWARDS        | DOCUMENTED DOMESTIC SUPPLY   | OPEN PROTOCOLS & ACTION  |
|--------------------------------+---------------------------+------------------------------+--------------------------|
| Payments & Money Movement      | CBN, NIBSS                | NIBSS NIP, Paystack,         | Confluence · SplitDirect |
| Finance, revenue & fiscal      |                           | Moniepoint, Remita           | [ Read Profile -> ]      |
|--------------------------------+---------------------------+------------------------------+--------------------------|
| ... (rows 02..17) ...          |                           |                              |                          |
|--------------------------------+---------------------------+------------------------------+--------------------------|
| Climate, Weather &             | NiMet, NIHSA, NESREA,     | NiMet Seasonal Climate       | Confluence · AgriTrust   |
| Environmental Data             | FMEnv                     | Prediction, NIHSA Flood Maps | [ Read Profile -> ]      |
| Agriculture, land & environment|                           |                              |                          |
|--------------------------------+---------------------------+------------------------------+--------------------------|
| ... (rows 19..32) ...          |                           |                              |                          |
+----------------------------------------------------------------------------------------------------------------------+
| [PROVENANCE & CONTRIBUTION BAND]                                                                                     |
| Evidence baseline: 32 of 32 industries corroborated against 37 primary HTTPS statutory & domestic platform sources.  |
| [ Submit Sector Evidence or Correction via Working Groups -> (/governance) ]                                         |
+======================================================================================================================+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP]                                  |
+======================================================================================================================+
```

### 3.2 Tablet (`768px`), Mobile (`390px`) & 400% Zoom (`320px`) — `/sectors`

```text
[768 CSS px]                                     [390 CSS px & 320 CSS px (400% Zoom)]
+--------------------------------------------+   +------------------------------+
| Home > Industries                          |   | Home > Industries            |
| H1: Interoperability Standards Across 32   |   | H1: Interoperability Across  |
|     Nigerian Industries                    |   |     32 Nigerian Industries   |
| [RAG-H2-05 Block]  /  [RAG-H2-04 Block]    |   | Lead (100% width, wraps)     |
|--------------------------------------------|   | [v] Existing Platforms Brief |
| <label> Macro-Sector: [ All (32) v (48px)] |   | [v] 8 Bottlenecks Summary    |
| <label> Filter: [ Keyword... (48px, 16px)] |   |------------------------------|
| aria-live="polite": Showing 32 of 32       |   | Macro-Sector: [ All (32) v ] |
|--------------------------------------------|   | [ Filter industries (48px) ] |
| 2-Col Compact Industry Ledger Cards:       |   | aria-live: Showing 32 of 32  |
| +--------------------+-------------------+ |   |------------------------------|
| | Payments & Money   | Climate, Weather  | |   | Stacked Semantic <dl> Rows:  |
| | Stewards: CBN..    | Stewards: NiMet.. | |   | +--------------------------+ |
| | Supply: NIBSS..    | Supply: NiMet..   | |   | | Climate, Weather &       | |
| | [ Read Profile -> ]| [ Read Profile ->]| |   | | Environmental Data       | |
| +--------------------+-------------------+ |   | | Stewards: NiMet, NIHSA   | |
|                                            |   | | Protocols: Confluence,   | |
|                                            |   | |   AgriTrust              | |
|                                            |   | | [ Read Industry -> (48px)| |
|                                            |   | +--------------------------+ |
+--------------------------------------------+   +------------------------------+
```

---

## 4. Sector Profile Pattern (`/sectors/{macro-sector}/{IND-01..32}`) — Exemplar: `IND-18`

### 4.1 Desktop (`1440 CSS px` — 8-Col Editorial Narrative + 4-Col Operational Action Rail)

```text
+======================================================================================================================+
| [<header> CLEAN GLOBAL HEADER — Industries Active · ZERO Demarcation Strip]                                          |
+======================================================================================================================+
| <nav aria-label="Breadcrumb"> Home > Industries > Agriculture, land & environment > Climate, Weather & Env Data      |
|                                                                                                                      |
| H1: Climate, Weather and Environmental Data                                                                          |
| Sub-label: Agriculture, land and environment · Evidence Status: [Corroborated Regulatory Baseline]                   |
+----------------------------------------------------------------------+-----------------------------------------------+
| [<article> EDITORIAL COLUMN — 8 cols, max 68ch reading measure]      | [<aside> OPERATIONAL ACTION RAIL — 4 cols]    |
|                                                                      |                                               |
| H2: The Operational Challenge in Nigeria                             | BOUND OPEN PROTOCOLS                          |
| Answer-first 40-60 word paragraph (zero robotic key-value dumps):    | -> Confluence Async Transport                 |
| Farmers, state emergency offices, and parametric crop insurers rely  |    [ Open Integration Guide -> ]              |
| on NiMet seasonal rainfall forecasts and NIHSA river flood alerts,   | -> AgriTrust Farm & Weather Proofs            |
| yet static PDF bulletins prevent automated claim payouts and         |    [ Read NS-RFC-012 Spec -> ]                |
| verifiable early warnings across rural Local Government Areas.       | -> SureEvidence Section 84 Seals              |
|                                                                      |    [ Open Evidence Guide -> ]                 |
| H2: Public Stewards & Active Domestic Platforms                      |                                               |
| <table aria-label="Climate sector stewards and domestic services">   | OPERATIONAL VERIFICATION & CONTRIBUTION       |
| | <th scope="col">Public Stewards</th> | <th scope="col">Services</th>| [ Run Preloaded Browser Test -> ]            |
| +--------------------------------------+-----------------------------+|   (/conformance?preset=confluence)           |
| | Nigerian Meteorological Agency       | NiMet Seasonal Climate      || [ Open WG-04 Working Group Portal -> ]       |
| | (NiMet), NIHSA, NESREA, Federal      | Prediction (SCP), NIHSA     ||   (/governance/wg-04)                        |
| | Ministry of Environment (FMEnv)      | Annual Flood Outlook, AFEX  ||                                              |
| |                                      | agro-weather feeds [1..3]   || STATUTORY BOUNDARY NOTICE                    |
| +--------------------------------------+-----------------------------+| NigeriaStack defines open telemetry and proof|
|                                                                      | schemas only. NiMet and NIHSA remain the sole |
| H2: Step-by-Step Interoperable Workflow (Active Semantic Links)      | authoritative forecast publishers.            |
| 1. Subscribe to signed weather and flood advisories using the        |                                               |
|    <a href="/protocols/confluence-gateway">Confluence Async Guide</a>|                                               |
| 2. Bind farm boundaries and payout thresholds with the               |                                               |
|    <a href="/rfcs/NS-RFC-012">AgriTrust Specification</a>.           |                                               |
| 3. Seal official disaster bulletins for insurance or court reliance  |                                               |
|    using <a href="/protocols/sure-evidence">SureEvidence</a>.        |                                               |
| 4. Test sample signed payloads offline in the                        |                                               |
|    <a href="/conformance?preset=confluence">Browser Testbed</a>.     |                                               |
| 5. Propose extensions or submit evidence through                     |                                               |
|    <a href="/governance/wg-04">Working Group 04 Portal</a>.          |                                               |
|                                                                      |                                               |
| [<details class="ns-tech-drawer"> Technical Diagnostics & Provenance]|                                               |
|     Industry Code: IND-18 · Failure Mechanisms: MECH-02, MECH-03     |                                               |
|     Building Blocks: BB-03, BB-10 · Verified HTTPS Citations [1..3]  |                                               |
+----------------------------------------------------------------------+-----------------------------------------------+
| [BOTTOM CONTINUITY BAR]  <- Previous: Land & Property Titles (IND-17) | [ Back to 32 Industries ] | Next: Healthcare |
+======================================================================================================================+
| [<footer> BALANCED 4-COLUMN ARCHITECTURAL FOOTER — ZERO HOMEPAGE DEMARCATION STRIP]                                  |
+======================================================================================================================+
```

### 4.2 Tablet (`768px`), Mobile (`390px`) & 400% Zoom (`320px`) — Sector Profile

```text
[768 CSS px]                                     [390 CSS px & 320 CSS px (400% Zoom)]
+--------------------------------------------+   +------------------------------+
| Home > Industries > Ag, land & env         |   | <- Back to 32 Industries     |
| H1: Climate, Weather & Environmental Data  |   | H1: Climate, Weather and     |
| Badge: [Corroborated Regulatory Baseline]  |   |     Environmental Data       |
|--------------------------------------------|   | [Corroborated Baseline]      |
| Quick Action Strip (2-col, 48px targets):  |   |------------------------------|
| [ Open Confluence Guide ] [ Run Testbed ]  |   | H2: Operational Challenge    |
|--------------------------------------------|   | Answer-first 16px prose      |
| H2: The Operational Challenge in Nigeria   |   | H2: Public Stewards & Rails  |
| H2: Public Stewards & Domestic Platforms   |   | Stacked semantic <dl> list   |
| (Clean 2-col programmatic <table>)         |   | (zero horizontal overflow    |
| H2: Step-by-Step Interoperable Workflow    |   |  at 320px @ 400% zoom)       |
| (Numbered steps with active <a> links)     |   | H2: Step-by-Step Workflow    |
| H2: Statutory Boundary & WG-04 Handoff     |   | 1..5 numbered steps, >=44px  |
| [<details class="ns-tech-drawer">]         |   | link spacing                 |
| [<- IND-17] [All 32] [IND-19 ->]           |   | [ Run Preloaded Test (48px)] |
| Balanced 2x2 Footer (no Home bar)          |   | [ Open WG-04 Portal  (48px)] |
+--------------------------------------------+   +------------------------------+
```
