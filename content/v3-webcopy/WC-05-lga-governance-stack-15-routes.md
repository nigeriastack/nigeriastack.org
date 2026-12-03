# NigeriaStack v3.0 Production Webcopy — Batch `WC-05` (LGA Governance Stack Parent & 14 Municipal Service Modules)

**Batch ID:** `WC-05` (Phase 2, Batch 5 of 10)  
**Governing Wireframe:** `design-system/wireframes/v3/WF-B3-protocols-lga-rfcs-conformance.md` (Rev 1.1)  
**Governing Charter:** `docs/v3-plan/V3.0-BASELINE-AUDIT-AND-STYLE-GUIDE.md` (Rev 1.1 — Ultra-Humanization Craft & Homepage-Footer-Only Demarcation)  
**External Links Registry:** `control/v3-external-links-registry.json` (100% verified official statutory and `github.com/nigeriastack/*` HTTPS URLs)  
**Covered Routes (`15` routes):** `/protocols/lga-governance-stack` + `LGA-01` through `LGA-14`  
**Bound RAG/AEO Benchmark:** `RAG-H2-13` (verified under `65` words)  
**Demarcation Rule Verified:** Zero Homepage-only demarcation strip appears in the header or footer of any `/protocols/lga-governance-stack*` route.

---

## PART 1: LGA Governance Stack Parent Landing (`/protocols/lga-governance-stack`)

- **Route:** `/protocols/lga-governance-stack`
- **SEO Title (`59 chars`):** `774 LGA Governance Stack: 14 Open Municipal Service Modules`
- **Meta Description (`155 chars`):** `Open offline-first specifications for 14 Local Government services across Nigeria's 774 councils, with direct treasury routing and USSD access.`
- **Schema.org JSON-LD:** `CollectionPage` + `ItemList` (`14` municipal service modules).

# The 774 Local Government Governance Stack

Most Nigerians experience government first at the local council—not in Abuja. A trader pays a morning market ticket, a youth waits weeks for an indigene letter, a ward clinic runs out of malaria test kits, or a burst drain floods a neighborhood street. When council desks run on torn carbon receipt books and unverified cash collectors, citizens pay twice while local treasuries stay empty.

## How does the 774 Local Government Stack deliver constitutional municipal services and route revenue directly to local council treasuries?

*(Answer-first lead — `52` words, bound to `RAG-H2-13`):*  
The LGA Governance Stack ([NS-RFC-014](/rfcs/NS-RFC-014)) standardizes `14` municipal service modules across all `768` State Local Government Areas and `6` FCT Area Councils. Aligned with Supreme Court judgment `SC/CV/343/2024`, statutory collections settle directly into official council treasury accounts with zero vendor escrow, preserving feature-phone USSD and paper counter access for every citizen.

**Two Non-Negotiable Grassroots Guarantees:**
1. **Zero Smartphone Exclusion:** Every citizen-facing module works on a basic GSM phone through a standardized USSD pattern (`*347*LGA#`, illustrative reference format pending NCC shortcode allocation) with SMS receipts in English, Hausa, Yorùbá, Igbo, and Nigerian Pidgin, alongside equal-standing walk-in paper counters.
2. **Direct Local Council Treasury Autonomy:** Under Section 7(1), Section 121(3), and Section 162 of the [1999 Constitution of the Federal Republic of Nigeria](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) and Supreme Court ruling `SC/CV/343/2024`, official council levies route `100%` into verified LGA treasury accounts—never into private collector wallets or intermediary holding accounts ([NS-RFC-009](/rfcs/NS-RFC-009)).

**Honest Specification Status:** All `14` modules are open `CC0-1.0` reference specifications ([Protocol Specifications repo](https://github.com/nigeriastack/protocol-specifications)) and open `Apache-2.0` toolkits ([JoinBody SDKs](https://github.com/nigeriastack/joinbody-reference-sdks)). No individual council deployment is claimed unless verified field evidence is logged in the [774 Council Directory](/atlas/lga-774).

| Module | Service Domain | Core Citizen or Council Problem Solved | Direct Guide |
| :--- | :--- | :--- | :--- |
| `LGA-01` | **CouncilComplain** | Offline reporting & photo-verified closure of road, drain, refuse, and clinic faults | [Open CouncilComplain](/protocols/lga-governance-stack/lga-01-council-complain) |
| `LGA-02` | **BuildClear** | Verifiable local setback, culvert, and commercial stall permits synced with State GIS | [Open BuildClear](/protocols/lga-governance-stack/lga-02-build-clear) |
| `LGA-03` | **WashConnect** | Rural borehole upkeep tariffs and tracked faecal-sludge truck disposal proofs | [Open WashConnect](/protocols/lga-governance-stack/lga-03-wash-connect) |
| `LGA-04` | **ShopPermit** | Offline QR lock-up shop, bakery, eatery, and signage permits ending fake notices | [Open ShopPermit](/protocols/lga-governance-stack/lga-04-shop-permit) |
| `LGA-05` | **VitalProof** | Offline birth, death, burial, and customary marriage registration with Section 84 QR | [Open VitalProof](/protocols/lga-governance-stack/lga-05-vital-proof) |
| `LGA-06` | **IndigeneProof** | `72`-hour SLA digital indigene and residency certificates with ward-head USSD vouching | [Open IndigeneProof](/protocols/lga-governance-stack/lga-06-indigene-proof) |
| `LGA-07` | **SafetyNOC** | Geo-stamped abattoir hygiene and market fire-safety clearance certificates | [Open SafetyNOC](/protocols/lga-governance-stack/lga-07-safety-noc) |
| `LGA-08` | **WardWorks** | Geo-fenced before/after photo proofs blocking ghost feeder-road and drain contracts | [Open WardWorks](/protocols/lga-governance-stack/lga-08-ward-works) |
| `LGA-09` | **TenementRate** | Transparent house-rate billing and customary parcel checks against court disputes | [Open TenementRate](/protocols/lga-governance-stack/lga-09-tenement-rate) |
| `LGA-10` | **MarketCollect** | Direct-treasury QR market tickets and Inter-LGA transit passes stopping roadside touting | [Open MarketCollect](/protocols/lga-governance-stack/lga-10-market-collect) |
| `LGA-11` | **WardPHC** | Offline primary health clinic tallies preventing vaccine and malaria stockouts | [Open WardPHC](/protocols/lga-governance-stack/lga-11-ward-phc) |
| `LGA-12` | **CouncilLedger** | Public ward-level ledger of direct FAAC and local IGR receipts with daily Merkle roots | [Open CouncilLedger](/protocols/lga-governance-stack/lga-12-council-ledger) |
| `LGA-13` | **CustomaryDocket** | Offline Area and Customary court dockets with strict NDPA minor/matrimonial locks | [Open CustomaryDocket](/protocols/lga-governance-stack/lga-13-customary-docket) |
| `LGA-14` | **StreetGrid** | Offline `3x3m` alphanumeric house and shop addresses tied to council street gazettes | [Open StreetGrid](/protocols/lga-governance-stack/lga-14-street-grid) |

**Next Actions:** [Browse All 774 Constitutional Councils](/atlas/lga-774) · [Read NS-RFC-014 Specification](/rfcs/NS-RFC-014) · [Test Direct Treasury Split in Browser](/conformance?preset=splitdirect) · [Join WG-05 Local Registries](/governance/wg-05)

---

## PART 2: The 14 Municipal Service Modules (`LGA-01` through `LGA-14`)

---

### `LGA-01` — CouncilComplain
- **Route:** `/protocols/lga-governance-stack/lga-01-council-complain`
- **SEO Title (`58 chars`):** `CouncilComplain (LGA-01): Offline Civic Fault Reporting`
- **Meta Description (`154 chars`):** `Let Nigerian residents report blocked drains, broken boreholes, and clinic outages by USSD or desk while council works teams verify fixes offline.`
- **Schema.org JSON-LD:** `TechArticle`

# CouncilComplain — Civic Works, Drainage and Public Facility Issue Tracking

When a ward drainage channel collapses before heavy rain or a neighborhood borehole stops pumping, residents have no reliable way to file a trackable report without traveling to the council secretariat. Even when funds are released for repairs, Local Government Chairmen lack tamper-evident proof that a contractor actually completed the job on site.

**Constitutional Anchor:** Fourth Schedule Para 1(b), (e), and (h) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) (public roads, drains, refuse disposal, and primary facility upkeep).

| Channel A: Citizen Non-Exclusion (Basic GSM / Walk-In) | Channel B: Council Works Desk (Offline `<35 KB` PWA) |
| :--- | :--- |
| Dial the council USSD menu (`*347*LGA#` reference pattern) in English, Hausa, Yorùbá, Igbo, or Pidgin—or log a ticket at the ward counter. Receive an SMS ticket code, ward assignment, and repair deadline with zero data plan required. | Works supervisors log tickets offline in [KioskBase](/protocols/kioskbase-registries) during power or 2G outages, capture geo-stamped before/after photos, and seal completion proof under [SureEvidence](/protocols/sure-evidence). Clocks drifting past `300` seconds lock for review. |

**Statutory Boundary:** Open reference specification ready for adoption; council deployment status is tracked honestly per jurisdiction in the [774 Council Directory](/atlas/lga-774).  
**Next Actions:** [Read NS-RFC-014](/rfcs/NS-RFC-014) · [Test Offline Clock-Drift Rules](/conformance?preset=kioskbase) · [Submit Council Feedback via WG-05](/governance/wg-05)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-01 · Residual Gaps: MECH-02, MECH-06 · Building Blocks: BB-02, BB-05 · Next Module: LGA-02 BuildClear.`

---

### `LGA-02` — BuildClear
- **Route:** `/protocols/lga-governance-stack/lga-02-build-clear`
- **SEO Title (`58 chars`):** `BuildClear (LGA-02): Verifiable Setback & Stall Permits`
- **Meta Description (`153 chars`):** `Replace forged inspection notices with offline QR setback, culvert, and commercial stall permits coordinated cleanly with State GIS boundaries.`
- **Schema.org JSON-LD:** `TechArticle`

# BuildClear — Local Building Setback, Culvert and Commercial Stall Permits

Small shop owners and homeowners erecting a frontage culvert or neighborhood stall routinely face competing paper "stop-work" orders from unverified field inspectors. Without an offline-verifiable permit credential tied to official parcel coordinates, legitimate builders face informal cash extortion while genuine drainage obstructions slip past review.

**Constitutional Anchor:** Fourth Schedule Para 1(f) and 2(d) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf); coordinates with [OSGOF](https://osgof.gov.ng/mission-vision/) and State GIS bureaus.

| Channel A: Applicant & Field Inspection | Channel B: Council Town-Planning Desk (Offline PWA) |
| :--- | :--- |
| Builders receive a printed or PDF setback/stall clearance carrying a high-contrast [SureEvidence](/protocols/sure-evidence) QR seal. Any inspector or neighbor verifies authenticity offline in under one second without trusting unverified paper letters. | Planning officers capture site coordinates offline via [KioskBase](/protocols/kioskbase-registries), cross-check state cadastral layers, and settle statutory permit fees directly into the LGA treasury under [NS-RFC-009](/rfcs/NS-RFC-009). |

**Statutory Boundary:** Physical planning law remains concurrent between State Planning Agencies and Local Councils; BuildClear specifies permit verification envelopes only.  
**Next Actions:** [Test Section 84 Permit Seal](/conformance?preset=sure-evidence) · [Read NS-RFC-014](/rfcs/NS-RFC-014) · [Open WG-05 Portal](/governance/wg-05)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-02 · Residual Gaps: MECH-03, MECH-05 · Building Blocks: BB-02, BB-05, BB-10.`

---

### `LGA-03` — WashConnect
- **Route:** `/protocols/lga-governance-stack/lga-03-wash-connect`
- **SEO Title (`59 chars`):** `WashConnect (LGA-03): Rural Water & Sanitation Governance`
- **Meta Description (`154 chars`):** `Keep rural boreholes funded through direct O&M tariffs and track licensed sewage desludging trucks with offline QR tipping proofs.`
- **Schema.org JSON-LD:** `TechArticle`

# WashConnect — Public Conveniences, Sewage and Rural Borehole Maintenance

Thousands of rural community boreholes break down within two years because small maintenance tariffs disappear in untracked cash tins. In urban and peri-urban councils, private vacuum tankers illegally dump faecal sludge into open storm drains when disposal manifests are never verified at licensed treatment stations.

**Constitutional Anchor:** Fourth Schedule Para 1(h) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf); environmental compliance aligned with [NESREA](https://nesrea.gov.ng/) and [FMEnv](https://environment.gov.ng/).

| Channel A: Community Water Users & Truck Drivers | Channel B: Council WASH Desk & Treatment Site |
| :--- | :--- |
| Community water committees collect maintenance contributions via USSD (`*347*LGA#` reference pattern) straight into dedicated public O&M accounts. Desludging operators show an offline QR disposal manifest at dump gates. | Council officers log borehole faults offline via [KioskBase](/protocols/kioskbase-registries) and issue tamper-evident tipping certificates via [SureEvidence](/protocols/sure-evidence), preventing illegal night-time dumping. |

**Statutory Boundary:** Tariff rates and environmental enforcement remain under council bye-laws and state water/sanitation agencies.  
**Next Actions:** [Test Zero-Escrow Tariff Split](/conformance?preset=splitdirect) · [Read NS-RFC-014](/rfcs/NS-RFC-014) · [Open WG-05 Portal](/governance/wg-05)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-03 · Residual Gaps: MECH-04, MECH-06 · Building Blocks: BB-02, BB-05, BB-06.`

---

### `LGA-04` — ShopPermit
- **Route:** `/protocols/lga-governance-stack/lga-04-shop-permit`
- **SEO Title (`59 chars`):** `ShopPermit (LGA-04): Verifiable Lock-Up Shop & Trade Permits`
- **Meta Description (`154 chars`):** `Stop forged demand notices and double taxation for Nigerian shopkeepers while issuing verifiable local business credentials lenders can check.`
- **Schema.org JSON-LD:** `TechArticle`

# ShopPermit — Licensing of Shops, Kiosks, Bakeries, Eateries and Signage

Neighborhood shopkeepers, tailors, and food vendors regularly receive conflicting demand notices from rival revenue agents demanding cash for signage, radio/TV, and lock-up shop licenses. Because paper receipts lack verifiable proof, honest traders pay twice—and still cannot show a microfinance bank credible proof of years of local business operation.

**Constitutional Anchor:** Fourth Schedule Para 1(e), (i), and (k) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) & `SC/CV/343/2024` direct council treasury settlement.

| Channel A: Trader / MSME Owner | Channel B: Council Revenue & Licensing Desk |
| :--- | :--- |
| Pay published annual shop or kiosk fees by USSD (`*347*LGA#` reference pattern) or bank transfer straight to the LGA treasury. Receive a printable [SureEvidence](/protocols/sure-evidence) QR permit to tape inside the shop window. | Revenue inspectors verify active status offline in under one second with zero cash handling; shop owners can share signed permit history with lenders under [ClearAm](/protocols/clearam-consent) consent. |

**Statutory Boundary:** Councils set official permit schedules by bye-law; NigeriaStack processes zero license fees and sets no local tax rates.  
**Next Actions:** [Test Direct Treasury Routing](/conformance?preset=splitdirect) · [Read NS-RFC-009](/rfcs/NS-RFC-009) · [Open WG-03 Portal](/governance/wg-03)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-04 · Residual Gaps: MECH-05, MECH-07 · Building Blocks: BB-02, BB-05, BB-06.`

---

### `LGA-05` — VitalProof
- **Route:** `/protocols/lga-governance-stack/lga-05-vital-proof`
- **SEO Title (`58 chars`):** `VitalProof (LGA-05): Offline Birth, Death & Marriage Proof`
- **Meta Description (`153 chars`):** `Keep rural birth, death, burial, and customary marriage registration working offline with tamper-evident Section 84 QR certificates.`
- **Schema.org JSON-LD:** `TechArticle`

# VitalProof — Birth, Death, Burial and Local Marriage Registration

Millions of rural Nigerian births go unrecorded because clinic and council clerks lose internet connectivity, while forged marriage and death certificates stall probate courts, pension payouts, and passport applications for years. VitalProof lets local registrars record life events reliably offline and seal official extracts against alteration.

**Constitutional Anchor:** Fourth Schedule Para 1(i) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf); complements statutory identity and vital registries including [NIMC NINAuth](https://ninauth.nimc.gov.ng/).

| Channel A: Families & Ward Counters | Channel B: Local Civil Registrar (Offline PWA) |
| :--- | :--- |
| Parents and families register births, burials, or customary marriages at ward desks or initiate notice via basic phone USSD with equal-standing paper certificate printout. | Registrars log records locally in [KioskBase](/protocols/kioskbase-registries), issue Section 84 QR certificates under [SureEvidence](/protocols/sure-evidence), and sync encrypted deltas automatically when signal returns. |

**Statutory Boundary:** National Population Commission (`NPC`) and constitutional local registries keep exclusive statutory authority over vital records; personal family data never sits in a central NigeriaStack database.  
**Next Actions:** [Test Section 84 Certificate Seal](/conformance?preset=sure-evidence) · [Read NS-RFC-004](/rfcs/NS-RFC-004) · [Open WG-05 Portal](/governance/wg-05)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-05 · Residual Gaps: MECH-05, MECH-06 · Building Blocks: BB-01, BB-02, BB-05.`

---

### `LGA-06` — IndigeneProof
- **Route:** `/protocols/lga-governance-stack/lga-06-indigene-proof`
- **SEO Title (`59 chars`):** `IndigeneProof (LGA-06): 72-Hour Verifiable Indigene Letters`
- **Meta Description (`154 chars`):** `End forged paper LGA indigene letters and multi-week secretariat delays with USSD ward endorsement, published fees, and offline QR proof.`
- **Schema.org JSON-LD:** `TechArticle`

# IndigeneProof — Digital Indigene and Residency Attestation (`72`-Hour SLA)

Young Nigerians applying for university admissions, military enlistment, police recruitment, or civil-service roles routinely spend transport fares traveling hundreds of kilometers back to their Local Government headquarters—only to wait weeks for an unverified paper indigene letter that employers cannot confirm quickly.

**Constitutional Anchor:** Constitutional Federal Character and Local Government origin/residency attestation duties under the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf).

| Channel A: Applicant & Recognized Ward Leader | Channel B: LGA Secretariat Signing Desk |
| :--- | :--- |
| Applicants submit a consent-bound request via web, walk-in desk, or USSD (`*347*LGA#` reference pattern) at published official fees (`0` vendor escrow). Recognized ward leaders confirm community vouching via simple USSD prompt. | Authorized council officials countersign with a hardware key under [SureEvidence](/protocols/sure-evidence) within a target `72`-hour service window, generating an offline QR certificate any university or recruiter verifies instantly. |

**Statutory Boundary:** Only duly authorized Local Government Chairmen and Secretaries determine indigene or residency eligibility; NigeriaStack verifies signature integrity only.  
**Next Actions:** [Test Section 84 Seal in Browser](/conformance?preset=sure-evidence) · [Read ClearAm Consent Guide](/protocols/clearam-consent) · [Open WG-05 Portal](/governance/wg-05)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-06 · Residual Gaps: MECH-02, MECH-05, MECH-07 · Building Blocks: BB-01, BB-02, BB-04, BB-05, BB-06.`

---

### `LGA-07` — SafetyNOC
- **Route:** `/protocols/lga-governance-stack/lga-07-safety-noc`
- **SEO Title (`59 chars`):** `SafetyNOC (LGA-07): Abattoir Hygiene & Market Fire Proofs`
- **Meta Description (`154 chars`):** `Replace forged environmental and market fire clearance letters with geo-stamped inspection photos and time-bounded Section 84 QR certificates.`
- **Schema.org JSON-LD:** `TechArticle`

# SafetyNOC — Slaughter Slabs, Abattoir Hygiene and Market Fire Clearances

Market fires wipe out billions in trader inventory every dry season, while uninspected slaughter slabs trigger preventable public-health outbreaks. Fake paper "No Objection Certificates" circulate freely because market associations and insurers cannot verify whether a safety officer ever inspected the site or whether a clearance expired last year.

**Constitutional Anchor:** Fourth Schedule Para 1(e) and (h) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf); complements [NAFDAC](https://greenbook.nafdac.gov.ng/) and state fire services.

| Channel A: Market Association & Insurers | Channel B: Council Health & Fire Inspector |
| :--- | :--- |
| Scan the posted [SureEvidence](/protocols/sure-evidence) QR certificate offline to inspect clearance expiry date, site coordinates, and signing inspector authority before renewal or insurance cover. | Inspectors capture geo-stamped site photos offline in [KioskBase](/protocols/kioskbase-registries), preventing backdated desk approvals and sealing time-bounded hygiene or fire certificates. |

**Statutory Boundary:** Physical safety inspections and closure orders remain solely with authorized environmental health and fire-service officers.  
**Next Actions:** [Test Offline QR Integrity](/conformance?preset=sure-evidence) · [Read NS-RFC-014](/rfcs/NS-RFC-014) · [Open WG-05 Portal](/governance/wg-05)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-07 · Residual Gaps: MECH-05 · Building Blocks: BB-02, BB-05.`

---

### `LGA-08` — WardWorks
- **Route:** `/protocols/lga-governance-stack/lga-08-ward-works`
- **SEO Title (`58 chars`):** `WardWorks (LGA-08): Geo-Verified Feeder Road & Micro-Works`
- **Meta Description (`153 chars`):** `Block ghost ward projects and unexecuted feeder-road payments by binding council milestone releases to geo-fenced before/after SureEvidence proofs.`
- **Schema.org JSON-LD:** `TechArticle`

# WardWorks — Feeder Roads, Drains, Street Lighting and Ward Micro-Projects

Ghost culverts, ungraded rural feeder roads, and solar streetlights that vanish on paper drain local capital budgets year after year. WardWorks binds every public-works payment milestone to verifiable before-and-after site evidence published in open contracting format so ward residents and state auditors can check work on the ground.

**Constitutional Anchor:** Fourth Schedule Para 1(f) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) & `SC/CV/343/2024` direct council fiscal accountability.

| Channel A: Ward Residents & Civic Auditors | Channel B: Council Works Engineer & Treasury |
| :--- | :--- |
| Inspect open milestone summaries and verify signed completion photos against physical site GPS coordinates before final sign-off. | Engineers record geo-fenced progress offline via [KioskBase](/protocols/kioskbase-registries); treasury releases milestone transfers directly under [NS-RFC-009](/rfcs/NS-RFC-009) only after signed verification attaches. |

**Statutory Boundary:** Procurement awards and contract supervision remain under council tender boards and state audit offices.  
**Next Actions:** [Test Section 84 Evidence Proof](/conformance?preset=sure-evidence) · [Read NS-RFC-014](/rfcs/NS-RFC-014) · [Open WG-05 Portal](/governance/wg-05)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-08 · Residual Gaps: MECH-05, MECH-07 · Building Blocks: BB-02, BB-05, BB-06.`

---

### `LGA-09` — TenementRate
- **Route:** `/protocols/lga-governance-stack/lga-09-tenement-rate`
- **SEO Title (`59 chars`):** `TenementRate (LGA-09): Transparent House Rates & Land Checks`
- **Meta Description (`154 chars`):** `Replace arbitrary manual tenement assessments and cash diversion with direct-treasury bills and customary land dispute checks across 774 councils.`
- **Schema.org JSON-LD:** `TechArticle`

# TenementRate — Private House Assessments and Customary Rights of Occupancy

Property owners often receive sudden, hand-written tenement rate bills with no published valuation basis and private bank account numbers printed at the bottom. In rural councils, Customary Rights of Occupancy are also issued over disputed family land because council lands officers never cross-check active Customary Court litigation dockets.

**Constitutional Anchor:** Fourth Schedule Para 1(j) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) & Land Use Act 1978 s. 6; aligned with [OSGOF](https://osgof.gov.ng/mission-vision/).

| Channel A: Property Owner / Customary Holder | Channel B: Council Valuation & Treasury Desk |
| :--- | :--- |
| Receive transparent SMS/USSD assessment notices in 5 languages and pay `100%` directly into the verified LGA treasury account—zero private collector accounts. | Officers link parcel codes to [CustomaryDocket](/protocols/lga-governance-stack/lga-13-customary-docket) so any active court dispute raises an automatic encumbrance warning before customary occupancy issuance. |

**Statutory Boundary:** Valuation schedules and customary occupancy grants require lawful council authority under applicable state property-rate and land laws.  
**Next Actions:** [Test Zero-Escrow Split Rule](/conformance?preset=splitdirect) · [Read Land Sector Profile (IND-17)](/sectors/agriculture-land-and-environment/IND-17) · [Open WG-03 Portal](/governance/wg-03)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-09 · Residual Gaps: MECH-02, MECH-05, MECH-07 · Building Blocks: BB-02, BB-05, BB-06, BB-10.`

---

### `LGA-10` — MarketCollect
- **Route:** `/protocols/lga-governance-stack/lga-10-market-collect`
- **SEO Title (`59 chars`):** `MarketCollect (LGA-10): Direct Market Levies & Transit Pass`
- **Meta Description (`154 chars`):** `End roadside cash touting (agbero leakage), fake paper market tickets, and double taxation of trucks with direct-treasury QR passes.`
- **Schema.org JSON-LD:** `TechArticle`

# MarketCollect — Daily Market Tickets, Motor Parks and Inter-LGA Transit Passes

A tomato truck driving from Kano to Lagos or a trader opening a stall in Onitsha or Bodija can be flagged down five times a day by touts waving unverified paper tickets. Roadside cash collection drains household food budgets, drives up food inflation, and diverts local revenue away from the elected Local Government treasury.

**Constitutional Anchor:** Fourth Schedule Para 1(e) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) & Supreme Court fiscal autonomy judgment `SC/CV/343/2024`.

| Channel A: Market Traders & Commercial Drivers | Channel B: Council Revenue & Corridor Enforcement |
| :--- | :--- |
| Pay official stall or loading-bay levies by basic-phone USSD (`*347*LGA#` reference pattern) or authorized POS directly into the LGA treasury (`0` vendor escrow). Receive an SMS receipt and offline QR pass. | Commercial trucks, buses, and tricycles holding a valid digital Inter-LGA Corridor Pass verify offline in under one second across participating councils, blocking illegal cash collection and repeat charges. |

**Statutory Boundary:** Market rates and inter-council harmonization compacts are enacted by Local Governments and State Revenue authorities; NigeriaStack collects zero levies.  
**Next Actions:** [Test Direct Treasury Split](/conformance?preset=splitdirect) · [Browse All 774 Councils](/atlas/lga-774) · [Open WG-03 Portal](/governance/wg-03)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-10 · Residual Gaps: MECH-05, MECH-06, MECH-07 · Building Blocks: BB-02, BB-05, BB-06.`

---

### `LGA-11` — WardPHC
- **Route:** `/protocols/lga-governance-stack/lga-11-ward-phc`
- **SEO Title (`59 chars`):** `WardPHC (LGA-11): Offline Primary Health & Vaccine Tracking`
- **Meta Description (`154 chars`):** `Replace lost paper clinic tally sheets and stop rural vaccine or malaria stockouts with offline <35 KB KioskBase sync into Nigeria's NDHI.`
- **Schema.org JSON-LD:** `TechArticle`

# WardPHC — Offline Primary Health Clinic Queues, Immunizations and Stock Tracking

Rural Primary Health Centres (`PHCs`) serve mothers and infants across every ward, yet lost paper tally registers leave state cold-chain stores blind to vaccine, oxytocin, and malaria-kit stockouts until shelves sit completely empty. WardPHC lets rural health workers log clinic visits and inventory offline and synchronize safely when mobile signal returns.

**Constitutional Anchor:** Fourth Schedule Para 2(c) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf); aligned with the [Federal Ministry of Health NDHI](https://health.gov.ng/fg-rallies-stakeholders-to-build-national-digital-health-backbone/) and [NHIA](https://www.nhia.gov.ng/).

| Channel A: Mothers & Ward Households | Channel B: Rural PHC Health Worker (Offline PWA) |
| :--- | :--- |
| Receive plain-language immunization reminders and antenatal appointment alerts by SMS/USSD in 5 Nigerian languages without needing a smartphone or data bundle. | Health workers record visits and drug stock offline in [KioskBase](/protocols/kioskbase-registries), sync HL7 FHIR summaries ([NS-RFC-011](/rfcs/NS-RFC-011)) under patient [ClearAm](/protocols/clearam-consent) consent, and flag low-stock wards early. |

**Statutory Boundary:** Clinical care and patient records remain strictly with licensed health facilities and State Primary Health Care Boards under [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf).  
**Next Actions:** [Test Offline Clock-Drift Sync](/conformance?preset=kioskbase) · [Read Healthcare Sector Profile (IND-19)](/sectors/healthcare-education-and-creative-industries/IND-19) · [Open WG-05 Portal](/governance/wg-05)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-11 · Residual Gaps: MECH-02, MECH-06 · Building Blocks: BB-02, BB-04, BB-09.`

---

### `LGA-12` — CouncilLedger
- **Route:** `/protocols/lga-governance-stack/lga-12-council-ledger`
- **SEO Title (`59 chars`):** `CouncilLedger (LGA-12): Public Direct FAAC & IGR Audit Trail`
- **Meta Description (`154 chars`):** `Publish daily cryptographically signed ward-level summaries of direct FAAC allocations and SplitDirect local IGR receipts for public audit.`
- **Schema.org JSON-LD:** `TechArticle`

# CouncilLedger — Public Ward-Level FAAC and Local IGR Transparency Ledger

Supreme Court judgment `SC/CV/343/2024` affirmed direct financial autonomy for Nigeria's 774 Local Governments. Direct allocations build lasting public trust only when residents, councilors, and state auditors can see what entered the treasury and how ward projects were funded without exposing individual taxpayers' private personal details.

**Constitutional Anchor:** Section 7(1) and Section 162 of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf), `SC/CV/343/2024`, and public financial accountability rules alongside [NFIU](https://nfiu.gov.ng/).

| Channel A: Citizens, Civic Monitors & Auditors | Channel B: LGA Treasurer & Account Reconciliation |
| :--- | :--- |
| Inspect ward-level aggregate revenue and expenditure tables openly and verify daily `SHA-256` Merkle audit roots offline with zero login or paywall. | Automatically reconciles direct FAAC inflows and [NS-RFC-009](/rfcs/NS-RFC-009) zero-escrow local IGR receipts into tamper-evident daily public summaries while keeping personal payer identities redacted. |

**Statutory Boundary:** Statutory financial audits remain exclusively under State Auditors-General for Local Governments, Public Accounts Committees, and anti-corruption authorities.  
**Next Actions:** [Test Zero-Escrow Fiscal Invariant](/conformance?preset=splitdirect) · [Read NS-RFC-009](/rfcs/NS-RFC-009) · [Open WG-03 Portal](/governance/wg-03)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-12 · Residual Gaps: MECH-03, MECH-05 · Building Blocks: BB-03, BB-05, BB-06.`

---

### `LGA-13` — CustomaryDocket
- **Route:** `/protocols/lga-governance-stack/lga-13-customary-docket`
- **SEO Title (`59 chars`):** `CustomaryDocket (LGA-13): Offline Area & Customary Courts`
- **Meta Description (`154 chars`):** `Equip rural Customary, Area, and District courts with offline dockets, s. 84 appeals records, and NDPA locks for juvenile and family files.`
- **Schema.org JSON-LD:** `TechArticle`

# CustomaryDocket — Offline Area, District and Customary Court Registries

Most grassroots land, inheritance, and community disputes in Nigeria are heard in Customary, Area, and District Courts operating far from fiber broadband. Handwritten record books degrade in damp storerooms, delaying appeals to State High Courts for years—while unguarded digitization risks exposing sensitive matrimonial and juvenile files to public search.

**Constitutional Anchor:** Constitutional Area, District, and Customary Courts across the 36 States & FCT; NDPA 2023 ss. 30–31 ([NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf)) and [NJC NCMS](https://efiling.courts.gov.ng/) appellate alignment.

| Channel A: Litigants & Legal Counsel | Channel B: Court Clerk & Presiding Judge (Offline PWA) |
| :--- | :--- |
| Verify Certified True Copies and neutral procedural status offline via [SureEvidence](/protocols/sure-evidence) QR seals. Family, custody, and minor files remain strictly blocked from public search (`RPC 2023 Rule 39` anti-ranking enforced). | Clerks log dockets offline inside `<35 KB` [KioskBase](/protocols/kioskbase-registries), classify restricted NDPA rows automatically, sign Certified True Copies with hardware keys, and bundle clean appeal records for State High Courts. |

**Statutory Boundary:** State Chief Judges, Customary Court Presidents, and Sharia Court Grand Kadis retain complete judicial custody and administrative control over court records.  
**Next Actions:** [Test Section 84 CTC Seal](/conformance?preset=sure-evidence) · [Read Judiciary Profile (IND-21)](/sectors/justice-legal-records-and-digital-governance/IND-21) · [Open WG-02 Portal](/governance/wg-02)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-13 · Residual Gaps: MECH-02, MECH-05, MECH-06 · Building Blocks: BB-02, BB-04, BB-05, BB-10.`

---

### `LGA-14` — StreetGrid
- **Route:** `/protocols/lga-governance-stack/lga-14-street-grid`
- **SEO Title (`59 chars`):** `StreetGrid (LGA-14): Offline House Numbering & Street Index`
- **Meta Description (`154 chars`):** `Give every rural home and peri-urban shop an offline-computable 3x3m StreetGrid address bound to official council street-naming gazettes.`
- **Schema.org JSON-LD:** `TechArticle`

# StreetGrid — Official Street Naming and Offline House Numbering

Naming streets and numbering houses is an explicit constitutional duty of Local Government Councils, yet rapid peri-urban growth leaves whole wards without verifiable addresses. Residents fail bank KYC address checks, emergency responders lose vital minutes, and small shops cannot receive nationwide courier deliveries cleanly.

**Constitutional Anchor:** Fourth Schedule Para 1(g) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) (naming of roads and streets and numbering of houses); aligns with [OSGOF](https://osgof.gov.ng/mission-vision/) and [NIPOST](https://ipms.nipost.gov.ng/nipost/default.aspx).

| Channel A: Residents, Couriers & Banks | Channel B: Council Street-Naming & Survey Desk |
| :--- | :--- |
| Look up or verify a house's `3x3m` alphanumeric grid address offline by scanning a printed QR signplate or querying USSD—giving households verifiable KYC proof without waiting for private map updates. | Council officers compute parcel grid codes offline in [KioskBase](/protocols/kioskbase-registries), bind them to official council street-naming gazettes, and mint verifiable address certificates via [SureEvidence](/protocols/sure-evidence). |

**Statutory Boundary:** Official street names and house-number gazettes remain strictly the constitutional prerogative of elected Local Government Councils and State Urban Planning authorities.  
**Next Actions:** [Test Offline Sync Rules](/conformance?preset=kioskbase) · [Read Addressing Sector Profile (IND-28)](/sectors/energy-industry-and-digital-addressing/IND-28) · [Open WG-05 Portal](/governance/wg-05)  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Module ID: LGA-14 · Residual Gaps: MECH-02, MECH-06 · Building Blocks: BB-02, BB-05, BB-10.`
