# NigeriaStack v3.0 Production Webcopy — Batch `WC-01` (Rev 1.1: Global Chrome, Homepage `/` & Search `/search`)

**Batch ID:** `WC-01` (Phase 2, Batch 1 of 10 · Rev 1.1 External Links Verified)  
**Governing Wireframe:** `design-system/wireframes/v3/WF-B1-home-search-chrome.md` (Rev 1.1)  
**Governing Charter:** `docs/v3-plan/V3.0-BASELINE-AUDIT-AND-STYLE-GUIDE.md` (Rev 1.1)  
**External Links Registry:** `control/v3-external-links-registry.json` (all external links verified against official `.gov.ng`, statutory infrastructure, open-license, DIGITECO, and `github.com/nigeriastack/*` URLs)  
**Covered Surface:** Global Navigation Chrome, Balanced 4-Column Footer, Homepage (`/`), and Global Registry Search (`/search`)  
**Bound RAG/AEO Benchmarks:** `RAG-H2-01`, `RAG-H2-02`, `RAG-H2-03` (all verified under `65` words)  
**Schema.org Entities:** `WebSite` + `SearchAction` + `Organization` (independent commons attributed to [DIGITECO](https://digiteco.org); distinct from India Stack, federal agencies, and commercial operators)

---

## PART 1: Global Chrome Copy Contract (Shared Across All 895 Routes)

### 1.1 Skip Link & Primary Navigation Shell (`<header>`)
*Note: Zero top demarcation banner sits above the header on any route.*

- **Skip Link (`data-slot-id="chrome-skip"`):** `Skip to main content`
- **Brand Wordmark (`data-slot-id="chrome-brand"`):** [NigeriaStack](/) *(aria-label: `NigeriaStack home`)*
- **Primary Navigation Links (`<nav aria-label="Primary">` — 6 items, +35% quad-locale wrap-safe):**
  1. [Industries](/sectors)
  2. [Protocols](/protocols)
  3. [RFCs](/rfcs)
  4. [Conformance](/conformance)
  5. [Atlas](/atlas)
  6. [Governance](/governance)
- **Header Search Trigger (`data-slot-id="chrome-search-trigger"`):** `Search registry` *(shortcut hint `/`, navigates to `/search`)*
- **Mobile Disclosure Toggle (`<= 768px`):** `Menu` *(toggles `aria-expanded="true|false"`)*

### 1.2 Balanced 4-Column Architectural Footer (`<footer>`)
*Shared across all `895` routes with four equally populated columns and zero commercial links:*

| Column 1: Standards & Specs | Column 2: Sector & Atlas Data | Column 3: Governance & Community | Column 4: Open Source & Charter |
| :--- | :--- | :--- | :--- |
| [7 Core Protocol Guides](/protocols) | [32-Industry Capability Ledger](/sectors) | [Institutional Charter](/governance#charter) | [GitHub Organization](https://github.com/nigeriastack) |
| [14 LGA Municipal Modules](/protocols/lga-governance-stack) | [36 States & FCT Atlas](/atlas/states) | [6 Working Group Portals](/governance#working-groups) | [CC0-1.0 Public Domain](https://creativecommons.org/publicdomain/zero/1.0/) & [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) |
| [14 Normative Core RFCs](/rfcs) | [774 LGAs & Area Councils](/atlas/lga-774) | [15 Whole-of-Society FAQs](/governance#faqs) | [Accessibility & 5 Languages](/governance#accessibility) |
| [Browser Conformance Testbed](/conformance) | [Primary Evidence Sources](/sectors#methodology) | [Submit a Public Proposal](/governance/wg-01) | [Search Registry](/search) |

- **Homepage-Only Footer Demarcation Strip (`data-slot-id="home-footer-demarcation"` — RENDERED EXCLUSIVELY ON `/` FOOTER; OMITTED ON ALL OTHER `894` ROUTES):**
  > Independent open specification & conformance commons ([CC0-1.0](https://creativecommons.org/publicdomain/zero/1.0/)) · Not a federal regulator or payment switch · [Charter](/governance#charter) · Attributed to [DIGITECO](https://digiteco.org)

---

## PART 2: Homepage (`/`)

### 2.1 SEO Metadata & Schema.org Entity Binding
- **Route:** `/`
- **SEO Title (`58 chars`):** `NigeriaStack — Open Technical Standards for Nigerian DPI`
- **Meta Description (`154 chars`):** `Open technical specifications, protocols, and free browser conformance tools connecting Nigeria's 32 industries, 36 states, FCT, and 774 local councils.`
- **Canonical URL:** `https://nigeriastack.org/`
- **JSON-LD Entities:** `WebSite` (`name: "NigeriaStack"`, `url: "https://nigeriastack.org/"`, `potentialAction: SearchAction -> /search?q={search_term_string}`), `Organization` (`name: "NigeriaStack"`, `sameAs: ["https://github.com/nigeriastack", "https://digiteco.org"]`).

### 2.2 Band 1 — Hero & Factual Scope Ledger

# Open Technical Specifications for Nigeria's Digital Public Infrastructure

Nigeria already runs capable banks, payment switches, identity registries, and private software platforms. What breaks is the handoff between them. A bank transfer stalls on a weak mobile link and debits a customer twice. A court order printed in one state cannot be checked offline in another. A market trader pays three conflicting levies before noon.

NigeriaStack publishes free, public-domain technical rules ([CC0-1.0](https://creativecommons.org/publicdomain/zero/1.0/)) so public registries and private apps can exchange verified records, enforce customer consent under the [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf), and settle government revenue straight into public treasuries. Every institution keeps full custody of its own database. Anyone can test a sample payload offline in a browser without requesting a key or paying a fee.

**Verified Scope Ledger (Zero Fabricated Rankings):**

| Dimension | Verified Baseline | Direct Destination |
| :--- | :--- | :--- |
| Whole-of-Economy Coverage | `32` Nigerian Industries (corroborated across primary statutory sources) | [Inspect 32-Industry Ledger](/sectors) |
| Normative Specifications | `14` Core RFCs (`NS-RFC-001` to `NS-RFC-014`, [GitHub Specifications](https://github.com/nigeriastack/protocol-specifications)) | [Read 14 Core RFCs](/rfcs) |
| Sub-National Scope | `36` States, the FCT, and `774` Constitutional LGAs & Area Councils | [Explore State & LGA Atlas](/atlas) |
| Multi-Stakeholder Governance | `6` Autonomous Working Groups (`WG-01` to `WG-06`) & `15` Original FAQs | [Open Governance & 6 Working Groups](/governance) |

**Immediate Operational Action:** [Test an integration payload free in your browser](/conformance)

---

### 2.3 Band 2 — Intent-Driven Dual Role Entry Tracks

#### Track 01 — Implementers & Engineers *(Operational Execution)*
Build, sign, retry, and verify compliant systems using zero-dependency [Apache-2.0 Reference SDKs](https://github.com/nigeriastack/joinbody-reference-sdks) and clear message contracts.

- **[Read Plain-Language Protocol Guides](/protocols)**  
  Walk through integration lifecycles, error handling, and code samples for SureEvidence, ClearAm, Confluence, MarketLink, GivePower, KioskBase, LawTree, and the 14 LGA municipal modules.
- **[Inspect 14 Normative RFCs & Schemas](/rfcs)**  
  Read RFC 2119 clauses side-by-side with JSON Schema 2020-12 envelopes, OpenAPI 3.1.1 contracts, and executable Gherkin vectors from the [Conformance Test Bed repository](https://github.com/nigeriastack/conformance-test-bed).
- **[Run Free Browser Conformance Checks](/conformance)**  
  Verify SHA-256 document seals, expired NDPA consent rejections, safe payment retries, zero-escrow treasury splits, clock-drift locks, and AI approval gates locally in your browser. Zero bytes leave your device.

#### Track 02 — Sector Architects, Regulators & Citizens *(Evaluation & Civic Oversight)*
Audit domestic capability gaps, check state and local council coverage, and review institutional safeguards before adopting any standard.

- **[Inspect the 32-Industry Capability Ledger](/sectors)**  
  See which Nigerian statutory agencies and private platforms already operate in your sector, where data handoffs break down, and which open protocols close each gap ([Industry Capability Ledger repo](https://github.com/nigeriastack/industry-capability-ledger)).
- **[Explore the 36-State & 774-LGA Readiness Atlas](/atlas)**  
  Look up any state, FCT Area Council, or Local Government Area. Every profile separates verified constitutional identity from unassessed live deployment telemetry, with zero invented rankings ([Sub-National Atlas repo](https://github.com/nigeriastack/subnational-readiness-atlas)).
- **[Review the Charter, 6 Working Groups & 15 FAQs](/governance)**  
  Check the Four-Wall Anti-Capture Firewall, read published meeting decision minutes, file a conflict-of-interest-declared proposal in any Working Group portal, or browse the 15 whole-of-society FAQs.

---

### 2.4 Band 3 — The 5-Layer Hourglass Architecture (`RAG-H2-02`)

## How do the five layers of the Nigeria Stack connect public registries and private apps without centralizing databases?

*(Answer-first lead — `54` words, bound to `RAG-H2-02`):*  
The 5-Layer Hourglass connects local apps and central systems without pooling master databases into one vendor store. Layer 1 keeps offline 2G and browser apps working; Layer 2 bridges statutory identity (`NIN`, `BVN`, `TIN`, `CAC`, `SCN`) and direct treasury rails; Layer 3 standardizes local registries and legal proof; Layer 4 governs signed transport and consent; Layer 5 links 32 sector networks.

**Interactive Layer Breakdown (Backed by Accessible Programmatic `<table>` Equivalent):**

| Layer | Name & Civic Purpose | Key Protocols & Official Statutory Anchors | Material Custody Limit |
| :--- | :--- | :--- | :--- |
| **Layer 5** | Sectoral Open Networks & 14 LGA Municipal Modules | `MarketLink`, `PassCargo`, `AgriTrust`, `NDHX`, `LGA-01..LGA-14` | Sector apps compete openly; no marketplace holds monopoly lock on merchant or citizen history. |
| **Layer 4** | Open Exchange, Revocable Consent & AI Safety | `Confluence`, `ClearAm` ([Consent Templates repo](https://github.com/nigeriastack/clearam-consent-templates)), `GivePower`, `SplitDirect` (`NS-RFC-002`, `003`, `006`, `008`, `009`) | Zero central data warehouse; consent revokes in under `60` seconds; `0` kobo held in private escrow. |
| **Layer 3** | Sub-National Base Registries & Section 84 Proof | `SureEvidence`, `LawTree` (`NS-RFC-005`, `013`, `014`) aligned with [NJC NCMS](https://efiling.courts.gov.ng/) | Court registrars, land bureaus, and councils sign records locally under Evidence Act 2011 s. 84. |
| **Layer 2** | Statutory Foundation Rails | [NIMC NINAuth](https://ninauth.nimc.gov.ng/), [CAC iCRP](https://icrp.cac.gov.ng/), [NIBSS National Payment Stack](https://nibss-plc.com.ng/national-payment-stack/), [NRS e-Invoicing](https://einvoice.nrs.gov.ng/), [CBN Payments Supervision](https://www.cbn.gov.ng/PaymentsSystem/) | Statutory agencies keep `100%` custody of master databases; checks return signed yes/no proofs only. |
| **Layer 1** | Offline Edge Resilience & Feature-Phone Access | `KioskBase` `<35 KB` PWA, HLC CRDT sync, `*347*LGA#` USSD (`NS-RFC-004`) | Rural clinics, courts, and councils keep logging offline; clocks drifting past `300` seconds lock for review. |

- **Next Actions:** [Read the Hourglass Reference Model (NS-RFC-001)](/rfcs/NS-RFC-001) · [Browse All Protocol Guides](/protocols)

---

### 2.5 Band 4 — Independence & Five Public Safeguards (`RAG-H2-01` & `RAG-H2-03`)

## What is Nigeria Stack and how does it stay independent of government agencies and private vendors?

*(Answer-first lead — `49` words, bound to `RAG-H2-01`):*  
NigeriaStack (`nigeriastack.org`) is a [CC0-1.0](https://creativecommons.org/publicdomain/zero/1.0/) public-domain open technical specification and conformance commons covering Nigeria's 32 industries and 774 Local Government Areas. Its Four-Wall Anti-Capture Firewall bars the commons from holding payment escrow, brokering paid APIs, impersonating government authorities, or running a commercial vendor storefront.

## How does Nigeria Stack guarantee citizens' right to exit, open-source code, public audits, governance, and self-hosting?

*(Answer-first lead — `54` words, bound to `RAG-H2-03`):*  
Every specification satisfies five public safeguards. Citizens hold a hard right to exit (`<60`-second consent revocation and feature-phone USSD access). Specs publish in the public domain ([CC0-1.0](https://creativecommons.org/publicdomain/zero/1.0/)) with [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) SDKs. Daily cryptographic logs enable public audits. Six open Working Groups manage changes transparently, and any state or builder can self-host without keys.

| Safeguard | Concrete Institutional Guarantee |
| :--- | :--- |
| **01 / Exit** | Citizens revoke data permissions in under `60` seconds and access council services via `*347*LGA#` USSD or paper desks without owning a smartphone. |
| **02 / Code** | Every RFC and schema is [CC0-1.0 Public Domain](https://creativecommons.org/publicdomain/zero/1.0/); reference SDKs ship under [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) with zero commercial licensing walls. |
| **03 / Audit** | Cryptographic digests, Section 84 regularity certificates, and Working Group meeting minutes allow independent offline verification. |
| **04 / Govern** | Six topic Working Groups (`WG-01..WG-06`) accept public proposals, corrections, and concerns with mandatory conflict-of-interest disclosure under [DIGITECO](https://digiteco.org) neutral stewardship. |
| **05 / Fork** | Any federal agency, state government, local council, or private engineering team can self-host every schema and verifier from [github.com/nigeriastack](https://github.com/nigeriastack) with zero central permission. |

- **Next Actions:** [Read the Charter, 6 Working Groups & 15 Original FAQs](/governance) · [Inspect Open Source Code on GitHub](https://github.com/nigeriastack)

---

## PART 3: Global Registry Search (`/search`)

*Demarcation Rule Verified: `/search` omits the Homepage-footer-only demarcation strip from both `<header>` and `<footer>`.*

### 3.1 SEO Metadata & Schema.org Entity Binding
- **Route:** `/search`
- **SEO Title (`52 chars`):** `Search Specifications, Sectors & Atlas | NigeriaStack`
- **Meta Description (`151 chars`):** `Search all 895 NigeriaStack routes by keyword, RFC number, industry code, protocol, state, Local Government Area, Working Group, or citizen FAQ.`
- **Canonical URL:** `https://nigeriastack.org/search`
- **JSON-LD Entities:** `SearchResultsPage` linked to `WebSite`.

### 3.2 Page Copy, Controls & Accessible Microcopy

# Search Specifications, Industries, States, LGAs & Working Groups

Look up a protocol by name, enter a specification number like `NS-RFC-005`, search a Local Government Area such as `Bwari` or `Aba North`, or filter by everyday Nigerian operational needs. Every search runs against the full verified `895`-route index and saves your filters in the page URL so the browser Back button returns you to your exact list.

- **Input Label (`<label for="ns-search-q">`):** `Search NigeriaStack registry`
- **Input Placeholder:** `Try "Section 84", "IND-18", "Bwari", "agbero", or "NS-RFC-009"`
- **Submit Button (`>= 48px`):** `Search Registry`

**Scope Filter Tabs (URL-persisted `?scope=`):**
- `All Records (895)`
- `Industries (32)`
- `Protocols & LGA Modules (22)`
- `Core RFCs (14)`
- `State & LGA Atlas (811)`
- `Governance, WGs & 15 FAQs (7)`

**Intent Filter Chips (URL-persisted `?intent=`):**
- `All Intents`
- `Build & Test (Operational)`
- `Inspect & Audit (Informational)`

**Suggested Quick Searches (Clickable One-Tap Queries):**
- [Evidence Act Section 84](/search?q=Section+84)
- [Direct treasury routing (SC/CV/343/2024)](/search?q=SC%2FCV%2F343%2F2024)
- [Offline clinics, courts & councils](/search?q=offline)
- [Market levies & roadside transit passes](/search?q=market)
- [Climate & weather data (IND-18)](/search?q=IND-18)
- [Bwari Area Council (FC-AC-02)](/search?q=FC-AC-02)

**Accessible Live Region & Empty/Recovery States (`aria-live="polite"`):**
- **Active Results Announcement:** `Showing {count} verified matches for "{query}" in {scope}, ordered from normative specifications to regional profiles.`
- **Initial Prompt (Empty Query):** `Enter a keyword, RFC ID, industry name, state, or local council above, or pick a collection below to browse directly.`
- **Zero-Results Recovery Copy:**  
  `No verified records matched "{query}" under the current filters. Clear your filters to search all 895 routes, or open a collection directly:`
  - **Reset Button:** `Reset Search & Filters`
  - **Direct Browse Links:** [32 Industries](/sectors) · [7 Core Protocols](/protocols) · [14 LGA Modules](/protocols/lga-governance-stack) · [14 Core RFCs](/rfcs) · [36 States & 774 LGAs](/atlas) · [6 Working Groups & 15 FAQs](/governance)

**Authority Ranking Note (Left Rail):**  
Search results follow NigeriaStack's public precedence order: `1. Normative Core RFCs` -> `2. Protocol & LGA Guides` -> `3. 32-Industry Capability Profiles` -> `4. State & 774 LGA Atlas Nodes` -> `5. Working Groups & 15 Original FAQs`.
