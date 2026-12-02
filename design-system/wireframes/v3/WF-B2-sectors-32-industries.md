# NigeriaStack v3.0 ASCII Wireframes — Batch `WF-B2` (32-Industry Directory `/sectors` & Sector Profile Pattern)

**Batch ID:** `WF-B2` (Phase 1 of 4)  
**Covered Routes (`33` routes):**
- `/sectors` — 32-Industry Capability Ledger & Interoperability Directory
- `/sectors/{macro-sector}/{IND-01..32}` — All 32 Whole-of-Economy Industry Profile Pages (exemplified below using `IND-18: Climate, Weather & Environmental Data`)

**Replaces Obsolete Artifact:** `wireframes/sectors/index.md` and `wireframes/sectors/*/IND-*/index.md` from `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip`  
**Defects Remediated:** `DEF-03` (eliminates robotic key-value bullets and literal inline route paths `(/protocols/...)`), `DEF-05` (eliminates obsolete `Assessment: Not yet assessed` / `Gap: Unassigned` stub on `IND-18` and all 31 sibling industries).

---

## 1. Structural & Accessibility Contract (`WF-B2`)

- **Domestic Supply First (`NS-FAQ-13`):** Every sector view acknowledges active Nigerian platforms and statutory agencies *before* describing the missing interoperability link.
- **No Raw Paths in Prose (`VETO-02`):** Protocol guides, RFC specs, Conformance presets, and Working Group portals render strictly as structured, accessible links (`<a>`) with descriptive labels and `>= 44px` hit height.
- **Progressive Disclosure for Internal Codes:** `IND-XX`, `MECH-01..08`, `BB-01..12`, and evidence source hashes sit inside a collapsed `<details class="ns-tech-drawer">` block so civic readers see clear plain English while engineers can expand machine identifiers in one click.
- **Bound RAG/AEO H2 Targets on `/sectors`:** `RAG-H2-04` (8 everyday bottlenecks across 32 industries) and `RAG-H2-05` (working alongside existing Nigerian platforms).
- **Quad-Locale Expansion (+35%):** Macro-sector filter tabs wrap cleanly into rows or convert to a native `<select>` at `<= 390px`; comparison tables transform into stacked semantic description rows at `<= 768px` with zero horizontal scroll at `320px`.

---

## 2. Entry, Onward Paths & Return/Recovery Map

| Route | Entry Path | Primary Onward CTAs (Active Semantic Links) | Return & Recovery Rule |
| :--- | :--- | :--- | :--- |
| `/sectors` | Primary nav `Industries`, Homepage Track B, Search | Filter by 8 Macro-Sectors -> Open any of `32` profiles (`/sectors/{cat}/{IND-XX}`) · Jump to `/protocols` · Jump to `/conformance` | Active macro-sector filter and keyword filter persist in URL query (`?sector=...&q=...`) so Browser Back from `IND-18` returns to the exact filtered slice. |
| `/sectors/{cat}/{IND-XX}` | `/sectors` ledger row, Search, shared deep link | Step-by-step clickable userflow links -> Bound Protocol Guide(s) (`/protocols/*`), Bound Core RFC(s) (`/rfcs/NS-RFC-*`), Preloaded Browser Test (`/conformance?preset=...`), Owning Working Group Sub-Portal (`/governance/wg-xx`) | Breadcrumb (`Home > Industries > {Macro-Sector} > {Industry Name}`) plus bottom `Back to 32-Industry Directory` link preserving prior filter state. |

---

## 3. 32-Industry Directory (`/sectors`) — 4-Viewport Wireframes

### 3.1 Desktop (`1440 CSS px`)

```text
+======================================================================================================================+
| [GLOBAL CHROME: Sovereign Demarcation Strip + Primary Header (Industries Active)]                                    |
+======================================================================================================================+
| Breadcrumb: Home > Industries                                                                                        |
| H1: Interoperability Standards Across 32 Nigerian Industries                                                         |
| Lead (Podmajersky 4-step): Find your sector, review active Nigerian platforms and public registries, inspect the     |
| documented coordination bottleneck, and open the open protocol and conformance tests built to close it.              |
+----------------------------------------------------------------------------------------------------------------------+
| [RAG-H2-05 & RAG-H2-04 EDITORIAL BRIEF — 2 Equal Hairline Columns (6 cols | 6 cols)]                                 |
| H2: How does Nigeria Stack work alongside existing       | H2: What are the eight everyday digital bottlenecks       |
|     Nigerian payment, identity, logistics & health rails?|     slowing down Nigeria's 32 industries?                 |
| Lead (<65 words, RAG-H2-05: NIBSS, Paystack, Moniepoint, | Lead (<65 words, RAG-H2-04: plain-language summary of the |
| Remita, Shipbubble, Termii, Dojah, Helium Health, AFEX)  | 8 friction patterns — technical MECH codes in drawer)     |
|                                                          | [v] Technical Diagnostic Mapping (MECH-01..MECH-08)       |
+----------------------------------------------------------+-----------------------------------------------------------+
| [FILTER BAR — Sticky hairline toolbar]                                                                               |
| Filter by Macro-Sector (8): [ All (32) ] [ Finance (6) ] [ Identity (2) ] [ Commerce & Logistics (7) ]               |
| [ Health, Ed & Creative (3) ] [ Agriculture, Land & Climate (3) ] [ Energy & Addressing (3) ] [ Telecom/Cyber (4) ]  |
| [ Justice & Digital Governance (4) ]                                     [ Search 32 industries...               ]   |
+----------------------------------------------------------------------------------------------------------------------+
| [32-INDUSTRY CAPABILITY LEDGER — Dense Swiss Architectural Table (1px horizontal rules, tabular indices)]            |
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
| [METHODOLOGY & PROVENANCE FOOTER BAND]                                                                               |
| Evidence baseline: 32 of 32 industries corroborated against 37 primary HTTPS statutory & platform sources.             |
| [ Submit Sector Evidence or Correction via Working Groups -> (/governance) ]                                         |
+======================================================================================================================+
| [BALANCED 4-COLUMN ARCHITECTURAL FOOTER]                                                                             |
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
| Macro-Sector Filter: [ Select Dropdown v ] |   | [v] 8 Bottlenecks Summary    |
| [ Filter by industry keyword...          ] |   |------------------------------|
|--------------------------------------------|   | Macro-Sector: [ All (32) v ] |
| 2-Col Compact Industry Ledger Cards:       |   | [ Filter industries...     ] |
| +--------------------+-------------------+ |   |------------------------------|
| | Payments & Money   | Climate, Weather  | |   | Stacked Editorial Rows:      |
| | Stewards: CBN..    | Stewards: NiMet.. | |   | +--------------------------+ |
| | Supply: NIBSS..    | Supply: NiMet..   | |   | | Climate, Weather &       | |
| | [ Read Profile -> ]| [ Read Profile ->]| |   | | Environmental Data       | |
| +--------------------+-------------------+ |   | | Stewards: NiMet, NIHSA   | |
|                                            |   | | Protocols: Confluence,   | |
|                                            |   | |   AgriTrust              | |
|                                            |   | | [ Read Industry Brief ->]| |
|                                            |   | +--------------------------+ |
+--------------------------------------------+   +------------------------------+
```

---

## 4. Sector Profile Pattern (`/sectors/{macro-sector}/{IND-01..32}`) — Exemplar: `IND-18`

### 4.1 Desktop (`1440 CSS px` — 8-Col Editorial Narrative + 4-Col Structured Action Rail)

```text
+======================================================================================================================+
| [GLOBAL CHROME: Sovereign Demarcation Strip + Primary Header (Industries Active)]                                    |
+======================================================================================================================+
| Breadcrumb: Home > Industries > Agriculture, land & environment > Climate, Weather and Environmental Data            |
|                                                                                                                      |
| H1: Climate, Weather and Environmental Data                                                                          |
| Sub-label: Agriculture, land and environment · Evidence Status: [Corroborated Regulatory Baseline]                   |
+----------------------------------------------------------------------+-----------------------------------------------+
| [MAIN EDITORIAL COLUMN — 8 cols, max 68ch reading measure]           | [ACTION & PROTOCOL RAIL — 4 cols, sticky]     |
|                                                                      |                                               |
| H2: The Operational Challenge in Nigeria                             | BOUND OPEN PROTOCOLS                          |
| Narrative paragraph (zero robotic key-value dumps): Explain how      | -> Confluence Async Transport                 |
| farmers, state emergency agencies, and parametric crop insurers      |    [ Open Integration Guide -> ]              |
| depend on NiMet seasonal rainfall forecasts and NIHSA flood alerts,  | -> AgriTrust Farm & Weather Proofs            |
| yet non-standard PDF bulletins prevent automated payout triggers     |    [ Read NS-RFC-012 Spec -> ]                |
| and verifiable disaster advisories across rural LGAs.                | -> SureEvidence Section 84 Seals              |
|                                                                      |    [ Open Evidence Guide -> ]                 |
| H2: Public Stewards & Active Domestic Platforms                      |                                               |
| +-------------------------------+----------------------------------+ | VERIFY & CONTRIBUTE                           |
| | Statutory Public Stewards     | Active Domestic Services & Rails | | [ Run Preloaded Browser Test -> ]             |
| +-------------------------------+----------------------------------+ |   (/conformance?preset=confluence)            |
| | Nigerian Meteorological       | NiMet Seasonal Climate Prediction| | [ Open WG-04 Working Group Portal -> ]        |
| | Agency (NiMet), NIHSA,        | (SCP), NIHSA Annual Flood        | |   (/governance/wg-04)                         |
| | NESREA, Federal Ministry of   | Outlook, AFEX agro-weather feeds | |                                               |
| | Environment (FMEnv)           | (3 primary HTTPS citations)      | | STATUTORY BOUNDARY NOTICE                     |
| +-------------------------------+----------------------------------+ | NigeriaStack publishes open telemetry and     |
|                                                                      | proof schemas. NiMet and NIHSA remain the     |
| H2: Step-by-Step Interoperable Workflow (Clickable Userflow)         | sole authoritative forecast publishers.       |
| 1. Subscribe to signed weather and flood advisories using the        |                                               |
|    [Confluence Async Transport Guide](/protocols/confluence-gateway).|                                               |
| 2. Bind farm boundaries and trigger thresholds using                 |                                               |
|    [AgriTrust Specification (NS-RFC-012)](/rfcs/NS-RFC-012).         |                                               |
| 3. Seal official disaster bulletins for insurance or court reliance  |                                               |
|    with [SureEvidence](/protocols/sure-evidence).                    |                                               |
| 4. Test sample signed payloads offline in the                        |                                               |
|    [Browser Conformance Testbed](/conformance?preset=confluence).    |                                               |
| 5. Propose sector extensions or submit evidence through              |                                               |
|    [Working Group 04: Commerce, Logistics & Agriculture]             |                                               |
|    (/governance/wg-04).                                              |                                               |
|                                                                      |                                               |
| [v] Technical Diagnostics & Provenance Drawer (<details>)            |                                               |
|     Industry Code: IND-18 · Failure Mechanisms: MECH-02, MECH-03     |                                               |
|     Building Blocks: BB-03, BB-10 · Primary Source Citations [1..3]  |                                               |
+----------------------------------------------------------------------+-----------------------------------------------+
| [BOTTOM CONTINUITY BAR]  <- Previous: Land & Property Titles (IND-17) | [ Back to 32 Industries ] | Next: Healthcare |
+======================================================================================================================+
| [BALANCED 4-COLUMN ARCHITECTURAL FOOTER]                                                                             |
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
| Quick Action Strip (2-col):                |   |------------------------------|
| [ Open Confluence Guide ] [ Run Testbed ]  |   | H2: Operational Challenge    |
|--------------------------------------------|   | Crisp 16px prose (0 overflow)|
| H2: The Operational Challenge in Nigeria   |   | H2: Public Stewards & Rails  |
| H2: Public Stewards & Domestic Platforms   |   | Stacked definition list      |
| (Clean 2-col table)                        |   | (replaces 2-col table cleanly|
| H2: Step-by-Step Interoperable Workflow    |   |  at 320px width)             |
| (Numbered steps with active <a> links)     |   | H2: Step-by-Step Workflow    |
| H2: Statutory Boundary & WG-04 Handoff     |   | 1..5 numbered steps, 44px    |
| [v] Technical Diagnostics Drawer           |   | touch spacing per link       |
| [<- IND-17] [All 32] [IND-19 ->]           |   | [ Run Preloaded Test (48px)] |
|                                            |   | [ Open WG-04 Portal  (48px)] |
|                                            |   | [v] Technical Drawer         |
+--------------------------------------------+   +------------------------------+
```
