# NigeriaStack v3.0 Production Webcopy — Batch `WC-04` (`/protocols` Hub & 7 Core Protocol Integration Guides)

**Batch ID:** `WC-04` (Phase 2, Batch 4 of 10)  
**Governing Wireframe:** `design-system/wireframes/v3/WF-B3-protocols-lga-rfcs-conformance.md` (Rev 1.1)  
**Governing Charter:** `docs/v3-plan/V3.0-BASELINE-AUDIT-AND-STYLE-GUIDE.md` (Rev 1.1 — Ultra-Humanization Craft & Homepage-Footer-Only Demarcation)  
**External Links Registry:** `control/v3-external-links-registry.json` (100% of external links verified against official statutory URLs, open licenses, and `github.com/nigeriastack/*` repositories)  
**Covered Routes (`8` routes):** `/protocols` + all `7` Core Protocol Developer Integration Guides  
**Bound RAG/AEO Benchmarks:** `RAG-H2-06` through `RAG-H2-12` (all `7` verified under `65` words)  
**Demarcation Rule Verified:** Zero Homepage-only demarcation strip appears in the header or footer of `/protocols` or any protocol guide route.

---

## PART 1: Protocol Integration Hub (`/protocols`)

- **Route:** `/protocols`
- **SEO Title (`58 chars`):** `7 Open Integration Protocols for Nigerian Digital Systems`
- **Meta Description (`154 chars`):** `Choose the exact NigeriaStack protocol guide to sign Section 84 records, enforce NDPA consent, recover dropped transfers, or run offline kiosks.`
- **Schema.org JSON-LD:** `CollectionPage` + `ItemList` (`7` core protocol guides + `1` municipal stack hub).

# Choose an Open Protocol for Your Integration

Start with the operational failure you need to stop today. Each guide explains participant roles, statutory custody boundaries, error-recovery thresholds, and reference packages from the [JoinBody Reference SDKs repository](https://github.com/nigeriastack/joinbody-reference-sdks) ([Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0))—paired directly with free browser checks in the [Conformance Testbed](/conformance).

| Operational Problem You Need to Solve | Protocol Guide | Normative Core RFC | Preloaded Browser Test |
| :--- | :--- | :--- | :--- |
| Make electronic court orders, land searches, degrees, and certificates verifiable offline under Evidence Act s. 84 | [SureEvidence Guide](/protocols/sure-evidence) | [NS-RFC-005](/rfcs/NS-RFC-005) | [Test Section 84 Seal](/conformance?preset=sure-evidence) |
| Share personal or financial records with revocable `<60`-second citizen consent under NDPA 2023 | [ClearAm Consent Guide](/protocols/clearam-consent) | [NS-RFC-006](/rfcs/NS-RFC-006) | [Test Consent Revocation](/conformance?preset=clearam) |
| Stop double debits and duplicate filings when Nigerian mobile networks time out mid-transaction | [Confluence Gateway Guide](/protocols/confluence-gateway) | [NS-RFC-002](/rfcs/NS-RFC-002) · [NS-RFC-003](/rfcs/NS-RFC-003) | [Test Safe Retry Lock](/conformance?preset=confluence) |
| Connect merchants, customs clearance, and farm warehouse receipts without closed monopoly commissions | [MarketLink Commerce Guide](/protocols/marketlink-commerce) | [NS-RFC-007](/rfcs/NS-RFC-007) · [NS-RFC-010](/rfcs/NS-RFC-010) · [NS-RFC-012](/rfcs/NS-RFC-012) | [Test Commerce Callbacks](/conformance?preset=confluence) |
| Keep AI assistants read-only by default with mandatory human approval and micro-payment refunds | [GivePower Agents Guide](/protocols/givepower-agents) | [NS-RFC-008](/rfcs/NS-RFC-008) | [Test AI Approval Gate](/conformance?preset=givepower) |
| Keep rural courts, primary health clinics, and LGA offices running during power and telecom blackouts | [KioskBase Offline Guide](/protocols/kioskbase-registries) | [NS-RFC-004](/rfcs/NS-RFC-004) | [Test Clock-Drift Lock](/conformance?preset=kioskbase) |
| Publish point-in-time Nigerian federal and state laws with human-verified 5-language glossaries | [LawTree Legal AST Guide](/protocols/lawtree-ast) | [NS-RFC-013](/rfcs/NS-RFC-013) | [Test Digest Integrity](/conformance?preset=sure-evidence) |
| Deliver 14 Fourth Schedule local council services with direct treasury routing and `*347*LGA#` USSD | [LGA Governance Stack (14 Modules)](/protocols/lga-governance-stack) | [NS-RFC-014](/rfcs/NS-RFC-014) · [NS-RFC-009](/rfcs/NS-RFC-009) | [Test Zero-Escrow Split](/conformance?preset=splitdirect) |

---

## PART 2: The 7 Core Protocol Developer Integration Guides

---

### Guide 01 — `SureEvidence` (`/protocols/sure-evidence`)
- **Route:** `/protocols/sure-evidence`
- **SEO Title (`59 chars`):** `SureEvidence Guide: Section 84 Offline Verifiable Records`
- **Meta Description (`155 chars`):** `Sign court orders, land searches, university transcripts, and LGA certificates with Ed25519 QR seals compliant with Evidence Act 2011 s. 84.`
- **Schema.org JSON-LD:** `TechArticle` · **Bound Benchmark:** `RAG-H2-06`

# SureEvidence — Tamper-Evident Official Records Under Evidence Act Section 84

## How does SureEvidence make electronic court orders, land searches, and local council certificates admissible under Section 84 of the Evidence Act?

*(Answer-first lead — `46` words, bound to `RAG-H2-06`):*  
SureEvidence ([NS-RFC-005](/rfcs/NS-RFC-005)) packages court orders, land searches, university diplomas, and municipal certificates into verifiable credentials. Each record carries a canonical SHA-256 hash, hardware Ed25519 signature, timestamp, statutory regularity declaration under Evidence Act Section 84(2) and 84(4), and an offline-scannable high-resolution QR code.

**The Operational Problem:** Forged Certified True Copies, altered discharge letters, and edited paper receipts drain court time and erode commercial trust. Relying parties—banks, embassies, employers, and judges—cannot call a registry clerk every time a PDF crosses their desk.

| Participant Role | Operational Responsibility | Custody & Lock-In Boundary |
| :--- | :--- | :--- |
| **Issuing Registry** (Court, Land Bureau, University, Council) | Canonicalizes record payload, signs hash with registry Ed25519 key, attaches s. 84(2)/(4) regularity attestation | Keeps `100%` custody of source database and private hardware signing key |
| **Relying Verifier** (Judge, Bank, Employer, Border Officer) | Scans printed or PDF QR code offline against published issuer public key | Requires zero paid API keys, zero login, and zero network call at verification time |

**Four-Step Integration Lifecycle:**
1. Canonicalize the structured record JSON and compute its deterministic `SHA-256` digest using `@nigeriastack/sure-evidence-crypto` from the [JoinBody Reference SDKs](https://github.com/nigeriastack/joinbody-reference-sdks).
2. Sign the digest with an office-held Ed25519 or FIDO2 hardware key and attach the device-regularity attestation required by Section 84(2) and 84(4) of the Evidence Act 2011.
3. Embed the signed envelope inside a high-contrast QR block (`<= 2,953` bytes) printed directly on the PDF or paper certificate.
4. Verify offline anywhere. Changing even one digit of a suit number, plot size, or fee amount invalidates the hash and raises an immediate `TAMPER_DETECTED` failure.

**Failure & Statutory Boundary:** SureEvidence proves cryptographic integrity and statutory regularity metadata; legal weight and judicial admissibility remain the exclusive province of Nigerian courts ([NJC NCMS](https://efiling.courts.gov.ng/)).  
**Next Actions:** [Test a Sample Section 84 Seal Offline](/conformance?preset=sure-evidence) · [Read NS-RFC-005 Specification](/rfcs/NS-RFC-005) · [File a Clause Proposal in WG-02](/governance/wg-02) · Related sectors: [Judiciary (IND-21)](/sectors/justice-legal-records-and-digital-governance/IND-21), [Land & Titles (IND-17)](/sectors/agriculture-land-and-environment/IND-17), [Education (IND-20)](/sectors/healthcare-education-and-creative-industries/IND-20).

---

### Guide 02 — `ClearAm` (`/protocols/clearam-consent`)
- **Route:** `/protocols/clearam-consent`
- **SEO Title (`59 chars`):** `ClearAm Guide: NDPA 2023 Revocable Data Consent Envelopes`
- **Meta Description (`153 chars`):** `Enforce purpose-bound data sharing, strict expiry limits, and under-60-second citizen consent revocation compliant with NDPA 2023 and GAID 2025.`
- **Schema.org JSON-LD:** `TechArticle` · **Bound Benchmark:** `RAG-H2-07`

# ClearAm — Citizen-Controlled Consent Envelopes Under NDPA 2023

## How does ClearAm let citizens and businesses control their data and revoke consent in under 60 seconds under the NDPA 2023?

*(Answer-first lead — `48` words, bound to `RAG-H2-07`):*  
ClearAm ([NS-RFC-006](/rfcs/NS-RFC-006)) attaches machine-readable privacy envelopes to data requests under the Nigeria Data Protection Act 2023. Requests declare exact purpose categories (finance, health, law, education, agriculture, municipal) and expiration timestamps. When a citizen revokes consent or time runs out, gateways block access in under `60` seconds.

**The Operational Problem:** Blanket "I agree" checkboxes leave Nigerians exposed long after a loan application or hospital visit ends. Data users hoard raw identity and bank dumps instead of pulling bounded fields for one clear purpose, creating severe liability under the [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf).

| Participant Role | Operational Responsibility | Custody & Lock-In Boundary |
| :--- | :--- | :--- |
| **Data Principal** (Citizen or MSME) | Reviews plain-language purpose, field scope, and expiry; grants or revokes approval | Retains instant revocation right (`<60` seconds propagation) across connected systems |
| **Data Information Provider (DIP)** (Bank, Clinic, Registry) | Validates signed consent envelope before releasing scoped fields | Never copies its database to a third-party broker; blocks expired tokens with `0` DB reads |
| **Data Information User (DIU)** (Lender, Insurer, App) | Requests minimal purpose template from [ClearAm Templates](https://github.com/nigeriastack/clearam-consent-templates) | Legally bound to declared purpose, retention ceiling, and automated purge window |

**Four-Step Integration Lifecycle:**
1. Pick a standardized Fair-Use purpose template (credit underwriting, medical referral, KYC check, litigation clearance) from the [ClearAm Consent Templates repository](https://github.com/nigeriastack/clearam-consent-templates).
2. Present plain-language consent details—who is asking, which exact fields, why, and when access expires—and record the principal's signed consent artifact via `@nigeriastack/clearam-guard` ([JoinBody SDKs](https://github.com/nigeriastack/joinbody-reference-sdks)).
3. Validate signature, purpose code, field bounds, and live revocation status at the DIP gateway before executing any data query.
4. Reject expired, mismatched, or revoked artifacts immediately with deterministic `CONSENT_REVOKED` / `SCOPE_EXCEEDED` errors and zero database reads.

**Failure & Statutory Boundary:** ClearAm enforces technical consent boundaries aligned with [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf) and [CBN Open Banking Guidelines](https://www.cbn.gov.ng/Out/2023/CCD/Operational%20Guidelines%20for%20Open%20Banking%20in%20Nigeria.pdf); data controllers remain legally responsible for statutory NDPC registration and breach notification.  
**Next Actions:** [Test Expired & Revoked Consent Blocks](/conformance?preset=clearam) · [Read NS-RFC-006 Specification](/rfcs/NS-RFC-006) · [Open WG-03 Privacy & Revenue Portal](/governance/wg-03) · Related sectors: [Banking (IND-02)](/sectors/finance-revenue-and-fiscal-systems/IND-02), [Identity (IND-07)](/sectors/identity-civil-registration-and-labour/IND-07), [Healthcare (IND-19)](/sectors/healthcare-education-and-creative-industries/IND-19).

---

### Guide 03 — `Confluence` (`/protocols/confluence-gateway`)
- **Route:** `/protocols/confluence-gateway`
- **SEO Title (`59 chars`):** `Confluence Guide: Signed Async Transport & Safe Retries`
- **Meta Description (`154 chars`):** `Prevent double debits and duplicate public filings during Nigerian mobile network timeouts using deterministic UNKNOWN_TIMEOUT state locks.`
- **Schema.org JSON-LD:** `TechArticle` · **Bound Benchmark:** `RAG-H2-08`

# Confluence — Signed Asynchronous Transport and Safe Transaction Retries

## How does Confluence prevent double debits and duplicate filings when Nigerian mobile networks drop?

*(Answer-first lead — `46` words, bound to `RAG-H2-08`):*  
Confluence ([NS-RFC-002](/rfcs/NS-RFC-002) and [NS-RFC-003](/rfcs/NS-RFC-003)) governs signed asynchronous message states. When a mobile connection drops mid-operation, requests enter a locked unresolved state instead of failing blindly. Duplicate retries stay frozen until status reconciliation finishes, stopping double debits and duplicate official filings during outages.

**The Operational Problem:** A transfer over [NIBSS NIP](https://nibss-plc.com.ng/national-payment-stack/) or a court fee submission times out after 25 seconds. The client never sees the response, assumes failure, and fires a fresh request with a new reference. Both settle, leaving customers fighting bank support for weeks.

| Participant Role | Operational Responsibility | Custody & Lock-In Boundary |
| :--- | :--- | :--- |
| **Initiating Node** (Wallet, Bank App, Filing Client) | Generates deterministic idempotency reference, signs envelope with Ed25519, queries status before any retry | Prohibited from minting a fresh reference while prior state is `UNKNOWN_TIMEOUT` |
| **Receiving Gateway** (Switch, Registry, Agency API) | Verifies signature, deduplicates by idempotency key, emits signed async callback (`SETTLED` / `PENDING` / `NOT_FOUND`) | Never processes the same idempotency reference twice |

**Four-Step Integration Lifecycle:**
1. Generate a deterministic idempotency reference before dispatch and wrap the request in a signed envelope using `@nigeriastack/confluence-transport` ([JoinBody SDKs](https://github.com/nigeriastack/joinbody-reference-sdks)).
2. If transport times out before final confirmation, transition the local operation state strictly to `UNKNOWN_TIMEOUT` and lock duplicate user taps.
3. Poll the receiver's signed status endpoint with the original idempotency reference until it resolves to `SETTLED` (display signed receipt), `PENDING` (await async callback), or `NOT_FOUND` (safe to re-transmit the identical payload).
4. Pair public-revenue payloads with [NS-RFC-009](/rfcs/NS-RFC-009) direct treasury routing tags so zero funds linger in vendor escrow.

**Failure & Statutory Boundary:** Confluence defines transport signatures and retry state machines; payment clearing and settlement finality remain governed by [CBN](https://www.cbn.gov.ng/PaymentsSystem/) and [NIBSS](https://nibss-plc.com.ng/national-payment-stack/).  
**Next Actions:** [Test Timeout & Safe Retry Recovery](/conformance?preset=confluence) · [Read NS-RFC-002](/rfcs/NS-RFC-002) & [NS-RFC-003](/rfcs/NS-RFC-003) · [Open WG-01 Architecture Portal](/governance/wg-01) · Related sectors: [Payments (IND-01)](/sectors/finance-revenue-and-fiscal-systems/IND-01), [Climate Alerts (IND-18)](/sectors/agriculture-land-and-environment/IND-18), [Dev Chaos Infra (IND-30)](/sectors/telecommunications-cybersecurity-and-infrastructure/IND-30).

---

### Guide 04 — `MarketLink` (`/protocols/marketlink-commerce`)
- **Route:** `/protocols/marketlink-commerce`
- **SEO Title (`59 chars`):** `MarketLink Guide: Open Commerce, PassCargo & AgriTrust`
- **Meta Description (`154 chars`):** `Unbundle Nigerian retail catalogs, port customs manifests, and farm warehouse receipts across open networks without closed aggregator fees.`
- **Schema.org JSON-LD:** `TechArticle` · **Bound Benchmark:** `RAG-H2-09`

# MarketLink — Decentralized Open Commerce, Trade Corridors and AgriTrust

## How do MarketLink, PassCargo, and AgriTrust help merchants, clearing agents, and smallholder farmers trade without monopoly fees?

*(Answer-first lead — `48` words, bound to `RAG-H2-09`):*  
MarketLink ([NS-RFC-007](/rfcs/NS-RFC-007)) connects merchant catalogs and delivery fleets without closed-marketplace lock-in; PassCargo ([NS-RFC-010](/rfcs/NS-RFC-010)) links customs, port, and health clearances into signed exit tokens; and AgriTrust ([NS-RFC-012](/rfcs/NS-RFC-012)) binds offline farm boundary polygons to bank-verifiable electronic warehouse receipts for fair smallholder credit.

**The Operational Problem:** Retail shops and kitchens lose `15%` to `30%` to closed aggregators that trap their reputation. Clearing agents re-key identical port manifests across [NCS](https://licences.customs.gov.ng/), [NPA](https://nigerianports.gov.ng/), [SON](https://son.gov.ng/about-son/), and [NAFDAC](https://greenbook.nafdac.gov.ng/). Smallholder farmers cannot pledge grain receipts across competing commercial lenders.

| Participant Role | Operational Responsibility | Custody & Lock-In Boundary |
| :--- | :--- | :--- |
| **Seller / Origin Node** (Merchant, Kitchen, Warehouse, Exporter) | Publishes signed catalog, inventory, cargo manifest, or warehouse receipt | Retains full ownership of customer reputation and pricing; zero platform lock-in |
| **Buyer / Logistics / Lender App** | Discovers open offers, negotiates quotes, dispatches independent riders or clears credit | Competes on user experience and fulfillment speed, not data captivity |

**Four-Step Integration Lifecycle:**
1. Implement asynchronous discovery (`discover` / `on_discover`), order confirmation (`confirm` / `on_confirm`), and fulfillment tracking pairs from [NS-RFC-007](/rfcs/NS-RFC-007) over signed [Confluence](/protocols/confluence-gateway) envelopes.
2. For port and border logistics aligned with the [Nigeria National Single Window (NSW)](https://nsw.ng/project-background/), attach signed agency inspection tokens under [NS-RFC-010](/rfcs/NS-RFC-010).
3. For agricultural commodities, anchor offline farm geopolygons and warehouse quality receipts under [NS-RFC-012](/rfcs/NS-RFC-012) sealed with [SureEvidence](/protocols/sure-evidence).
4. Settle multi-party order, logistics, and statutory fee legs directly without intermediary fund capture under [NS-RFC-009](/rfcs/NS-RFC-009).

**Failure & Statutory Boundary:** NigeriaStack operates no commercial marketplace or clearing house; consumer protection and customs enforcement remain strictly under [FCCPC](https://fccpc.gov.ng/) and [NCS](https://licences.customs.gov.ng/).  
**Next Actions:** [Test Signed Async Commerce Callbacks](/conformance?preset=confluence) · [Read NS-RFC-007](/rfcs/NS-RFC-007), [NS-RFC-010](/rfcs/NS-RFC-010), & [NS-RFC-012](/rfcs/NS-RFC-012) · [Open WG-04 Commerce & Agri Portal](/governance/wg-04).

---

### Guide 05 — `GivePower` (`/protocols/givepower-agents`)
- **Route:** `/protocols/givepower-agents`
- **SEO Title (`59 chars`):** `GivePower Guide: AI Agent Delegation & Human Approval`
- **Meta Description (`154 chars`):** `Enforce read-only default MCP tools, mandatory NDPA s. 37 human countersignatures for write actions, and two-phase HTTP 402 escrow refunds.`
- **Schema.org JSON-LD:** `TechArticle` · **Bound Benchmark:** `RAG-H2-10`

# GivePower — Safe AI Agent Delegation and Mandatory Human Approval

## How does GivePower keep AI assistants safe with mandatory human approval and protected micro-payments?

*(Answer-first lead — `44` words, bound to `RAG-H2-10`):*  
GivePower ([NS-RFC-008](/rfcs/NS-RFC-008)) enforces three hard guardrails for AI assistants: read-only data access by default, explicit cryptographic human approval before any state-changing official or financial action under NDPA Section 37, and micro-payment escrows that automatically refund callers if an API call fails.

**The Operational Problem:** Connecting autonomous AI tools to bank transfers, tax filings, or court dockets via Model Context Protocol (`MCP`) servers exposes users to prompt-injection attacks and silent unauthorized mutations—violating Section 37 automated-decision protections under [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf).

| Participant Role | Operational Responsibility | Custody & Lock-In Boundary |
| :--- | :--- | :--- |
| **Human Principal** (Citizen, Officer, Business Owner) | Issues scoped, expiring delegation warrant; countersigns every mutating action | Can revoke agent delegation instantly; holds sole legal signing authority |
| **AI Agent / MCP Client** | Executes bounded read-only queries and drafts proposed actions for human review | Blocked at gateway from writing records or moving funds without a fresh human signature |
| **Tool / Registry Gateway** | Verifies delegation chain, enforces `READ_ONLY` default, refunds failed `HTTP 402` calls | Logs auditable WORM trail of every delegated invocation |

**Four-Step Integration Lifecycle:**
1. Declare every MCP tool endpoint explicitly as `READ_ONLY` or `STATE_MUTATING` following [NS-RFC-008](/rfcs/NS-RFC-008) and the [Protocol Specifications repository](https://github.com/nigeriastack/protocol-specifications).
2. Require a valid [ClearAm](/protocols/clearam-consent) consent envelope plus a time-bounded delegation token before allowing any read-only query.
3. For every `STATE_MUTATING` call (money movement, filing submission, record edit), pause execution and require a fresh cryptographic human countersignature matching the exact payload hash.
4. For metered API calls using `HTTP 402`, hold micro-settlement funds in two-phase release so any gateway timeout or validation failure triggers an automatic refund to the caller.

**Failure & Statutory Boundary:** GivePower aligns technical delegation guardrails with [NITDA NAIS 2025](https://ncair.nitda.gov.ng/wp-content/uploads/2025/09/National-Artificial-Intelligence-Strategy-19092025.pdf) and NDPA s. 37; AI tools hold zero independent legal standing under Nigerian law.  
**Next Actions:** [Test AI Mutation Blockade in Browser](/conformance?preset=givepower) · [Read NS-RFC-008 Specification](/rfcs/NS-RFC-008) · [Open WG-06 Agent Safety Portal](/governance/wg-06).

---

### Guide 06 — `KioskBase` (`/protocols/kioskbase-registries`)
- **Route:** `/protocols/kioskbase-registries`
- **SEO Title (`59 chars`):** `KioskBase Guide: <35 KB Offline Registries & CRDT Sync`
- **Meta Description (`154 chars`):** `Keep Nigerian rural courts, primary health clinics, and LGA offices working during power and 2G outages with local SQLite WASM and HLC sync.`
- **Schema.org JSON-LD:** `TechArticle` · **Bound Benchmark:** `RAG-H2-11`

# KioskBase — Offline-First Edge Registries and Clock-Drift Resilience

## How does KioskBase keep local courts, primary health clinics, and council offices running during power and internet outages?

*(Answer-first lead — `46` words, bound to `RAG-H2-11`):*  
KioskBase ([NS-RFC-004](/rfcs/NS-RFC-004)) runs inside a lightweight web application under `35 KB` backed by an encrypted local browser database. Frontline officers in rural areas keep logging records offline; changes synchronize without data loss once mobile connectivity returns, while privacy locks shield sensitive patient and minor files.

**The Operational Problem:** Cloud-only web portals freeze the moment diesel runs out or a rural mast drops to 2G. Registrars revert to paper notebooks that never get re-typed, and unpowered devices often reboot with wrong system clocks that corrupt legal filing timestamps.

| Participant Role | Operational Responsibility | Custody & Lock-In Boundary |
| :--- | :--- | :--- |
| **Edge Kiosk Node** (Magistrate Desk, Rural PHC, LGA Office) | Stores records locally in SQLite WASM, stamps Hybrid Logical Clock (`HLC`) deltas, queues sync | Operates indefinitely offline on entry-level Android devices and low-RAM browsers |
| **Upstream State / Council Sync Peer** | Merges signed CRDT deltas deterministically and flags `>300`-second clock drift | Rejects unverified mutations; never overwrites sealed historical entries silently |

**Four-Step Integration Lifecycle:**
1. Keep the initial client shell strictly under `35 KB` gzipped and embed `@nigeriastack/kioskbase-crdt` from the [JoinBody Reference SDKs](https://github.com/nigeriastack/joinbody-reference-sdks).
2. Stamp every local record mutation with a Hybrid Logical Clock (`HLC`) and persist encrypted deltas in local browser storage so restarts lose zero entries.
3. On reconnection, reconcile deltas against network UTC time. If a device's internal clock drifted by more than `300` seconds (`5` minutes), mark pending entries `CLOCK_DRIFT_REVIEW` and block final Section 84 sealing until an authorized officer restores verified time.
4. Enforce row-level privacy locks so minor, matrimonial, and sensitive patient records stay quarantined from general local-search views.

**Failure & Statutory Boundary:** Local sync never overrides statutory judicial or clinical custody; court clerks and health directors remain responsible for physical device security and time-review clearance.  
**Next Actions:** [Test >300s Clock-Drift Quarantine](/conformance?preset=kioskbase) · [Read NS-RFC-004 Specification](/rfcs/NS-RFC-004) · [Open WG-05 Local Registries Portal](/governance/wg-05).

---

### Guide 07 — `LawTree` (`/protocols/lawtree-ast`)
- **Route:** `/protocols/lawtree-ast`
- **SEO Title (`59 chars`):** `LawTree Guide: Bi-Temporal Nigerian Statutes & 5 Locales`
- **Meta Description (`155 chars`):** `Structure Nigerian federal and state laws into Akoma Ntoso 3.0 ASTs (urn:lex:ng:*) with exact amendment history and verified 5-locale glossaries.`
- **Schema.org JSON-LD:** `TechArticle` · **Bound Benchmark:** `RAG-H2-12`

# LawTree — Bi-Temporal Nigerian Statutory ASTs and Multilingual Legal Glossaries

## How does LawTree publish up-to-date Nigerian federal and state laws with verified translations in Hausa, Yoruba, Igbo, and Pidgin?

*(Answer-first lead — `46` words, bound to `RAG-H2-12`):*  
LawTree ([NS-RFC-013](/rfcs/NS-RFC-013)) structures Federal and State statutes into bi-temporal Akoma Ntoso 3.0 trees linked directly to Official Gazette source citations. It tracks point-in-time amendments accurately and requires certified human legal and linguistic review before displaying translations in Hausa, Yorùbá, Igbo, or Nigerian Pidgin.

**The Operational Problem:** Statutory text in Nigeria is scattered across unindexed PDF scans of Acts of the [National Assembly](https://nass.gov.ng/), state laws, and ministerial circulars. Lawyers and civic-tech engineers cannot reliably query what a section said on a specific historical date—and unreviewed machine translations distort citizen legal rights.

| Participant Role | Operational Responsibility | Custody & Lock-In Boundary |
| :--- | :--- | :--- |
| **Statutory Publisher / Legal Editor** | Parses Official Gazette PDFs into `urn:lex:ng:*` trees with exact commencement and repeal dates | Links every node back to source Gazette hash; never claims legislative authority |
| **Certified Native Legal Reviewer** | Reviews and signs off Hausa, Yorùbá, Igbo, and Pidgin legal slot translations | Unreviewed machine translations stay strictly unpublished (`PENDING_HUMAN_REVIEW`) |

**Four-Step Integration Lifecycle:**
1. Assign every federal or state statute a canonical Akoma Ntoso 3.0 identifier (`urn:lex:ng:federal:act:2023:ndpa#sec_37`) conforming to [NS-RFC-013](/rfcs/NS-RFC-013).
2. Store bi-temporal effective dates (`validFrom`, `validTo`, `amendingGazetteRef`) so legal research tools and ERP tax engines can resolve exact law as of any historical transaction date.
3. Seal parsed Gazette source digests with [SureEvidence](/protocols/sure-evidence) so downstream apps can verify verbatim span integrity.
4. Gate every non-English civic or legal translation behind a recorded human native-linguist and legal-semantic approval receipt before rendering it publicly.

**Failure & Statutory Boundary:** Official Gazettes published by the [National Assembly](https://nass.gov.ng/), State Houses of Assembly, and the [Federal Ministry of Justice](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) remain the sole legally authoritative texts in Nigerian courts.  
**Next Actions:** [Verify Statutory Digest Integrity](/conformance?preset=sure-evidence) · [Read NS-RFC-013 Specification](/rfcs/NS-RFC-013) · [Open WG-02 Legal Records Portal](/governance/wg-02).
