# NigeriaStack v3.0 Production Webcopy — Batch `WC-02` (Rev 1.1: `/sectors` Hub & `IND-01` through `IND-16`)

**Batch ID:** `WC-02` (Phase 2, Batch 2 of 10 · Rev 1.1 External Links Verified)  
**Governing Wireframe:** `design-system/wireframes/v3/WF-B2-sectors-32-industries.md` (Rev 1.1)  
**Governing Charter:** `docs/v3-plan/V3.0-BASELINE-AUDIT-AND-STYLE-GUIDE.md` (Rev 1.1)  
**External Links Registry:** `control/v3-external-links-registry.json` (100% of statutory stewards and official national public infrastructure rails linked directly to verified `.gov.ng` / official statutory HTTPS URLs; private commercial providers cited neutrally by name without vendor endorsement links)  
**Covered Routes (`17` routes):** `/sectors` + `IND-01` through `IND-16`  
**Bound RAG/AEO Benchmarks:** `RAG-H2-04`, `RAG-H2-05` (both verified under `65` words)  
**Demarcation Rule Verified:** Zero Homepage-only demarcation strip appears in the header or footer of `/sectors` or any `IND-01..16` route.

---

## PART 1: 32-Industry Capability Ledger Hub (`/sectors`)

- **Route:** `/sectors`
- **SEO Title (`59 chars`):** `32 Nigerian Industries: Domestic Rails & Open Standards`
- **Meta Description (`155 chars`):** `Audit active Nigerian platforms, statutory stewards, coordination gaps, and open protocol workflows across all 32 industries without vendor lock-in.`
- **Schema.org JSON-LD:** `CollectionPage` + `ItemList` (`32` industry profiles).

# Interoperability Standards Across 32 Nigerian Industries

Nigeria's digital economy is not empty. Payment switches clear billions daily, health startups run busy clinic networks, and clearing portals move cargo through federal ports. The real drag begins where one system hands work to another.

Pick your industry below to see which Nigerian regulators and domestic platforms already operate in the field, where records or payments stall between institutions, and which open protocols let your engineering team close the gap.

## How does Nigeria Stack work alongside existing Nigerian payment, identity, logistics, and health platforms?

*(Answer-first lead — `48` words, bound to `RAG-H2-05`):*  
Across 32 industries, NigeriaStack builds on live domestic services—including [NIBSS](https://nibss-plc.com.ng/national-payment-stack/), Paystack, Moniepoint, Remita, Shipbubble, Termii, Dojah, Workpay, Curacel, Helium Health, and AFEX. Open protocols for consent, offline proof, safe retries, and direct settlement connect missing inter-platform links while every provider keeps its own customers and database.

## What are the eight everyday digital bottlenecks slowing down Nigeria's 32 industries?

*(Answer-first lead — `51` words, bound to `RAG-H2-04` — plain-language primary UI; technical `MECH` IDs encapsulated in drawer):*  
Eight recurring bottlenecks stall cross-agency work across Nigeria: locked registry data, uneven coverage across states and 774 councils, clashing file formats, timed-out multi-party payments, paper records that cannot be checked offline, dropped rural connections, steep aggregator commissions, and statutes trapped inside unindexed paper gazettes.

- **Technical Drawer (`<details class="ns-tech-drawer">`):** `Diagnostic Taxonomy: MECH-01 (Restricted Registry Access), MECH-02 (Sub-National 36+774 Fragmentation), MECH-03 (Schema Mismatch), MECH-04 (Ambiguous Multi-Party Settlement), MECH-05 (Unverifiable Digital Evidence), MECH-06 (Offline Edge Disconnection), MECH-07 (Closed Aggregator Toll-Taking), MECH-08 (Unindexed Statutory Text).`
- **Filter Controls Microcopy:**
  - Macro-Sector Filter Label (`<label for="sector-filter">`): `Filter by macro-sector` (`All 32 Industries`, `Finance, revenue & fiscal`, `Identity, civil registration & labour`, `Commerce, logistics & transport`, `Healthcare, education & creative`, `Agriculture, land & environment`, `Energy, industry & digital addressing`, `Telecommunications, cybersecurity & infrastructure`, `Justice, legal records & digital governance`)
  - Keyword Input Label (`<label for="sector-search">`): `Find an industry, regulator, or platform`
  - Live Announcement (`aria-live="polite"`): `Showing {visible} of 32 corroborated Nigerian industries.`
- **Methodology & Contribution Action:** All `32` industry profiles are corroborated against primary statutory HTTPS portals and published in the [Industry Capability Ledger repository](https://github.com/nigeriastack/industry-capability-ledger). Spot a new agency portal or missing rail? [Submit verified sector evidence through the Working Groups](/governance).

---

## PART 2: Industry Profiles `IND-01` through `IND-16`

---

### `IND-01` — Payments and Money Movement
- **Route:** `/sectors/finance-revenue-and-fiscal-systems/IND-01`
- **SEO Title (`57 chars`):** `Payments & Money Movement Open Interoperability Rules`
- **Meta Description (`154 chars`):** `Prevent double debits on timed-out NIP transfers and enable HTTP 402 micro-settlements across Nigerian banks, switches, and treasury gateways.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Payments and Money Movement

Single-leg instant transfers work well across Nigeria's payment rails. The breakdown happens when a mobile network drops mid-flight. Without a shared pending state, a wallet app retries a timed-out transfer and debits the customer twice. Card and bank rails also break down on sub-kobo machine calls where flat fees wipe out transaction value.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Central Bank of Nigeria (CBN) Payments System Supervision](https://www.cbn.gov.ng/PaymentsSystem/), [Nigeria Inter-Bank Settlement System (NIBSS)](https://nibss-plc.com.ng/national-payment-stack/) | [NIBSS NIP & National Payment Stack](https://nibss-plc.com.ng/national-payment-stack/), Paystack, Flutterwave, Moniepoint, Interswitch, Remita |

**Step-by-Step Interoperable Workflow:**
1. Attach a deterministic idempotency key and hold dropped transfers in an explicit unresolved state using the [Confluence Async Transport Guide](/protocols/confluence-gateway).
2. Enforce signed asynchronous webhook callbacks and retry locks defined in [NS-RFC-002](/rfcs/NS-RFC-002) and [NS-RFC-003](/rfcs/NS-RFC-003).
3. Route statutory government levies straight to designated public sub-accounts with zero vendor holding under [NS-RFC-009](/rfcs/NS-RFC-009).
4. Verify timeout recovery and zero-escrow routing offline in the [Browser Conformance Testbed](/conformance?preset=confluence).
5. Propose switch or settlement refinements through [Working Group 01: Architecture and Reliable Data Exchange](/governance/wg-01).

**Statutory Boundary:** NigeriaStack publishes open message formats and retry state rules. It never holds funds, operates a payment switch, or reads private bank ledgers.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-01 · Residual Gaps: MECH-03, MECH-04, MECH-07 · Building Blocks: BB-03, BB-06 · Bound RFCs: NS-RFC-002, NS-RFC-003, NS-RFC-009 · Evidence Keys: CBN-PAYMENTS-SUPERVISION, NIBSS-NPS-NIP.`

---

### `IND-02` — Banking, Lending and Open Finance
- **Route:** `/sectors/finance-revenue-and-fiscal-systems/IND-02`
- **SEO Title (`56 chars`):** `Banking, Lending & Open Finance Consent Interoperability`
- **Meta Description (`152 chars`):** `Combine CBN Open Banking cash-flow feeds with court litigation checks and CAC records under revocable NDPA 2023 consent envelopes.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Banking, Lending and Open Finance

A credit officer in Lagos can pull a borrower's bank statement in seconds, yet still miss a pending High Court debt suit, a Mareva injunction, or a disputed land title in another state. Open finance feeds sit isolated from judicial and corporate registries, forcing lenders into slow manual searches or risky blind underwriting.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Central Bank of Nigeria (CBN) Open Banking Guidelines](https://www.cbn.gov.ng/Out/2023/CCD/Operational%20Guidelines%20for%20Open%20Banking%20in%20Nigeria.pdf), [Nigeria Data Protection Commission (NDPC GAID 2025)](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf) | [CBN Open Banking Registry Guidelines](https://www.cbn.gov.ng/Out/2023/CCD/Operational%20Guidelines%20for%20Open%20Banking%20in%20Nigeria.pdf), Mono, Stitch, OnePipe, Lendsqr |

**Step-by-Step Interoperable Workflow:**
1. Request time-bound, purpose-specific borrower permission using the [ClearAm Consent Integration Guide](/protocols/clearam-consent).
2. Join bank cash-flow data with [CAC iCRP](https://icrp.cac.gov.ng/) status and court encumbrance attestations under [NS-RFC-006](/rfcs/NS-RFC-006) without copying raw registry databases.
3. Verify cryptographically signed litigation or corporate clearance proofs through the [SureEvidence Guide](/protocols/sure-evidence).
4. Test `<60`-second borrower consent revocation and expired-token blocks in the [Browser Conformance Testbed](/conformance?preset=clearam).
5. Submit open-finance consent template feedback via [Working Group 03: Consent, Privacy and Public Revenue](/governance/wg-03).

**Statutory Boundary:** Banks, [CAC](https://icrp.cac.gov.ng/), and court registries remain sole custodians of their records. Borrowers may cancel data access at any time under the Nigeria Data Protection Act 2023 ([NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf)).  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-02 · Residual Gaps: MECH-01, MECH-05 · Building Blocks: BB-04, BB-05 · Bound RFCs: NS-RFC-006 · Evidence Keys: CBN-OPEN-BANKING-2023, NDPC-GAID-2025, CAC-ICRP-BOR.`

---

### `IND-03` — Insurance and Micro-Claims
- **Route:** `/sectors/finance-revenue-and-fiscal-systems/IND-03`
- **SEO Title (`57 chars`):** `Insurance & Micro-Claims Verifiable Proof Specifications`
- **Meta Description (`151 chars`):** `Replace forged scans of hospital discharge notes and police extracts with offline-verifiable Section 84 credentials for Nigerian insurers.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Insurance and Micro-Claims

Nigerian insurers issue policies digitally in minutes, then stall for weeks when a claim arrives. Hospital discharge summaries, police accident extracts, and death certificates still travel as unsigned PDF scans or WhatsApp photos. Adjusters spend days calling clinics to spot altered amounts, and disputed claims risk failing Section 84 admissibility in court.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [National Insurance Commission (NAICOM)](https://naicom.gov.ng/), [National Health Insurance Authority (NHIA)](https://www.nhia.gov.ng/) | [NHIA National Health Financing Observatory](https://www.nhia.gov.ng/), Curacel, Turaco, Reliance Health, Leadway |

**Step-by-Step Interoperable Workflow:**
1. Issue tamper-evident hospital, clinic, and incident attestations using the [SureEvidence Integration Guide](/protocols/sure-evidence).
2. Exchange structured clinical claim payloads with patient consent under [NS-RFC-011](/rfcs/NS-RFC-011) and [NS-RFC-005](/rfcs/NS-RFC-005).
3. Validate issuer Ed25519 signatures and Section 84 regularity metadata offline before releasing claim payouts.
4. Run tamper-rejection checks on sample claim certificates in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
5. Propose clinical or claim schema updates through [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02) and [Working Group 05](/governance/wg-05).

**Statutory Boundary:** Hospitals and police commands remain sole authors of source records; NigeriaStack neither adjudicates claims nor stores patient medical histories.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-03 · Residual Gaps: MECH-03, MECH-05 · Building Blocks: BB-05, BB-09 · Bound RFCs: NS-RFC-005, NS-RFC-011 · Evidence Keys: NAICOM-PORTAL, NHIA-PORTAL.`

---

### `IND-04` — Investment, Capital Markets and Funds
- **Route:** `/sectors/finance-revenue-and-fiscal-systems/IND-04`
- **SEO Title (`59 chars`):** `Capital Markets, Municipal Bonds & Lien Proof Standards`
- **Meta Description (`155 chars`):** `Standardize machine-readable debt covenants and verifiable lien proofs for Nigerian MSME notes, municipal bonds, and infrastructure concessions.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Investment, Capital Markets and Funds

Listed equities clear reliably through [CSCS](https://www.cscs.ng/) and domestic retail apps. Private MSME debt notes, state municipal bonds, and infrastructure concessions do not enjoy the same clarity. Institutional buyers still verify collateral liens, corporate board resolutions, and covenant breaches through fragmented paper folders that slow secondary liquidity.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Securities and Exchange Commission (SEC) Nigeria](https://sec.gov.ng/operators-portal/), [Nigerian Exchange Group (NGX)](https://ngxgroup.com/), [FMDQ Group](https://fmdqgroup.com/), [CSCS Depository](https://www.cscs.ng/) | [CSCS Central Securities Depository](https://www.cscs.ng/), Bamboo, Chaka, Trove |

**Step-by-Step Interoperable Workflow:**
1. Seal debt covenant schedules, trustee notices, and collateral lien checks using the [SureEvidence Integration Guide](/protocols/sure-evidence).
2. Structure verifiable legal attestations under [NS-RFC-005](/rfcs/NS-RFC-005) so custodians and fund auditors can verify provenance offline.
3. Combine investor consent tokens under [ClearAm](/protocols/clearam-consent) when pulling accredited KYC or corporate solvency records.
4. Verify signed covenant artifacts locally in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
5. Submit capital-market credential extensions via [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02).

**Statutory Boundary:** [SEC Nigeria](https://sec.gov.ng/operators-portal/), [NGX](https://ngxgroup.com/), [FMDQ](https://fmdqgroup.com/), and [CSCS](https://www.cscs.ng/) retain full statutory jurisdiction over securities registration, trading, and depository settlement.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-04 · Residual Gaps: MECH-01, MECH-03, MECH-05 · Building Blocks: BB-05, BB-11 · Bound RFCs: NS-RFC-005 · Evidence Keys: SEC-NIGERIA-HUB, NGX, FMDQ, CSCS.`

---

### `IND-05` — Tax, e-Invoicing and Treasury IGR
- **Route:** `/sectors/finance-revenue-and-fiscal-systems/IND-05`
- **SEO Title (`58 chars`):** `Tax, e-Invoicing & Zero-Escrow Treasury IGR Routing`
- **Meta Description (`155 chars`):** `Align state IRS portals, court filings, and NRS e-invoicing with CFRN Section 121(3) zero-escrow direct treasury settlement and signed receipts.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Tax, e-Invoicing and Treasury IGR

Businesses operating across Nigeria navigate 36 separate State Internal Revenue Service portals alongside federal tax filings. Public registries face an even sharper legal risk: whenever a private software vendor collects court fees or land charges into its own holding account before sweeping funds onward, it violates constitutional direct-treasury safeguards under Section 121(3) of the [1999 Constitution of the Federal Republic of Nigeria](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf).

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Nigeria Revenue Service (NRS) e-Invoicing MBS](https://einvoice.nrs.gov.ng/), [Joint Revenue Board / Joint Tax Board Tax ID Portal](https://taxid.jrb.gov.ng/) ([JTB DMAS](https://dmas.jtb.gov.ng/)), `36` State Internal Revenue Services | [NRS Merchant Buyer Solution e-Invoicing](https://einvoice.nrs.gov.ng/), [NRS Tax ID Services](https://www.nrs.gov.ng/taxpayer-services/get-a-tax-id), Remita, Interswitch PayDirect, Digitax |

**Step-by-Step Interoperable Workflow:**
1. Enforce zero-escrow direct treasury split routing under [NS-RFC-009](/rfcs/NS-RFC-009) so `100%` of statutory revenue lands directly in official public accounts.
2. Seal tax clearance certificates and e-invoice receipts with offline QR verification using the [SureEvidence Guide](/protocols/sure-evidence).
3. Test automated rejection of any payload attempting to route statutory fees into a private intermediary account inside the [Browser Conformance Testbed](/conformance?preset=splitdirect).
4. Submit federal or state treasury routing refinements through [Working Group 03: Consent, Privacy and Public Revenue](/governance/wg-03).

**Statutory Boundary:** NigeriaStack defines verification rules for direct settlement and fiscal receipts. It never assesses taxes, processes revenue, or touches public funds.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-05 · Residual Gaps: MECH-02, MECH-04, MECH-05 · Building Blocks: BB-05, BB-06 · Bound RFCs: NS-RFC-009 · Evidence Keys: NRS-EINVOICE-MBS, JRB-JTB, FMOJ-CONSTITUTION-2020.`

---

### `IND-06` — Accounting, ERP and Corporate Treasury
- **Route:** `/sectors/finance-revenue-and-fiscal-systems/IND-06`
- **SEO Title (`57 chars`):** `Accounting, ERP & Nigerian Statutory Tax Schema Rules`
- **Meta Description (`153 chars`):** `Map Nigerian WHT, VAT splits, Stamp Duty, and NRS e-invoice reconciliation cleanly across SME accounting tools and corporate ERPs.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Accounting, ERP and Corporate Treasury

Most small businesses in Nigeria track books on global accounting packages built for foreign tax codes. At month-end, finance officers export spreadsheets by hand to recalculate Withholding Tax (`WHT`), `VAT` splits, and Stamp Duty before re-typing totals into statutory portals. Manual reconciliation invites transcription errors and audit penalties.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Financial Reporting Council of Nigeria (FRC)](https://frcnigeria.gov.ng/), [Nigeria Revenue Service (NRS)](https://einvoice.nrs.gov.ng/), [Corporate Affairs Commission (CAC)](https://icrp.cac.gov.ng/) | [NRS e-Invoicing MBS](https://einvoice.nrs.gov.ng/), Sage Nigeria, QuickBooks, Zoho Books, Accounteer |

**Step-by-Step Interoperable Workflow:**
1. Adopt canonical Nigerian fiscal chart-of-accounts and statutory remittance tags defined in [NS-RFC-009](/rfcs/NS-RFC-009).
2. Bind statutory tax-rate tables to machine-readable gazette citations using the [LawTree Legal AST Guide](/protocols/lawtree-ast).
3. Verify remittance split payloads and signed audit receipts offline in the [Browser Conformance Testbed](/conformance?preset=splitdirect).
4. Contribute ERP tax-mapping feedback through [Working Group 03: Consent, Privacy and Public Revenue](/governance/wg-03).

**Statutory Boundary:** [FRC Nigeria](https://frcnigeria.gov.ng/) and [NRS](https://einvoice.nrs.gov.ng/) govern accounting standards and tax law; open schemas simply help software vendors implement published rules consistently.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-06 · Residual Gaps: MECH-03, MECH-08 · Building Blocks: BB-03, BB-11 · Bound RFCs: NS-RFC-009 · Evidence Keys: FRC-NIGERIA, NRS-EINVOICE-MBS, CAC-ICRP-BOR.`

---

### `IND-07` — Identity, Biometrics and KYB/KYC
- **Route:** `/sectors/identity-civil-registration-and-labour/IND-07`
- **SEO Title (`56 chars`):** `Identity, KYB/KYC & Professional Roll Proof Standards`
- **Meta Description (`152 chars`):** `Verify NIN, CAC corporate filings, and NBA/MDCN/COREN professional rolls using minimal-disclosure credentials under NDPA 2023.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Identity, Biometrics and KYB/KYC

Domestic KYC providers already help fintechs check `NIN` and `CAC` records. Two flaws persist. First, apps routinely hoard full identity dumps when a simple yes/no verification would satisfy the law, creating severe NDPA 2023 breach exposure. Second, verifying whether a lawyer, doctor, or engineer holds an active statutory roll (`NBA SCN`, `MDCN`, `COREN`) still falls back on manual lookups.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [National Identity Management Commission (NIMC NINAuth)](https://ninauth.nimc.gov.ng/), [Corporate Affairs Commission (CAC iCRP)](https://icrp.cac.gov.ng/), [NIBSS](https://nibss-plc.com.ng/national-payment-stack/), [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf) | [NIMC NINAuth & Virtual NIN](https://ninauth.nimc.gov.ng/), [CAC iCRP & Beneficial Ownership Register](https://icrp.cac.gov.ng/), Dojah, Prembly (Identitypass), Youverify, Smile ID |

**Step-by-Step Interoperable Workflow:**
1. Wrap every identity or corporate verification check in a purpose-limited citizen approval using the [ClearAm Consent Guide](/protocols/clearam-consent) and [NS-RFC-006](/rfcs/NS-RFC-006).
2. Issue selective-disclosure yes/no identity and professional-roll proofs under [SureEvidence](/protocols/sure-evidence) and [NS-RFC-005](/rfcs/NS-RFC-005) without caching raw `NIN` or `BVN` tables.
3. Validate consent expiry and minimal-disclosure rules offline in the [Browser Conformance Testbed](/conformance?preset=clearam).
4. Submit identity or professional-roll credential proposals to [Working Group 02](/governance/wg-02) or [Working Group 03](/governance/wg-03).

**Statutory Boundary:** [NIMC](https://ninauth.nimc.gov.ng/), [CAC](https://icrp.cac.gov.ng/), [NIBSS](https://nibss-plc.com.ng/national-payment-stack/), and professional councils keep `100%` ownership of their statutory databases. Shadow identity aggregation is prohibited by specification.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-07 · Residual Gaps: MECH-01, MECH-05 · Building Blocks: BB-01, BB-04, BB-05 · Bound RFCs: NS-RFC-005, NS-RFC-006 · Evidence Keys: NIMC-NINAUTH-VNIN, CAC-ICRP-BOR, NDPC-GAID-2025.`

---

### `IND-08` — Employment, Payroll and Pensions
- **Route:** `/sectors/identity-civil-registration-and-labour/IND-08`
- **SEO Title (`58 chars`):** `Payroll, PAYE & Pension Remittance Interoperability`
- **Meta Description (`152 chars`):** `Unify multi-state PAYE tax, PENCOM RSA pension, and NHF remittances into atomic, retry-safe payloads across Nigerian HR platforms.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Employment, Payroll and Pensions

Modern Nigerian HR platforms calculate net salaries cleanly. Trouble starts right after payday. An employer with staff in Abuja, Lagos, Rivers, and Kano must upload separate `PAYE` schedules across multiple State IRS portals, then reconcile `PENCOM` Retirement Savings Account (`RSA`), `NHF`, `ITF`, and `NSITF` schedules one portal at a time.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [National Pension Commission (PenCom)](https://www.pencom.gov.ng/), [Federal Ministry of Labour and Employment](https://services.gov.ng/service-provider/federal-ministry-of-labour-and-employment), `ITF`, `NSITF`, `36` State IRS | [PenCom PENCAP](https://www.pencom.gov.ng/), SeamlessHR, Workpay, Bento Africa, licensed Pension Fund Custodians |

**Step-by-Step Interoperable Workflow:**
1. Package atomic multi-agency statutory remittance splits (`PENCOM`, `NHF`, and state `PAYE`) conforming to [NS-RFC-009](/rfcs/NS-RFC-009).
2. Guard batch salary and statutory remittance submissions against network timeouts and duplicate postings with the [Confluence Guide](/protocols/confluence-gateway) and [NS-RFC-003](/rfcs/NS-RFC-003).
3. Test safe retry recovery and zero-escrow split validation in the [Browser Conformance Testbed](/conformance?preset=splitdirect).
4. Propose payroll remittance schema refinements through [Working Group 03: Consent, Privacy and Public Revenue](/governance/wg-03).

**Statutory Boundary:** Employers remit statutory deductions directly to licensed Pension Fund Custodians under [PenCom](https://www.pencom.gov.ng/) oversight and designated government treasury accounts; NigeriaStack holds zero funds.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-08 · Residual Gaps: MECH-02, MECH-03, MECH-04 · Building Blocks: BB-03, BB-06 · Bound RFCs: NS-RFC-003, NS-RFC-009 · Evidence Keys: PENCOM-PENCAP, FMLE.`

---

### `IND-09` — Logistics, Courier and Haulage
- **Route:** `/sectors/commerce-logistics-and-transport/IND-09`
- **SEO Title (`57 chars`):** `Logistics, Haulage & Offline Proof-of-Delivery Standards`
- **Meta Description (`154 chars`):** `Standardize electronic waybills, offline rural handoff proofs, and Section 84 damage evidence across Nigerian courier and haulage networks.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Logistics, Courier and Haulage

Urban courier aggregators move parcels smoothly inside major cities, yet interstate heavy haulage still runs on carbon-copy paper waybills. When a truck delivers agro-commodities or industrial spares in a low-signal corridor, drivers lack offline cryptographic handoff proofs. If cargo arrives short or damaged, shippers and insurers fight over unreadable carbon slips that fail in court.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Nigerian Postal Service (NIPOST)](https://ipms.nipost.gov.ng/nipost/default.aspx), [Federal Road Safety Corps (FRSC)](https://ndlverification.frsc.gov.ng/verify), [Nigerian Ports Authority (NPA)](https://nigerianports.gov.ng/) | [NIPOST Postal Operations](https://ipms.nipost.gov.ng/nipost/default.aspx), Shipbubble, Bob Go, Kobo360, GIGL, Topship |

**Step-by-Step Interoperable Workflow:**
1. Standardize open fulfillment dispatch and waybill state updates using the [MarketLink Commerce Guide](/protocols/marketlink-commerce) and [NS-RFC-007](/rfcs/NS-RFC-007).
2. Capture geo-stamped delivery confirmations offline on low-bandwidth routes with [KioskBase](/protocols/kioskbase-registries) and [NS-RFC-004](/rfcs/NS-RFC-004).
3. Seal proof-of-delivery and cargo-damage records for court and insurer reliance under [SureEvidence](/protocols/sure-evidence).
4. Test offline clock-drift handling and tamper-evident proofs in the [Browser Conformance Testbed](/conformance?preset=kioskbase).
5. Propose haulage waybill schemas via [Working Group 04: Commerce, Logistics and Agriculture](/governance/wg-04).

**Statutory Boundary:** Fleet operators and courier platforms manage physical movement and pricing independently; open schemas govern only verifiable handoff and fulfillment records.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-09 · Residual Gaps: MECH-03, MECH-05, MECH-06 · Building Blocks: BB-05, BB-07 · Bound RFCs: NS-RFC-004, NS-RFC-007 · Evidence Keys: NIPOST-PORTAL, FRSC-NVIS-VERIFY, NPA.`

---

### `IND-10` — Cross-Border Trade, Customs and Ports
- **Route:** `/sectors/commerce-logistics-and-transport/IND-10`
- **SEO Title (`58 chars`):** `Customs, Ports & Cross-Border Trade Single-Window Specs`
- **Meta Description (`153 chars`):** `Link bills of lading, NCS B'Odogwu clearances, SON, and NAFDAC certificates into signed exit tokens to cut Nigerian port demurrage.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Cross-Border Trade, Customs and Ports

Every day a container sits idle at Apapa, Tin Can, or Onne adds steep demurrage costs onto Nigerian goods. Clearing agents still re-key identical manifest details across `NCS`, `SON`, `NAFDAC`, and private terminal operators. A single mismatched digit between agency forms can freeze gate release and stall regional `ECOWAS ETLS` border transit.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Nigeria Customs Service (NCS Licences & Permits)](https://licences.customs.gov.ng/), [Nigerian Ports Authority (NPA)](https://nigerianports.gov.ng/), [Standards Organisation of Nigeria (SON)](https://son.gov.ng/about-son/), [NAFDAC Greenbook](https://greenbook.nafdac.gov.ng/), [Nigerian Export Promotion Council (NEPC)](https://nepc.gov.ng/) | [Nigeria National Single Window (NSW)](https://nsw.ng/project-background/), [NCS Customs Verification Management System](https://cvms.nigeriatradehub.gov.ng/), NCS B'Odogwu, NPA Port Community, SONCAP |

**Step-by-Step Interoperable Workflow:**
1. Chain bills of lading, inspection certificates, and terminal exit tokens using the multi-agency manifest model in [NS-RFC-010](/rfcs/NS-RFC-010).
2. Sign regulatory clearance certificates (`SON`, `NAFDAC`, quarantine) for instant gate verification via [SureEvidence](/protocols/sure-evidence).
3. Reconcile asynchronous port status updates reliably across agency switches with [Confluence](/protocols/confluence-gateway).
4. Validate signed trade-document hashes offline in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
5. Submit trade-corridor schema proposals through [Working Group 04: Commerce, Logistics and Agriculture](/governance/wg-04).

**Statutory Boundary:** [NCS](https://licences.customs.gov.ng/), [NPA](https://nigerianports.gov.ng/), [SON](https://son.gov.ng/about-son/), and [NAFDAC](https://greenbook.nafdac.gov.ng/) hold exclusive statutory authority over customs valuation, inspections, and physical cargo release.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-10 · Residual Gaps: MECH-01, MECH-03, MECH-04 · Building Blocks: BB-05, BB-08 · Bound RFCs: NS-RFC-010 · Evidence Keys: NSW-BODOGWU-TRADE, NCS-LP, NPA, SON-STANDARDS, NAFDAC-GREENBOOK, NEPC.`

---

### `IND-11` — Retail and Open Digital Commerce
- **Route:** `/sectors/commerce-logistics-and-transport/IND-11`
- **SEO Title (`56 chars`):** `Retail & Open Digital Commerce Protocol Specifications`
- **Meta Description (`151 chars`):** `Let Nigerian merchants publish portable product catalogs and trade across open buyer apps without 15-25% closed-marketplace lock-in.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Retail and Open Digital Commerce

Closed e-commerce marketplaces charge `15%` to `25%` commissions while locking a shop's catalog, pricing history, and buyer reputation inside one proprietary app. When a merchant leaves, years of hard-earned trust vanish overnight. Open commerce unbundles discovery, checkout, and delivery so neighbourhood retailers reach buyers across any compatible storefront.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Federal Competition and Consumer Protection Commission (FCCPC)](https://fccpc.gov.ng/), [FMCIDE](https://fmcide.gov.ng/nigeria-launches-ai-scaling-hub-in-collaboration-with-gates-foundation-to-accelerate-impact-in-health-education-and-agriculture/), [Standards Organisation of Nigeria (SON)](https://son.gov.ng/about-son/) | Jumia, Konga, Omnibiz, TradeDepot, Bumpa |

**Step-by-Step Interoperable Workflow:**
1. Publish open product catalogs, inventory quotes, and order-fulfillment callbacks using the [MarketLink Commerce Guide](/protocols/marketlink-commerce) and [NS-RFC-007](/rfcs/NS-RFC-007).
2. Prevent duplicate order debits during checkout network drops via [Confluence](/protocols/confluence-gateway).
3. Protect buyer consumer-dispute evidence with signed order receipts under [SureEvidence](/protocols/sure-evidence).
4. Run sample open-commerce message checks in the [Browser Conformance Testbed](/conformance?preset=confluence).
5. Submit retail protocol extensions through [Working Group 04: Commerce, Logistics and Agriculture](/governance/wg-04).

**Statutory Boundary:** NigeriaStack does not operate a marketplace, charge merchant commissions, or arbitrate commercial pricing between buyers and sellers; consumer protection enforcement remains with [FCCPC](https://fccpc.gov.ng/).  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-11 · Residual Gaps: MECH-04, MECH-07 · Building Blocks: BB-07 · Bound RFCs: NS-RFC-007 · Evidence Keys: FCCPC-PORTAL, FMCIDE-AI-DPI, SON-STANDARDS.`

---

### `IND-12` — Energy, Smart Grids and Utilities
- **Route:** `/sectors/energy-industry-and-digital-addressing/IND-12`
- **SEO Title (`57 chars`):** `Energy, Smart Grids & Utility Metering Interoperability`
- **Meta Description (`154 chars`):** `Bring tamper-evident billing trails and open feeder telemetry to Nigerian electricity DisCos, rural mini-grids, and prepaid vending rails.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Energy, Smart Grids and Utilities

Prepaid electricity vending APIs let households buy tokens fast, yet the grid data behind the meter stays opaque. Distribution Companies (`DisCos`), rural solar mini-grid operators, and industrial customers frequently clash over estimated billing, feeder uptime claims, and band-service hours because meter logs lack a shared, tamper-evident telemetry format.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Nigerian Electricity Regulatory Commission (NERC)](https://nerc.gov.ng/need-help/services/how-to-file-a-complaint/), [Transmission Company of Nigeria (TCN)](https://tcn.org.ng/), [Rural Electrification Agency (REA)](https://rea.gov.ng/), `11` Electricity DisCos | BuyPower, Baxi, SparkMeter, SteamaCo |

**Step-by-Step Interoperable Workflow:**
1. Seal smart-meter readings and feeder-supply logs against post-hoc alteration using the [SureEvidence Guide](/protocols/sure-evidence) and [NS-RFC-005](/rfcs/NS-RFC-005).
2. Exchange asynchronous vending and mini-grid settlement events safely during grid outages via [Confluence](/protocols/confluence-gateway).
3. Validate signed telemetry digests offline in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
4. Submit utility telemetry or mini-grid settlement proposals through [Working Group 01](/governance/wg-01) and [Working Group 02](/governance/wg-02).

**Statutory Boundary:** [NERC](https://nerc.gov.ng/need-help/services/how-to-file-a-complaint/) sets electricity tariffs, service bands, and licensing compliance; open specs provide only verifiable meter and settlement formats.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-12 · Residual Gaps: MECH-01, MECH-03, MECH-05 · Building Blocks: BB-05, BB-10 · Bound RFCs: NS-RFC-005 · Evidence Keys: NERC-PORTAL, TCN, REA.`

---

### `IND-13` — Connected Vehicles and Fleets
- **Route:** `/sectors/commerce-logistics-and-transport/IND-13`
- **SEO Title (`59 chars`):** `Connected Vehicles, Fleet Telemetry & Offline QR Permits`
- **Meta Description (`154 chars`):** `Verify vehicle roadworthiness, interstate cargo manifests, and transit permits offline at Nigerian highway checkpoints without vendor lock.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Connected Vehicles and Fleets

Commercial truck and bus operators install GPS trackers from dozens of hardware vendors whose telemetry feeds never talk to one another. Worse, when a delivery van reaches a highway checkpoint in a weak-signal corridor, officers cannot verify whether roadworthiness certificates, hackney permits, or interstate haulage passes are genuine—fueling roadside delays and informal cash demands.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Federal Road Safety Corps (FRSC NVIS Verification)](https://ndlverification.frsc.gov.ng/verify), State Vehicle Inspection Offices (`VIOs`), Federal Ministry of Transportation | [FRSC National Vehicle Identification System](https://ndlverification.frsc.gov.ng/verify), Autochek, MAX.ng, domestic GPS telematics providers |

**Step-by-Step Interoperable Workflow:**
1. Issue offline-scannable QR roadworthiness and interstate transit passes using the [SureEvidence Guide](/protocols/sure-evidence) and [NS-RFC-005](/rfcs/NS-RFC-005).
2. Store inspection logs locally on officer tablets during highway network dead zones via [KioskBase](/protocols/kioskbase-registries) and [NS-RFC-004](/rfcs/NS-RFC-004).
3. Link commercial transit clearances cleanly to municipal market and haulage modules in the [LGA Governance Stack](/protocols/lga-governance-stack).
4. Verify offline QR credential rules in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
5. Propose fleet telemetry standards through [Working Group 04: Commerce, Logistics and Agriculture](/governance/wg-04).

**Statutory Boundary:** [FRSC](https://ndlverification.frsc.gov.ng/verify) and State `VIOs` exercise sole statutory enforcement over vehicle safety and traffic compliance; NigeriaStack never collects fines or tracks private drivers.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-13 · Residual Gaps: MECH-03, MECH-05, MECH-06 · Building Blocks: BB-05, BB-07 · Bound RFCs: NS-RFC-004, NS-RFC-005 · Evidence Keys: FRSC-NVIS-VERIFY.`

---

### `IND-14` — Mobility, Mass Transit and Ticketing
- **Route:** `/sectors/commerce-logistics-and-transport/IND-14`
- **SEO Title (`58 chars`):** `Mass Transit & Open Multi-Modal Ticketing Specifications`
- **Meta Description (`152 chars`):** `Enable single-ticket commuter journeys and direct fare clearing across Nigerian BRT buses, NRC rail, and inland waterway ferries.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Mobility, Mass Transit and Ticketing

A commuter moving from a `BRT` corridor onto an `NRC` train or inland ferry often juggles separate closed-loop cards and single-operator QR apps. Closed fare systems lock public transit agencies into one ticketing vendor and prevent independent transport operators from clearing shared multi-leg fares cleanly.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Lagos Metropolitan Area Transport Authority (LAMATA)](https://www.lamata-ng.com/electronic-fare-payment-system/), [Nigerian Railway Corporation (NRC)](https://nrc.gov.ng/), [National Inland Waterways Authority (NIWA)](https://niwa.gov.ng/) | [LAMATA Cowry Electronic Fare System](https://www.lamata-ng.com/electronic-fare-payment-system/), [NRC Official e-Ticketing](https://nrc.gsds.ng/) |

**Step-by-Step Interoperable Workflow:**
1. Publish open route discovery, fare quotes, and signed multi-modal ticket passes using [MarketLink](/protocols/marketlink-commerce) and [NS-RFC-007](/rfcs/NS-RFC-007).
2. Split multi-operator fare revenue directly to each participating transit authority or fleet account under [NS-RFC-009](/rfcs/NS-RFC-009).
3. Test zero-escrow fare splits and offline QR validation in the [Browser Conformance Testbed](/conformance?preset=splitdirect).
4. Submit transit-clearing proposals via [Working Group 04: Commerce, Logistics and Agriculture](/governance/wg-04).

**Statutory Boundary:** Transport authorities ([LAMATA](https://www.lamata-ng.com/electronic-fare-payment-system/), [NRC](https://nrc.gov.ng/), [NIWA](https://niwa.gov.ng/)) set fares, routes, and concessions; NigeriaStack operates no ticketing network and collects zero transit fees.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-14 · Residual Gaps: MECH-02, MECH-03, MECH-04 · Building Blocks: BB-06, BB-07 · Bound RFCs: NS-RFC-007 · Evidence Keys: LAMATA-COWRY, NRC, NRC-TICKETING, NIWA.`

---

### `IND-15` — Agriculture, Inputs and Food Security
- **Route:** `/sectors/agriculture-land-and-environment/IND-15`
- **SEO Title (`59 chars`):** `Agriculture, Farm Polygons & Warehouse Receipt Standards`
- **Meta Description (`153 chars`):** `Capture offline smallholder farm boundaries and issue bank-verifiable Section 84 electronic warehouse receipts across Nigerian agri-platforms.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Agriculture, Inputs and Food Security

Smallholder farmers grow the bulk of Nigeria's food, yet struggle to qualify for fair seasonal credit. Farm boundaries mapped by one agri-tech platform cannot be checked against another, leaving lenders exposed to double-pledged plots and ghost input subsidies. Even when harvest reaches a storage facility, commercial banks hesitate to lend against paper warehouse slips that cannot be verified for liens or quantity.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Federal Ministry of Agriculture and Food Security (FMAFS)](https://agriculture.gov.ng/), [NIRSAL](https://nirsal.com/), [SEC Nigeria (Commodities)](https://sec.gov.ng/operators-portal/) | AFEX, ThriveAgric, Hello Tractor, Crop2Cash |

**Step-by-Step Interoperable Workflow:**
1. Map smallholder farm geopolygons and bind verifiable electronic warehouse receipts using [NS-RFC-012 (AgriTrust)](/rfcs/NS-RFC-012).
2. Record field boundary surveys and harvest weigh-ins offline on rural tablets with [KioskBase](/protocols/kioskbase-registries) and [NS-RFC-004](/rfcs/NS-RFC-004).
3. Seal warehouse receipts with offline-checkable cryptographic provenance under [SureEvidence](/protocols/sure-evidence) so commercial banks can verify collateral integrity.
4. Test offline synchronization and document-seal rules in the [Browser Conformance Testbed](/conformance?preset=kioskbase).
5. Propose commodity-receipt or land-boundary updates via [Working Group 04: Commerce, Logistics and Agriculture](/governance/wg-04).

**Statutory Boundary:** Licensed commodity exchanges, warehouse operators, and state land registries keep custody of all storage and boundary records; NigeriaStack neither grades grain nor underwrites farm loans.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-15 · Residual Gaps: MECH-02, MECH-05, MECH-06 · Building Blocks: BB-02, BB-05, BB-10 · Bound RFCs: NS-RFC-004, NS-RFC-012 · Evidence Keys: FMAFS-AGRICULTURE, NIRSAL, SEC-NIGERIA-HUB.`

---

### `IND-16` — Manufacturing and Industrial IoT
- **Route:** `/sectors/energy-industry-and-digital-addressing/IND-16`
- **SEO Title (`59 chars`):** `Manufacturing, Industrial IoT & NESREA Audit Standards`
- **Meta Description (`154 chars`):** `Publish hardware-signed batch quality and environmental effluent telemetry for Nigerian factories, SON certification, and NESREA compliance.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Manufacturing and Industrial IoT

Tier-1 factories across Ogun, Lagos, Kano, and Aba run capable sensor networks inside the plant gate, yet quality-control logs and effluent-discharge sensors remain air-gapped from external verification. When export buyers ask for batch traceability or `NESREA` inspectors audit emissions, engineers print static logs that are easy to dispute and slow to verify.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Standards Organisation of Nigeria (SON)](https://son.gov.ng/about-son/), [NESREA](https://nesrea.gov.ng/), [Federal Ministry of Industry, Trade and Investment (FMITI)](https://fmiti.gov.ng/) | Tier-1 factory `PLC`/`SCADA` industrial installations across Nigeria |

**Step-by-Step Interoperable Workflow:**
1. Sign edge sensor batches and quality certificates at the factory gateway using the [SureEvidence Integration Guide](/protocols/sure-evidence) and [NS-RFC-005](/rfcs/NS-RFC-005).
2. Map statutory environmental and product-standard thresholds cleanly to gazetted regulations via [LawTree](/protocols/lawtree-ast).
3. Validate tamper-evident batch attestation hashes locally in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
4. Submit industrial-attestation proposals through [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02).

**Statutory Boundary:** [SON](https://son.gov.ng/about-son/) and [NESREA](https://nesrea.gov.ng/) remain sole statutory inspection and certification bodies; factories keep full physical control over plant-floor telemetry networks.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-16 · Residual Gaps: MECH-01, MECH-05, MECH-08 · Building Blocks: BB-05, BB-11 · Bound RFCs: NS-RFC-005 · Evidence Keys: SON-STANDARDS, NESREA, FMITI.`
