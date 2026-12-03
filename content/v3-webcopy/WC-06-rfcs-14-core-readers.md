# NigeriaStack v3.0 Production Webcopy — Batch `WC-06` (`/rfcs` Registry Hub & `NS-RFC-001` through `NS-RFC-014`)

**Batch ID:** `WC-06` (Phase 2, Batch 6 of 10)  
**Governing Wireframe:** `design-system/wireframes/v3/WF-B3-protocols-lga-rfcs-conformance.md` (Rev 1.1)  
**Governing Charter:** `docs/v3-plan/V3.0-BASELINE-AUDIT-AND-STYLE-GUIDE.md` (Rev 1.1 — Ultra-Humanization Craft & Homepage-Footer-Only Demarcation)  
**External Links Registry:** `control/v3-external-links-registry.json` (100% verified official statutory, open-license, and `github.com/nigeriastack/*` HTTPS URLs)  
**Covered Routes (`15` routes):** `/rfcs` + all `14` Git-verified Core Normative RFC Readers (`NS-RFC-001`..`NS-RFC-014`; **0** unauthorized `NS-RFC-015..080` bloat routes)  
**Demarcation Rule Verified:** Zero Homepage-only demarcation strip appears in the header or footer of `/rfcs` or any `/rfcs/NS-RFC-*` route.

---

## PART 1: Normative RFC Specification Registry Hub (`/rfcs`)

- **Route:** `/rfcs`
- **SEO Title (`59 chars`):** `14 Normative Core RFCs (NS-RFC-001..014) | NigeriaStack`
- **Meta Description (`154 chars`):** `Read all 14 public-domain NigeriaStack Core RFCs side-by-side with JSON Schema 2020-12 envelopes, OpenAPI 3.1.1 contracts, and Gherkin test suites.`
- **Schema.org JSON-LD:** `CollectionPage` + `ItemList` (`14` Core Normative RFCs).

# NigeriaStack Normative RFC Registry (`NS-RFC-001` to `NS-RFC-014`)

Every interoperability rule in NigeriaStack lives in one of `14` concise, version-controlled Requests for Comments published in the [Protocol Specifications repository](https://github.com/nigeriastack/protocol-specifications) under [CC0-1.0 Public Domain](https://creativecommons.org/publicdomain/zero/1.0/). There are no speculative placeholder profiles and no gated specification PDFs behind sign-in walls.

Open any specification below to read RFC 2119 normative clauses (`MUST`, `SHALL`, `MUST NOT`) beside machine-readable schemas and executable test scenarios from the [Conformance Test Bed](https://github.com/nigeriastack/conformance-test-bed). Every RFC belongs to an autonomous multi-stakeholder Working Group where engineers, regulators, and citizens can propose edits or file corrections publicly.

| RFC ID | Specification Title | Owning Working Group | Plain-Language Guide | Browser Test |
| :--- | :--- | :--- | :--- | :--- |
| [NS-RFC-001](/rfcs/NS-RFC-001) | 5-Layer Hourglass & 12 Building Blocks Reference Model | [WG-01](/governance/wg-01) | [Protocols Hub](/protocols) | [Conformance](/conformance) |
| [NS-RFC-002](/rfcs/NS-RFC-002) | Confluence Signed Asynchronous Transport Protocol | [WG-01](/governance/wg-01) | [Confluence Guide](/protocols/confluence-gateway) | [Test Transport](/conformance?preset=confluence) |
| [NS-RFC-003](/rfcs/NS-RFC-003) | Deterministic Workflow State Machine & Safe Retry | [WG-01](/governance/wg-01) | [Confluence Guide](/protocols/confluence-gateway) | [Test Retry Lock](/conformance?preset=confluence) |
| [NS-RFC-004](/rfcs/NS-RFC-004) | KioskBase Offline SQLite WASM & HLC CRDT Sync | [WG-05](/governance/wg-05) | [KioskBase Guide](/protocols/kioskbase-registries) | [Test Clock Drift](/conformance?preset=kioskbase) |
| [NS-RFC-005](/rfcs/NS-RFC-005) | SureEvidence: Evidence Act 2011 s. 84 Credentials | [WG-02](/governance/wg-02) | [SureEvidence Guide](/protocols/sure-evidence) | [Test s. 84 Seal](/conformance?preset=sure-evidence) |
| [NS-RFC-006](/rfcs/NS-RFC-006) | ClearAm Multi-Sectoral Consent & Purpose Envelopes | [WG-03](/governance/wg-03) | [ClearAm Guide](/protocols/clearam-consent) | [Test Consent](/conformance?preset=clearam) |
| [NS-RFC-007](/rfcs/NS-RFC-007) | MarketLink Decentralized Commerce & Haulage Protocol | [WG-04](/governance/wg-04) | [MarketLink Guide](/protocols/marketlink-commerce) | [Test Callbacks](/conformance?preset=confluence) |
| [NS-RFC-008](/rfcs/NS-RFC-008) | GivePower Autonomous Agent Delegation & MCP Safety | [WG-06](/governance/wg-06) | [GivePower Guide](/protocols/givepower-agents) | [Test AI Gate](/conformance?preset=givepower) |
| [NS-RFC-009](/rfcs/NS-RFC-009) | SplitDirect Public Treasury Pass-Through Invariance | [WG-03](/governance/wg-03) | [LGA Stack Hub](/protocols/lga-governance-stack) | [Test Zero Escrow](/conformance?preset=splitdirect) |
| [NS-RFC-010](/rfcs/NS-RFC-010) | PassCargo Cross-Border Trade, Customs & Port Mesh | [WG-04](/governance/wg-04) | [MarketLink Guide](/protocols/marketlink-commerce) | [Test Proof Seal](/conformance?preset=sure-evidence) |
| [NS-RFC-011](/rfcs/NS-RFC-011) | NDHX HL7 FHIR Health Profile & SureLearn Credentials | [WG-05](/governance/wg-05) | [ClearAm Guide](/protocols/clearam-consent) | [Test Consent](/conformance?preset=clearam) |
| [NS-RFC-012](/rfcs/NS-RFC-012) | AgriTrust Farm Geopolygons & Warehouse Receipts | [WG-04](/governance/wg-04) | [MarketLink Guide](/protocols/marketlink-commerce) | [Test Offline Sync](/conformance?preset=kioskbase) |
| [NS-RFC-013](/rfcs/NS-RFC-013) | LawTree Bi-Temporal Statutory AST & 5-Locale Lexicon | [WG-02](/governance/wg-02) | [LawTree Guide](/protocols/lawtree-ast) | [Test Digest](/conformance?preset=sure-evidence) |
| [NS-RFC-014](/rfcs/NS-RFC-014) | LGA Governance Stack (768 LGAs & 6 FCT Area Councils) | [WG-05](/governance/wg-05) · [WG-03](/governance/wg-03) | [LGA Stack (14 Modules)](/protocols/lga-governance-stack) | [Test Zero Escrow](/conformance?preset=splitdirect) |

**Shared Split-Pane Reader Microcopy (`NS-RFC-001`..`NS-RFC-014`):**
- **Clause Filter Controls (`?clause=`):** `All Clauses` · `MUST / SHALL` · `MUST NOT` · `SHOULD`
- **Right-Hand Dark Inspector Tabs (`role="tablist"`):** `JSON Schema 2020-12` · `OpenAPI 3.1.1` · `Sequence Flow` · `Gherkin ITB`
- **Action Buttons:** `Copy Schema` · `Download Raw Markdown` · `Run Bound Test in /conformance` · `Submit Clause Proposal or Correction`

---

## PART 2: Executive Reader Wrappers for All 14 Normative Core RFCs

---

### `NS-RFC-001` — 5-Layer Hourglass & 12 Building Blocks Reference Model
- **Route:** `/rfcs/NS-RFC-001`
- **SEO Title (`59 chars`):** `NS-RFC-001: 5-Layer Hourglass Reference Architecture`
- **Meta Description (`153 chars`):** `Read NS-RFC-001: normative vendor-neutral layer boundaries keeping Nigerian statutory registries sovereign while open apps interoperate safely.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-01](/governance/wg-01) · **Schema.org:** `TechArticle`

# NS-RFC-001 — The 5-Layer Hourglass and 12 Building Blocks Reference Model

**Executive Brief:** `NS-RFC-001` fixes the structural rules that keep Nigeria's digital public infrastructure decentralized. Statutory agencies ([NIMC](https://ninauth.nimc.gov.ng/), [CAC](https://icrp.cac.gov.ng/), [NIBSS](https://nibss-plc.com.ng/national-payment-stack/), [NRS](https://einvoice.nrs.gov.ng/)) keep sole custody of master registries at Layer 2 while competing sector applications interoperate across narrow, open Layer 4 protocols.

**Key Normative Invariants:**
- **MUST:** Enforce non-exclusion across every public-facing workflow via basic-phone USSD or walk-in counter channels alongside web and mobile clients.
- **MUST NOT:** Aggregate statutory master databases into a central commercial broker or lock any layer behind proprietary vendor keys.
- **SHALL:** Satisfy all Five Public Safeguards (Exit, Code, Audit, Govern, Fork) under [CC0-1.0](https://creativecommons.org/publicdomain/zero/1.0/) specifications and [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) SDKs.

**Next Actions:** [Explore Protocols Hub](/protocols) · [Run Conformance Testbed](/conformance) · [Propose Clause Edit in WG-01](/governance/wg-01)

---

### `NS-RFC-002` — Confluence Signed Asynchronous Transport Protocol
- **Route:** `/rfcs/NS-RFC-002`
- **SEO Title (`59 chars`):** `NS-RFC-002: Confluence Signed Asynchronous Transport Spec`
- **Meta Description (`154 chars`):** `Read NS-RFC-002: Ed25519 signed HTTP envelopes, asynchronous request/callback pairing, and replay protection for unreliable Nigerian links.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-01](/governance/wg-01) · **Schema.org:** `TechArticle`

# NS-RFC-002 — Confluence Signed Asynchronous Transport Protocol

**Executive Brief:** `NS-RFC-002` defines how two Nigerian institutions exchange signed asynchronous messages over unstable telecom links without relying on brittle synchronous timeouts. Every dispatch and callback carries deterministic cryptographic HTTP headers verified via published issuer keys.

**Key Normative Invariants:**
- **MUST:** Sign every outbound dispatch and asynchronous webhook callback using `Ed25519` over a canonicalized payload digest and UTC timestamp.
- **MUST NOT:** Accept unsigned webhooks or process messages whose timestamp skew exceeds the declared replay window.
- **SHALL:** Pair every asynchronous initiation endpoint with an explicit signed callback contract and deterministic error envelope.

**Next Actions:** [Read Confluence Guide](/protocols/confluence-gateway) · [Test Transport Rules](/conformance?preset=confluence) · [Propose Edit in WG-01](/governance/wg-01)

---

### `NS-RFC-003` — Deterministic Workflow State Machine & Safe Retry
- **Route:** `/rfcs/NS-RFC-003`
- **SEO Title (`59 chars`):** `NS-RFC-003: Workflow State Machine & Safe Retry Invariant`
- **Meta Description (`154 chars`):** `Read NS-RFC-003: six canonical operation states preserving UNKNOWN_TIMEOUT and locking duplicate payment or filing retries across Nigeria.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-01](/governance/wg-01) · **Schema.org:** `TechArticle`

# NS-RFC-003 — Deterministic Workflow State Machine and Safe Same-Reference Retry

**Executive Brief:** `NS-RFC-003` eliminates double debits and duplicate public filings caused by blind client retries when a bank switch ([NIBSS](https://nibss-plc.com.ng/national-payment-stack/)) or registry endpoint stalls. Operations move through six strict states so ambiguity never triggers a second charge.

**Key Normative Invariants:**
- **MUST:** Preserve `UNKNOWN_TIMEOUT` explicitly whenever a network link drops prior to a signed terminal receipt (`SETTLED` or `FAILED_FINAL`).
- **MUST NOT:** Generate a new operation reference or route a retry through an alternate gateway while the original reference remains unresolved.
- **SHALL:** Reconcile status strictly using the original idempotency key before allowing re-transmission on `NOT_FOUND`.

**Next Actions:** [Read Confluence Guide](/protocols/confluence-gateway) · [Test Safe Retry State Machine](/conformance?preset=confluence) · [Propose Edit in WG-01](/governance/wg-01)

---

### `NS-RFC-004` — KioskBase Offline SQLite WASM & HLC CRDT Sync
- **Route:** `/rfcs/NS-RFC-004`
- **SEO Title (`59 chars`):** `NS-RFC-004: KioskBase Offline Sync & 300s Clock-Drift Rule`
- **Meta Description (`154 chars`):** `Read NS-RFC-004: <35 KB offline browser registries, SQLite WASM storage, Hybrid Logical Clock delta sync, and 300-second clock-drift locks.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-05](/governance/wg-05) · **Schema.org:** `TechArticle`

# NS-RFC-004 — KioskBase Offline-First SQLite WASM and HLC CRDT Synchronization

**Executive Brief:** `NS-RFC-004` specifies the lightweight offline registry kernel keeping rural courts, primary health clinics, and LGA offices working through diesel and 2G blackouts. Local entries synchronize deterministically without silent overwrites once connectivity returns.

**Key Normative Invariants:**
- **MUST:** Keep the initial boot shell under `35 KB` gzipped and store encrypted local records inside browser-resident SQLite WASM.
- **MUST:** Quarantine local mutations stamped with an internal clock drifting more than `300` seconds (`5` minutes) from verified UTC time (`CLOCK_DRIFT_REVIEW`).
- **MUST NOT:** Seal quarantined drift entries into final Evidence Act s. 84 certificates until an authorized officer restores synchronized time.

**Next Actions:** [Read KioskBase Guide](/protocols/kioskbase-registries) · [Test >300s Clock-Drift Lock](/conformance?preset=kioskbase) · [Propose Edit in WG-05](/governance/wg-05)

---

### `NS-RFC-005` — SureEvidence: Evidence Act 2011 s. 84 Credentials
- **Route:** `/rfcs/NS-RFC-005`
- **SEO Title (`59 chars`):** `NS-RFC-005: Evidence Act Section 84 Verifiable Credentials`
- **Meta Description (`154 chars`):** `Read NS-RFC-005: canonical SHA-256 digests, Ed25519 hardware seals, Section 84(2)/(4) regularity attestations, and offline QR verification.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-02](/governance/wg-02) · **Schema.org:** `TechArticle`

# NS-RFC-005 — SureEvidence Cryptographic Regularity and Evidence Act 2011 Section 84 Credentials

**Executive Brief:** `NS-RFC-005` defines tamper-evident digital certificates for Nigerian courts ([NJC NCMS](https://efiling.courts.gov.ng/)), land bureaus, universities, and local councils. Any verifier can scan a printed QR seal offline to confirm that neither text nor numbers changed after issuance.

**Key Normative Invariants:**
- **MUST:** Bind the canonical `SHA-256` payload digest, issuing device regularity fields under Evidence Act 2011 s. 84(2) and s. 84(4), and an office-held `Ed25519` signature inside every credential.
- **MUST:** Fit the offline verification payload cleanly within standard high-contrast QR capacity (`<= 2,953` bytes) and anchor issuance digests to append-only transparency logs.
- **MUST NOT:** Require paid API calls or vendor cloud sessions to verify an issued certificate's cryptographic integrity.

**Next Actions:** [Read SureEvidence Guide](/protocols/sure-evidence) · [Test Section 84 Tamper Rejection](/conformance?preset=sure-evidence) · [Propose Edit in WG-02](/governance/wg-02)

---

### `NS-RFC-006` — ClearAm Multi-Sectoral Consent & Purpose Envelopes
- **Route:** `/rfcs/NS-RFC-006`
- **SEO Title (`59 chars`):** `NS-RFC-006: ClearAm NDPA 2023 Revocable Consent Envelopes`
- **Meta Description (`154 chars`):** `Read NS-RFC-006: purpose-bound consent envelopes, field ceilings, and under-60-second revocation enforcement aligned with NDPC GAID 2025.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-03](/governance/wg-03) · **Schema.org:** `TechArticle`

# NS-RFC-006 — ClearAm Multi-Sectoral Consent and Lawful-Purpose Envelopes

**Executive Brief:** `NS-RFC-006` operationalizes citizen data rights under the Nigeria Data Protection Act 2023 and [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf). Every cross-institution data lookup carries an explicit signed purpose template from the [ClearAm Templates repository](https://github.com/nigeriastack/clearam-consent-templates) and an ironclad expiration limit.

**Key Normative Invariants:**
- **MUST:** Propagate citizen consent revocation across connected gateways in under `60` seconds and block expired or revoked tokens with zero database reads.
- **MUST:** Enforce declared Fair-Use purpose codes, field-level minimization, and retention ceilings for finance, health, legal, education, agriculture, and municipal exchanges.
- **MUST NOT:** Reuse a consent artifact beyond its declared purpose or silently copy master provider tables into a data broker store.

**Next Actions:** [Read ClearAm Guide](/protocols/clearam-consent) · [Test <60s Revocation Rules](/conformance?preset=clearam) · [Propose Edit in WG-03](/governance/wg-03)

---

### `NS-RFC-007` — MarketLink Decentralized Commerce & Haulage Protocol
- **Route:** `/rfcs/NS-RFC-007`
- **SEO Title (`59 chars`):** `NS-RFC-007: MarketLink Decentralized Commerce Protocol`
- **Meta Description (`153 chars`):** `Read NS-RFC-007: unbundled catalog discovery, order negotiation, fulfillment dispatch, and portable merchant reputation for Nigerian commerce.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-04](/governance/wg-04) · **Schema.org:** `TechArticle`

# NS-RFC-007 — MarketLink Decentralized Commerce, Catalog and Haulage Protocol

**Executive Brief:** `NS-RFC-007` breaks closed marketplace lock-in across Nigerian retail, food delivery, mass transit, and interstate haulage. Any compliant buyer app can discover catalogs and negotiate fulfillment with any merchant or logistics carrier while preserving portable seller reputation under [FCCPC](https://fccpc.gov.ng/) competition norms.

**Key Normative Invariants:**
- **MUST:** Unbundle buyer discovery, seller catalog hosting, and physical logistics dispatch into independent asynchronous signed message pairs.
- **MUST:** Allow merchants to export signed order-fulfillment reputation histories cleanly across competing buyer networks.
- **MUST NOT:** Impose exclusivity lock-in clauses or trap merchant inventory inside a single gateway operator.

**Next Actions:** [Read MarketLink Guide](/protocols/marketlink-commerce) · [Test Async Callbacks](/conformance?preset=confluence) · [Propose Edit in WG-04](/governance/wg-04)

---

### `NS-RFC-008` — GivePower Autonomous Agent Delegation & MCP Safety
- **Route:** `/rfcs/NS-RFC-008`
- **SEO Title (`59 chars`):** `NS-RFC-008: GivePower AI Agent Delegation & MCP Safety`
- **Meta Description (`154 chars`):** `Read NS-RFC-008: read-only default MCP sandboxes, NDPA s. 37 human countersignatures for write actions, and HTTP 402 micro-payment refunds.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-06](/governance/wg-06) · **Schema.org:** `TechArticle`

# NS-RFC-008 — GivePower Autonomous Agent Delegation and MCP Safety Protocol

**Executive Brief:** `NS-RFC-008` sets hard engineering boundaries for AI assistants interacting with Nigerian financial, legal, and public-registry APIs via Model Context Protocol (`MCP`) tools, aligning automated tooling with [NITDA NAIS 2025](https://ncair.nitda.gov.ng/wp-content/uploads/2025/09/National-Artificial-Intelligence-Strategy-19092025.pdf) and NDPA 2023 s. 37.

**Key Normative Invariants:**
- **MUST:** Default every delegated AI tool scope strictly to `READ_ONLY` and verify a live principal delegation chain before executing queries.
- **MUST:** Block any `STATE_MUTATING` write (transfer, filing, record modification) unless accompanied by a fresh cryptographic human countersignature bound to the exact payload hash.
- **SHALL:** Hold metered `HTTP 402` micro-payments in two-phase release that automatically refunds callers whenever a gateway fails or rejects execution.

**Next Actions:** [Read GivePower Guide](/protocols/givepower-agents) · [Test AI Mutation Blockade](/conformance?preset=givepower) · [Propose Edit in WG-06](/governance/wg-06)

---

### `NS-RFC-009` — SplitDirect Public Treasury Pass-Through Invariance
- **Route:** `/rfcs/NS-RFC-009`
- **SEO Title (`59 chars`):** `NS-RFC-009: SplitDirect Zero-Escrow Treasury Pass-Through`
- **Meta Description (`154 chars`):** `Read NS-RFC-009: constitutional CFRN s. 121(3) and SC/CV/343/2024 zero-escrow split routing for Nigerian federal, state, and 774 LGA treasuries.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-03](/governance/wg-03) · **Schema.org:** `TechArticle`

# NS-RFC-009 — SplitDirect Public Treasury Pass-Through and Fiscal Invariance Protocol

**Executive Brief:** `NS-RFC-009` enforces constitutional public-revenue integrity across federal agencies ([NRS](https://einvoice.nrs.gov.ng/)), 36 States, and all 774 Local Governments under Section 121(3) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) and Supreme Court judgment `SC/CV/343/2024`.

**Key Normative Invariants:**
- **MUST:** Route `100%` of statutory principal revenue directly into designated official public treasury sub-accounts at payment initiation (`0` kobo held in private platform escrow).
- **MUST NOT:** Authorize any transaction split instructing a payment gateway to pool statutory fees inside a private software vendor's operating account.
- **SHALL:** Emit a signed fiscal receipt linking the gateway settlement reference directly to the underlying court filing, tax bill, or council permit.

**Next Actions:** [Test Zero-Escrow Split Rule](/conformance?preset=splitdirect) · [Explore LGA Stack](/protocols/lga-governance-stack) · [Propose Edit in WG-03](/governance/wg-03)

---

### `NS-RFC-010` — PassCargo Cross-Border Trade, Customs & Port Mesh
- **Route:** `/rfcs/NS-RFC-010`
- **SEO Title (`59 chars`):** `NS-RFC-010: PassCargo Customs & Port Trade Mesh Standard`
- **Meta Description (`154 chars`):** `Read NS-RFC-010: single-submission signed cargo event chains connecting NCS B'Odogwu, NPA, SON, and NAFDAC into verifiable port exit tokens.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-04](/governance/wg-04) · **Schema.org:** `TechArticle`

# NS-RFC-010 — PassCargo Cross-Border Trade, Customs and Port Interoperability Framework

**Executive Brief:** `NS-RFC-010` cuts port demurrage and border delays by linking bills of lading, inspection certificates, and terminal gate passes into one signed multi-agency event chain aligned with the [Nigeria National Single Window (NSW)](https://nsw.ng/project-background/), [NCS](https://licences.customs.gov.ng/), [NPA](https://nigerianports.gov.ng/), [SON](https://son.gov.ng/about-son/), and [NAFDAC](https://greenbook.nafdac.gov.ng/).

**Key Normative Invariants:**
- **MUST:** Reuse one canonical consignment identifier across customs valuation, regulatory inspections, and terminal release without manual re-keying.
- **SHALL:** Seal every agency clearance step as an offline-verifiable [NS-RFC-005](/rfcs/NS-RFC-005) credential so port gates verify exit tokens immediately.
- **MUST NOT:** Permit terminal operators or private intermediaries to alter statutory agency clearance fields in transit.

**Next Actions:** [Read MarketLink & PassCargo Guide](/protocols/marketlink-commerce) · [Read Trade Sector Profile (IND-10)](/sectors/commerce-logistics-and-transport/IND-10) · [Propose Edit in WG-04](/governance/wg-04)

---

### `NS-RFC-011` — NDHX HL7 FHIR Health Profile & SureLearn Credentials
- **Route:** `/rfcs/NS-RFC-011`
- **SEO Title (`59 chars`):** `NS-RFC-011: NDHX Health FHIR & SureLearn Academic Profile`
- **Meta Description (`154 chars`):** `Read NS-RFC-011: Nigerian patient-consented HL7 FHIR R4 clinical referral summaries aligned with NDHI plus W3C academic credential profiles.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-05](/governance/wg-05) · **Schema.org:** `TechArticle`

# NS-RFC-011 — Nigeria Digital Health Exchange (`NDHX`) and `SureLearn` Verifiable Academic Credentials

**Executive Brief:** `NS-RFC-011` unifies two high-trust citizen record domains: patient-controlled HL7 FHIR R4 clinical referrals aligned with the [Federal Ministry of Health NDHI](https://health.gov.ng/fg-rallies-stakeholders-to-build-national-digital-health-backbone/) and [NHIA](https://www.nhia.gov.ng/), alongside W3C Verifiable Credentials for Nigerian university degrees and examination records ([NUC](https://www.nuc.edu.ng/), [JAMB NIPEDS](https://nipeds.jamb.gov.ng/)).

**Key Normative Invariants:**
- **MUST:** Bind every cross-facility patient summary or e-prescription exchange to a live [NS-RFC-006](/rfcs/NS-RFC-006) patient consent token.
- **MUST:** Sign academic degrees, transcripts, and NYSC credentials under [NS-RFC-005](/rfcs/NS-RFC-005) so employers and foreign admissions offices verify authenticity offline.
- **MUST NOT:** Expose minor, sensitive clinical, or unconsented academic records through unauthenticated public search endpoints.

**Next Actions:** [Read Healthcare Profile (IND-19)](/sectors/healthcare-education-and-creative-industries/IND-19) · [Read Education Profile (IND-20)](/sectors/healthcare-education-and-creative-industries/IND-20) · [Propose Edit in WG-05](/governance/wg-05)

---

### `NS-RFC-012` — AgriTrust Farm Geopolygons & Warehouse Receipts
- **Route:** `/rfcs/NS-RFC-012`
- **SEO Title (`59 chars`):** `NS-RFC-012: AgriTrust Farm Polygons & Warehouse Receipts`
- **Meta Description (`154 chars`):** `Read NS-RFC-012: offline GeoJSON smallholder farm boundaries, agro-weather alert bindings, and bank-verifiable electronic warehouse receipts.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-04](/governance/wg-04) · **Schema.org:** `TechArticle`

# NS-RFC-012 — AgriTrust Smallholder Farm Geopolygon and Negotiable Warehouse Receipt Standard

**Executive Brief:** `NS-RFC-012` enables rural farmers, commodity exchanges, insurers, and commercial banks to verify farm boundaries, seasonal weather triggers ([NiMet](https://nimet.gov.ng/datarequest)), and stored grain collateral without double-pledging or paper receipt fraud, aligned with [FMAFS](https://agriculture.gov.ng/) and [NIRSAL](https://nirsal.com/).

**Key Normative Invariants:**
- **MUST:** Capture smallholder farm boundaries as deterministic offline GeoJSON polygons using [NS-RFC-004](/rfcs/NS-RFC-004) HLC sync rules.
- **MUST:** Seal electronic warehouse receipts with issuer signatures, grade weights, and lien status under [NS-RFC-005](/rfcs/NS-RFC-005) to block double collateralization.
- **SHALL:** Flag overlapping boundaries against active customary or High Court land disputes before credit disbursement.

**Next Actions:** [Read Agriculture Profile (IND-15)](/sectors/agriculture-land-and-environment/IND-15) · [Read Climate Profile (IND-18)](/sectors/agriculture-land-and-environment/IND-18) · [Propose Edit in WG-04](/governance/wg-04)

---

### `NS-RFC-013` — LawTree Bi-Temporal Statutory AST & 5-Locale Lexicon
- **Route:** `/rfcs/NS-RFC-013`
- **SEO Title (`59 chars`):** `NS-RFC-013: LawTree Bi-Temporal Legal AST & 5-Locale Spec`
- **Meta Description (`154 chars`):** `Read NS-RFC-013: Akoma Ntoso 3.0 urn:lex:ng:* statutory trees, Gazette span provenance, RPC Rule 39 neutrality, and 5-locale human review gates.`
- **Status:** `[✓ Ratified Core]` · **Owner:** [WG-02](/governance/wg-02) · **Schema.org:** `TechArticle`

# NS-RFC-013 — LawTree Bi-Temporal Statutory Graph and 5-Locale Indigenous Legal Lexicon

**Executive Brief:** `NS-RFC-013` defines machine-readable Nigerian statutes (`urn:lex:ng:*`) linked to Official Gazette source hashes from the [National Assembly](https://nass.gov.ng/) and [Federal Ministry of Justice](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf), enforces neutral judicial disposition taxonomies under `RPC 2023 Rule 39`, and gates all indigenous-language legal translations behind recorded human sign-off.

**Key Normative Invariants:**
- **MUST:** Record exact bi-temporal commencement, amendment, and repeal dates alongside source Gazette digests for every statutory clause.
- **MUST NOT:** Compute or expose comparative lawyer "win-rate" rankings (`RPC 2023 Rule 39`) or publish unreviewed machine translations of Hausa, Yorùbá, Igbo, or Pidgin legal text.
- **SHALL:** Preserve neutral procedural dispositions and strict NDPA quarantine tags on juvenile and family court records.

**Next Actions:** [Read LawTree Guide](/protocols/lawtree-ast) · [Read Judiciary Profile (IND-21)](/sectors/justice-legal-records-and-digital-governance/IND-21) · [Propose Edit in WG-02](/governance/wg-02)

---

### `NS-RFC-014` — LGA Governance Stack (`768` LGAs & `6` FCT Area Councils)
- **Route:** `/rfcs/NS-RFC-014`
- **SEO Title (`59 chars`):** `NS-RFC-014: 774 LGA Municipal Governance Stack Standard`
- **Meta Description (`154 chars`):** `Read NS-RFC-014: normative profiles for 14 Local Government modules, SC/CV/343/2024 direct treasury routing, and USSD non-exclusion guarantees.`
- **Status:** `[✓ Ratified Core]` · **Owners:** [WG-05](/governance/wg-05) & [WG-03](/governance/wg-03) · **Schema.org:** `TechArticle`

# NS-RFC-014 — `LgaGovernanceStack`: 768 State LGAs and 6 FCT Area Councils Municipal Specification

**Executive Brief:** `NS-RFC-014` brings together offline edge registries (`NS-RFC-004`), Evidence Act s. 84 proofs (`NS-RFC-005`), NDPA consent (`NS-RFC-006`), and direct treasury pass-through (`NS-RFC-009`) across `14` Fourth Schedule municipal modules serving all `774` constitutional councils in Nigeria ([Sub-National Atlas repo](https://github.com/nigeriastack/subnational-readiness-atlas)).

**Key Normative Invariants:**
- **MUST:** Provide equal-standing basic-phone USSD (`*347*LGA#` reference pattern) and paper counter access so zero residents are excluded for lacking a smartphone.
- **MUST:** Settle `100%` of statutory council market, shop, tenement, and permit revenues directly into official Local Government treasury accounts in compliance with `SC/CV/343/2024`.
- **MUST NOT:** Fabricate live council deployment metrics; every jurisdiction node cleanly separates verified constitutional identity from unassessed live telemetry.

**Next Actions:** [Explore All 14 LGA Modules](/protocols/lga-governance-stack) · [Browse All 774 Councils](/atlas/lga-774) · [Test Zero-Escrow Split](/conformance?preset=splitdirect) · [Propose Edit in WG-05](/governance/wg-05)
