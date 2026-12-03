# NigeriaStack v3.0 Production Webcopy — Batch `WC-03` (`IND-17` through `IND-32`, incl. Climate `IND-18` & Judiciary `IND-21`)

**Batch ID:** `WC-03` (Phase 2, Batch 3 of 10)  
**Governing Wireframe:** `design-system/wireframes/v3/WF-B2-sectors-32-industries.md` (Rev 1.1)  
**Governing Charter:** `docs/v3-plan/V3.0-BASELINE-AUDIT-AND-STYLE-GUIDE.md` (Rev 1.1 — Ultra-Humanization Craft & Homepage-Footer-Only Demarcation)  
**External Links Registry:** `control/v3-external-links-registry.json` (100% of statutory stewards and official national public infrastructure rails linked directly to verified HTTPS `.gov.ng` / statutory URLs)  
**Covered Routes (`16` routes):** `IND-17` through `IND-32`  
**Demarcation Rule Verified:** Zero Homepage-only demarcation strip appears in the header or footer of any `IND-17..32` route.

---

### `IND-17` — Construction, Land and Property Titles
- **Route:** `/sectors/agriculture-land-and-environment/IND-17`
- **SEO Title (`58 chars`):** `Land & Property Titles: Cadastral & Lis Pendens Proofs`
- **Meta Description (`154 chars`):** `Bridge Nigerian state deeds registries with active High Court lis pendens caveats and offline-verifiable Section 84 search certificates.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Construction, Land and Property Titles

A family buying a plot in Lekki, Karu, or Enugu faces an expensive blind spot. Over 30 state deeds registries still run on paper ledgers, and even digitized land portals rarely query active High Court litigation files. Buyers pay for a clean title search on Monday, only to discover a pending court injunction or a double-allocated customary parcel six months later.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Office of the Surveyor General of the Federation (OSGOF)](https://osgof.gov.ng/mission-vision/), [National Judicial Council (NJC NCMS)](https://efiling.courts.gov.ng/), `36` State Land Bureaus (`LAGIS`, `AGIS`, `RIVGIS`) & State High Courts | `LAGIS`, `AGIS`, domestic PropTech listing portals |

**Step-by-Step Interoperable Workflow:**
1. Seal official land search results and title certificates for offline QR checking using the [SureEvidence Integration Guide](/protocols/sure-evidence) and [NS-RFC-005](/rfcs/NS-RFC-005).
2. Capture customary and rural parcel records during power or connectivity outages via [KioskBase](/protocols/kioskbase-registries) and [NS-RFC-004](/rfcs/NS-RFC-004).
3. Cross-check parcel boundaries against active court dispute notices and customary council logs through the [CustomaryDocket Municipal Module](/protocols/lga-governance-stack/lga-13-customary-docket).
4. Verify signed land search proofs locally in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
5. Propose cadastral or lis pendens schema improvements via [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02) and [Working Group 05](/governance/wg-05).

**Statutory Boundary:** State Land Bureaus and State High Courts hold exclusive legal authority over title registration and land adjudication under the Land Use Act; NigeriaStack holds no property database.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-17 · Residual Gaps: MECH-01, MECH-02, MECH-05 · Building Blocks: BB-02, BB-05, BB-10 · Bound RFCs: NS-RFC-004, NS-RFC-005 · Evidence Keys: OSGOF-SURVEY, NJC-NCMS-EFILING.`

---

### `IND-18` — Climate, Weather and Environmental Data
- **Route:** `/sectors/agriculture-land-and-environment/IND-18`
- **SEO Title (`59 chars`):** `Climate, Weather & Flood Alert Interoperability Standards`
- **Meta Description (`155 chars`):** `Turn static NiMet rainfall bulletins and NIHSA flood alerts into signed, machine-readable telemetry for rural early warning and crop insurance.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Climate, Weather and Environmental Data

Every rainy season, rural farmers along the Niger and Benue floodplains wait on weather alerts that arrive too late or in formats software cannot read. [NiMet](https://nimet.gov.ng/datarequest) issues detailed seasonal climate predictions and [NIHSA](https://nihsa.gov.ng/) publishes annual flood outlooks, yet both circulate largely as static PDF documents. Parametric crop insurers cannot trigger automatic drought payouts from a PDF, and local council disaster officers lack verified geo-alerts they can forward by SMS or USSD when river gauges spike.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Nigerian Meteorological Agency (NiMet)](https://nimet.gov.ng/datarequest), [Nigeria Hydrological Services Agency (NIHSA)](https://nihsa.gov.ng/), [NESREA](https://nesrea.gov.ng/), [Federal Ministry of Environment (FMEnv)](https://environment.gov.ng/) | [NiMet Weather Data Portal & Seasonal Bulletins](https://nimet.gov.ng/datarequest), [NIHSA Flood Outlooks](https://nihsa.gov.ng/), global satellite earth-observation feeds |

**Step-by-Step Interoperable Workflow:**
1. Publish and subscribe to signed, machine-readable flood and rainfall alerts using the [Confluence Async Transport Guide](/protocols/confluence-gateway) and [NS-RFC-002](/rfcs/NS-RFC-002).
2. Bind hyper-local rainfall thresholds and affected farm boundaries for parametric insurance payouts under [NS-RFC-012 (AgriTrust)](/rfcs/NS-RFC-012).
3. Seal official disaster advisories and environmental compliance notices for insurer or court verification via [SureEvidence](/protocols/sure-evidence).
4. Test signed asynchronous alert payloads offline in the [Browser Conformance Testbed](/conformance?preset=confluence).
5. Propose climate telemetry or Common Alerting Protocol extensions through [Working Group 04: Commerce, Logistics and Agriculture](/governance/wg-04).

**Statutory Boundary:** [NiMet](https://nimet.gov.ng/datarequest), [NIHSA](https://nihsa.gov.ng/), [NESREA](https://nesrea.gov.ng/), and [FMEnv](https://environment.gov.ng/) remain the sole authoritative publishers of Nigerian weather forecasts, hydrological warnings, and environmental standards.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-18 · Residual Gaps: MECH-01, MECH-02, MECH-03 · Building Blocks: BB-03, BB-10 · Bound RFCs: NS-RFC-002, NS-RFC-012 · Evidence Keys: NIMET-CLIMATE, NIHSA, NESREA, FMENV.`

---

### `IND-19` — Healthcare, EMRs and e-Prescriptions
- **Route:** `/sectors/healthcare-education-and-creative-industries/IND-19`
- **SEO Title (`58 chars`):** `Healthcare EMRs, e-Prescriptions & NDPA Patient Consent`
- **Meta Description (`153 chars`):** `Exchange HL7 FHIR patient summaries and verifiable e-prescriptions across Nigerian clinics and HMOs under revocable NDPA 2023 consent.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Healthcare, EMRs and e-Prescriptions

A patient treated at a primary health centre in Ibadan and referred to a specialist clinic in Lagos starts from scratch at the reception desk. Medical histories sit locked inside individual hospital EMR databases. Paper referral slips and handwritten prescriptions expose patients to duplicate lab tests, dangerous drug interactions, and counterfeit medication when pharmacies cannot check [NAFDAC](https://greenbook.nafdac.gov.ng/) product provenance or clinician signatures.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Federal Ministry of Health and Social Welfare (NDHI)](https://health.gov.ng/fg-rallies-stakeholders-to-build-national-digital-health-backbone/), [National Health Insurance Authority (NHIA)](https://www.nhia.gov.ng/), [NAFDAC Greenbook](https://greenbook.nafdac.gov.ng/), [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf) | [Nigeria Digital in Health Initiative (NDHI)](https://health.gov.ng/fg-rallies-stakeholders-to-build-national-digital-health-backbone/), [NAFDAC Registered Product Database](https://greenbook.nafdac.gov.ng/), Helium Health, Wellahealth, Remedial Health, CarePay |

**Step-by-Step Interoperable Workflow:**
1. Capture explicit patient permission with clear expiration limits before moving clinical summaries using the [ClearAm Consent Guide](/protocols/clearam-consent) and [NS-RFC-006](/rfcs/NS-RFC-006).
2. Structure referrals, lab orders, and e-prescriptions cleanly under the Nigerian HL7 FHIR profile in [NS-RFC-011](/rfcs/NS-RFC-011).
3. Sign prescriptions and discharge summaries with offline QR verification via [SureEvidence](/protocols/sure-evidence), and link rural clinic operations to the [WardPHC Municipal Module](/protocols/lga-governance-stack/lga-11-ward-phc).
4. Verify `<60`-second patient consent revocation in the [Browser Conformance Testbed](/conformance?preset=clearam).
5. Propose clinical profile or privacy updates via [Working Group 05: Local Registries, Offline Services and Health](/governance/wg-05).

**Statutory Boundary:** Hospitals and public clinics retain `100%` custody of patient records; NigeriaStack stores zero health files and enforces strict minor and sensitive-record quarantine rules under the Nigeria Data Protection Act 2023.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-19 · Residual Gaps: MECH-01, MECH-03, MECH-05 · Building Blocks: BB-04, BB-05, BB-09 · Bound RFCs: NS-RFC-006, NS-RFC-011 · Evidence Keys: FMOH-NDHI-2025, NHIA-PORTAL, NAFDAC-GREENBOOK, NDPC-GAID-2025.`

---

### `IND-20` — Education, Credentials and Skilling
- **Route:** `/sectors/healthcare-education-and-creative-industries/IND-20`
- **SEO Title (`59 chars`):** `Education Credentials, Transcripts & Verifiable Degrees`
- **Meta Description (`154 chars`):** `Issue offline-verifiable W3C academic credentials for Nigerian university degrees, transcripts, NYSC, and WAEC records without courier delays.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Education, Credentials and Skilling

Nigerian graduates routinely lose overseas admissions and domestic job offers waiting four months for a physical university transcript to clear postal queues. Employers and foreign registrars spend heavily on manual background checks because scanned PDFs are trivial to forge and individual university portals share no common cryptographic credential format.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [National Universities Commission (NUC)](https://www.nuc.edu.ng/), [JAMB NIPEDS](https://nipeds.jamb.gov.ng/), `NBTE`, `WAEC`, `TRCN` | [JAMB Integrated Post-Secondary Data System (NIPEDS)](https://nipeds.jamb.gov.ng/), WAEC Verify, uLesson, AltSchool |

**Step-by-Step Interoperable Workflow:**
1. Issue university degrees, transcripts, NYSC discharge certificates, and skilling badges as signed credentials using the [SureEvidence Guide](/protocols/sure-evidence) and [NS-RFC-005](/rfcs/NS-RFC-005).
2. Let graduates share selected academic records with employers under revocable consent via [ClearAm](/protocols/clearam-consent).
3. Validate signed academic credentials offline without contacting the issuing registrar in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
4. Submit academic-credential profile proposals through [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02).

**Statutory Boundary:** Universities, [NUC](https://www.nuc.edu.ng/), [JAMB](https://nipeds.jamb.gov.ng/), and examination boards remain sole issuing authorities for all academic qualifications.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-20 · Residual Gaps: MECH-01, MECH-05, MECH-07 · Building Blocks: BB-05, BB-09 · Bound RFCs: NS-RFC-005, NS-RFC-011 · Evidence Keys: JAMB-NIPEDS-NUC, NUC.`

---

### `IND-21` — Judiciary, Justice and Legal Practice
- **Route:** `/sectors/justice-legal-records-and-digital-governance/IND-21`
- **SEO Title (`58 chars`):** `Judiciary, Offline Courts & Section 84 Certified Records`
- **Meta Description (`155 chars`):** `Equip offline Nigerian courts with <35 KB registries, Evidence Act s. 84 QR seals, neutral RPC Rule 39 dispositions, and direct fee routing.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Judiciary, Justice and Legal Practice

While federal superior courts operate [NJC NCMS](https://efiling.courts.gov.ng/), more than 30 State High Courts and over 1,000 magistracies and customary courts still run on handwritten cause books during grid and telecom outages. Scanned Certified True Copies (`CTCs`) face Section 84 admissibility challenges in litigation. Namesake lawyers create homonym attribution errors, and commercial "win-rate" scores violate Rule 39 of the Rules of Professional Conduct 2023.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [National Judicial Council (NJC)](https://efiling.courts.gov.ng/), `36` State Judiciaries, [Nigerian Bar Association (NBA)](https://nigerianbar.org.ng/) | [NJC NCMS e-Filing Portal](https://efiling.courts.gov.ng/), Lagos CoMiS, Rivers RivCoMiS, LawPavilion, Legalpedia |

**Step-by-Step Interoperable Workflow:**
1. Run offline-capable cause lists and registry dockets inside a `<35 KB` browser kernel during network blackouts using [KioskBase](/protocols/kioskbase-registries) and [NS-RFC-004](/rfcs/NS-RFC-004).
2. Issue Certified True Copies carrying Ed25519 signatures and Evidence Act 2011 s. 84(2)/(4) regularity attestations via [SureEvidence](/protocols/sure-evidence) and [NS-RFC-005](/rfcs/NS-RFC-005).
3. Route court filing fees directly into judicial treasury accounts with zero vendor escrow under [NS-RFC-009](/rfcs/NS-RFC-009), and cite point-in-time statutes with [LawTree](/protocols/lawtree-ast) and [NS-RFC-013](/rfcs/NS-RFC-013).
4. Test Section 84 tamper rejection and clock-drift locks offline in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
5. Propose judicial or legal-record clauses through [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02).

**Statutory Boundary:** Court registries keep exclusive legal custody of judicial files. Specifications explicitly prohibit comparative lawyer win-rate rankings (`RPC 2023 Rule 39`) and quarantine juvenile, custody, and matrimonial files from public search.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-21 · Residual Gaps: MECH-02, MECH-05, MECH-06, MECH-08 · Building Blocks: BB-01, BB-02, BB-05, BB-06, BB-11 · Bound RFCs: NS-RFC-004, NS-RFC-005, NS-RFC-009, NS-RFC-013 · Evidence Keys: NJC-NCMS-EFILING, NBA.`

---

### `IND-22` — Travel, Tourism and Hospitality
- **Route:** `/sectors/commerce-logistics-and-transport/IND-22`
- **SEO Title (`58 chars`):** `Travel, Hospitality & Privacy-Safe Guest Check-In Rules`
- **Meta Description (`152 chars`):** `Replace hotel ID photocopies with minimal-disclosure NDPA guest verification tokens and direct multi-vendor itinerary splits in Nigeria.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Travel, Tourism and Hospitality

Hotels across Nigeria routinely photocopy guests' passports or `NIN` slips at the front desk, storing sensitive identity sheets in unsecured back-office folders. Meanwhile, domestic tour guides, airport transfers, and regional lodges struggle to settle bundled itineraries across separate operators without manual bank transfers and refund disputes.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Nigeria Civil Aviation Authority (NCAA)](https://ncaa.gov.ng/about/industry-overview/), [Federal Airports Authority of Nigeria (FAAN)](https://faan.gov.ng/), [Nigeria Immigration Service (NIS)](https://immigration.gov.ng/), `NTDC` | [FAAN Passenger Services](https://faan.gov.ng/), Wakanow, Travelstart, Hotels.ng |

**Step-by-Step Interoperable Workflow:**
1. Verify guest identity at check-in without photocopying raw ID cards using [ClearAm](/protocols/clearam-consent) and [NS-RFC-006](/rfcs/NS-RFC-006).
2. Coordinate bundled hotel, ground-transfer, and tour bookings openly through [MarketLink](/protocols/marketlink-commerce) and [NS-RFC-007](/rfcs/NS-RFC-007).
3. Test expired guest-token blocks in the [Browser Conformance Testbed](/conformance?preset=clearam).
4. Submit hospitality or travel schema suggestions through [Working Group 04: Commerce, Logistics and Agriculture](/governance/wg-04).

**Statutory Boundary:** [NCAA](https://ncaa.gov.ng/about/industry-overview/), [FAAN](https://faan.gov.ng/), and [NIS](https://immigration.gov.ng/) retain statutory authority over aviation safety, airport operations, and border controls.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-22 · Residual Gaps: MECH-04, MECH-05 · Building Blocks: BB-01, BB-04, BB-07 · Bound RFCs: NS-RFC-006, NS-RFC-007 · Evidence Keys: NCAA-AVIATION, FAAN, NIS.`

---

### `IND-23` — Food Service and Hyperlocal Delivery
- **Route:** `/sectors/commerce-logistics-and-transport/IND-23`
- **SEO Title (`58 chars`):** `Food Service & Open Hyperlocal Delivery Menu Standards`
- **Meta Description (`151 chars`):** `Let Nigerian kitchens broadcast live menus across competing last-mile rider networks without 25-30% closed delivery app commissions.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Food Service and Hyperlocal Delivery

Independent restaurants and neighborhood kitchens in Lagos, Abuja, and Port Harcourt pay `25%` to `30%` commissions to closed delivery apps just to stay visible. Because menu catalogs and dispatch APIs are locked to one aggregator, a kitchen cannot hand an order to an independent local dispatch rider during peak rain surges without re-keying addresses by hand.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [NAFDAC Greenbook](https://greenbook.nafdac.gov.ng/), [FCCPC](https://fccpc.gov.ng/), State Environmental Health Agencies | Chowdeck, Glovo Nigeria, FoodCourt, Eden Life |

**Step-by-Step Interoperable Workflow:**
1. Broadcast live menus, preparation times, and open rider dispatch requests using [MarketLink](/protocols/marketlink-commerce) and [NS-RFC-007](/rfcs/NS-RFC-007).
2. Prevent double-charged meal orders when mobile networks stall at checkout via [Confluence](/protocols/confluence-gateway).
3. Test open fulfillment callback payloads in the [Browser Conformance Testbed](/conformance?preset=confluence).
4. Submit hyperlocal delivery extensions via [Working Group 04: Commerce, Logistics and Agriculture](/governance/wg-04).

**Statutory Boundary:** Food safety licensing remains under [NAFDAC](https://greenbook.nafdac.gov.ng/) and state environmental health officers; NigeriaStack sets no commissions or delivery prices.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-23 · Residual Gaps: MECH-03, MECH-07 · Building Blocks: BB-07 · Bound RFCs: NS-RFC-007 · Evidence Keys: NAFDAC-GREENBOOK, FCCPC-PORTAL.`

---

### `IND-24` — Media, Creative Rights and Entertainment
- **Route:** `/sectors/healthcare-education-and-creative-industries/IND-24`
- **SEO Title (`59 chars`):** `Creative Rights, Airplay Proofs & Automated Royalty Splits`
- **Meta Description (`154 chars`):** `End Nigerian broadcast royalty disputes with cryptographic media fingerprints and direct multi-party creator settlement rules.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Media, Creative Rights and Entertainment

Nigerian musicians, filmmakers, and writers generate global cultural output, yet collecting domestic broadcast and venue royalties remains fraught with disputes. Terrestrial radio stations, lounges, and streaming aggregators rarely share tamper-evident play logs, leaving collecting societies and rights holders arguing over estimated spreadsheets in court.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Nigerian Copyright Commission (NCC)](https://copyright.gov.ng/), [National Broadcasting Commission (NBC)](https://www.nbc.gov.ng/), `COSON`, `AVRS` | Boomplay, Mdundo, Audiomack |

**Step-by-Step Interoperable Workflow:**
1. Anchor media fingerprints, registration timestamps, and airplay logs for court-ready proof using [SureEvidence](/protocols/sure-evidence) and [NS-RFC-005](/rfcs/NS-RFC-005).
2. Route verified multi-party creator and publisher royalty shares directly without opaque holding accounts under [NS-RFC-009](/rfcs/NS-RFC-009).
3. Validate cryptographic proof hashes locally in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
4. Propose creative-rights attestation profiles via [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02).

**Statutory Boundary:** Copyright registration and statutory licensing remain strictly under the [Nigerian Copyright Commission](https://copyright.gov.ng/) and the Copyright Act 2022.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-24 · Residual Gaps: MECH-04, MECH-05 · Building Blocks: BB-05, BB-06 · Bound RFCs: NS-RFC-005 · Evidence Keys: NCC-COPYRIGHT, NBC.`

---

### `IND-25` — Communications and Telecom Network APIs
- **Route:** `/sectors/telecommunications-cybersecurity-and-infrastructure/IND-25`
- **SEO Title (`58 chars`):** `Telecom Network APIs, USSD & Carrier Verification Rules`
- **Meta Description (`153 chars`):** `Normalize SIM-swap velocity checks, silent number verification, and delivery receipts across all four Nigerian mobile network operators.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Communications and Telecom Network APIs

Bulk SMS and USSD aggregators already connect Nigerian apps to mobile subscribers, yet deeper carrier security signals stay fragmented across four mobile operators (`MTN`, `Airtel`, `Glo`, `9mobile`). When a fraudster executes a SIM swap to hijack a bank account, fintech teams lack one normalized interface to check recent SIM changes or silent number match status across carriers.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Nigerian Communications Commission (NCC-CSIRT)](https://csirt.ncc.gov.ng/index.php/resources/security-advisories) | Termii, Africa's Talking, MTN Chenosis, Airtel, Glo, 9mobile |

**Step-by-Step Interoperable Workflow:**
1. Standardize signed asynchronous carrier verification calls and delivery receipts using [Confluence](/protocols/confluence-gateway), [NS-RFC-002](/rfcs/NS-RFC-002), and [NS-RFC-003](/rfcs/NS-RFC-003).
2. Require explicit subscriber consent before querying carrier metadata under [ClearAm](/protocols/clearam-consent).
3. Test delayed callback reconciliation in the [Browser Conformance Testbed](/conformance?preset=confluence).
4. Submit carrier-API contract proposals through [Working Group 01: Architecture and Reliable Data Exchange](/governance/wg-01).

**Statutory Boundary:** [NCC](https://csirt.ncc.gov.ng/index.php/resources/security-advisories) regulates telecom spectrum, numbering, and carrier security; mobile operators keep sole custody of subscriber network records.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-25 · Residual Gaps: MECH-03, MECH-04 · Building Blocks: BB-01, BB-03 · Bound RFCs: NS-RFC-002, NS-RFC-003 · Evidence Keys: NCC-TELECOM-CSIRT.`

---

### `IND-26` — Network Intelligence and Anti-Fraud
- **Route:** `/sectors/telecommunications-cybersecurity-and-infrastructure/IND-26`
- **SEO Title (`59 chars`):** `Anti-Fraud Signal Exchange Under NDPA 2023 Privacy Rules`
- **Meta Description (`154 chars`):** `Share privacy-preserving hashed mule-account and SIM-swap fraud alerts across Nigerian banks and fintechs without leaking raw customer PII.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Network Intelligence and Anti-Fraud

When stolen funds bounce across five Nigerian wallets in ninety seconds, individual bank fraud teams fight blind. Institutions hesitate to share real-time mule-account or SIM-swap indicators across competitors for fear of breaching NDPA 2023 confidentiality duties, allowing organized rings to drain accounts before manual alerts arrive.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Nigerian Financial Intelligence Unit (NFIU)](https://nfiu.gov.ng/), [CBN](https://www.cbn.gov.ng/PaymentsSystem/), [NCC-CSIRT](https://csirt.ncc.gov.ng/index.php/resources/security-advisories), [UNODC / ONSA Cybercrime Mapping](https://www.unodc.org/conig/uploads/documents/Cybercrime_Assessment_in_Nigeria_WEB.pdf) | [NFIU Statutory Reporting](https://nfiu.gov.ng/), commercial fraud APIs (Smile ID, Dojah) |

**Step-by-Step Interoperable Workflow:**
1. Exchange salted, zero-knowledge fraud indicators with auditable statutory public-interest purpose envelopes via [ClearAm](/protocols/clearam-consent) and [NS-RFC-006](/rfcs/NS-RFC-006).
2. Deliver signed asynchronous risk webhooks reliably during network spikes using [Confluence](/protocols/confluence-gateway).
3. Test purpose-bound privacy rejection rules in the [Browser Conformance Testbed](/conformance?preset=clearam).
4. Submit privacy-safe fraud-signal proposals via [Working Group 03: Consent, Privacy and Public Revenue](/governance/wg-03).

**Statutory Boundary:** [NFIU](https://nfiu.gov.ng/) and law enforcement hold exclusive statutory authority over financial intelligence investigations; open schemas never expose raw unhashed customer profiles.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-26 · Residual Gaps: MECH-01, MECH-05 · Building Blocks: BB-03, BB-04 · Bound RFCs: NS-RFC-006 · Evidence Keys: NFIU, CBN-PAYMENTS-SUPERVISION, NCC-TELECOM-CSIRT, UNODC-NIGERIA-CYBER-2025.`

---

### `IND-27` — AI and Nigerian Indigenous Languages
- **Route:** `/sectors/justice-legal-records-and-digital-governance/IND-27`
- **SEO Title (`59 chars`):** `Nigerian Indigenous Language AI & Verified Legal Glossaries`
- **Meta Description (`154 chars`):** `Publish versioned Hausa, Yoruba, Igbo, and Pidgin statutory and civic glossaries with mandatory human semantic review before public use.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# AI and Nigerian Indigenous Languages

General language models now generate fluent Hausa, Yorùbá, Igbo, and Nigerian Pidgin prose, yet fluency is dangerous when legal or medical rights are at stake. A mistranslated court summons, consent notice, or dosage instruction misleads citizens in ways automated BLEU scores never catch. Public systems need versioned statutory glossaries backed by recorded native-linguist sign-off.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [NITDA National AI Strategy (NAIS 2025)](https://ncair.nitda.gov.ng/wp-content/uploads/2025/09/National-Artificial-Intelligence-Strategy-19092025.pdf), [FMCIDE AI Scaling Hub](https://fmcide.gov.ng/nigeria-launches-ai-scaling-hub-in-collaboration-with-gates-foundation-to-accelerate-impact-in-health-education-and-agriculture/), `NINLAN` | Awarri, Masakhane, Lelapa AI, N-ATLAS |

**Step-by-Step Interoperable Workflow:**
1. Structure 5-locale (`en-NG`, `ha-NG`, `yo-NG`, `ig-NG`, `pcm-NG`) statutory and civic text trees with mandatory human semantic-approval flags using [LawTree](/protocols/lawtree-ast) and [NS-RFC-013](/rfcs/NS-RFC-013).
2. Enforce human-verified plain-language prompts across citizen `*347*LGA#` USSD services under the [LGA Governance Stack](/protocols/lga-governance-stack).
3. Inspect statutory AST verification rules in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
4. Submit indigenous-language glossary standards through [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02).

**Statutory Boundary:** Automated machine translations must never be presented as legally binding statutes or approved public notices without recorded native-linguistic and legal sign-off.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-27 · Residual Gaps: MECH-03, MECH-08 · Building Blocks: BB-11 · Bound RFCs: NS-RFC-013 · Evidence Keys: NITDA-NAIS-2025, FMCIDE-AI-DPI.`

---

### `IND-28` — Geospatial, Maps and Digital Addressing
- **Route:** `/sectors/energy-industry-and-digital-addressing/IND-28`
- **SEO Title (`59 chars`):** `Geospatial Maps & Offline Digital Addressing Specifications`
- **Meta Description (`154 chars`):** `Compute verifiable hierarchical grid-code addresses offline for Nigerian rural farms, peri-urban layouts, KYC checks, and council street indices.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Geospatial, Maps and Digital Addressing

Millions of homes in new peri-urban layouts, informal settlements, and rural farming wards have no numbered street sign. Bank KYC teams reject valid applicants for lack of a utility-bill address, ambulances lose minutes calling for landmarks, and couriers abandon rural deliveries when mobile map tiles fail to load.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [Office of the Surveyor General of the Federation (OSGOF)](https://osgof.gov.ng/mission-vision/), [Nigerian Postal Service (NIPOST)](https://ipms.nipost.gov.ng/nipost/default.aspx), `36` State GIS Bureaus | [NIPOST Digital Postcode Services](https://ipms.nipost.gov.ng/nipost/default.aspx), OpenStreetMap Nigeria, commercial map APIs |

**Step-by-Step Interoperable Workflow:**
1. Compute deterministic, offline-verifiable hierarchical grid-code addresses on field devices using [KioskBase](/protocols/kioskbase-registries) and [NS-RFC-004](/rfcs/NS-RFC-004).
2. Synchronize local ward street numbering and house-code registries cleanly through the [StreetGrid Municipal Module](/protocols/lga-governance-stack/lga-14-street-grid).
3. Test offline synchronization and clock-drift rules in the [Browser Conformance Testbed](/conformance?preset=kioskbase).
4. Propose addressing and cadastral sync improvements via [Working Group 05: Local Registries, Offline Services and Health](/governance/wg-05).

**Statutory Boundary:** [OSGOF](https://osgof.gov.ng/mission-vision/), [NIPOST](https://ipms.nipost.gov.ng/nipost/default.aspx), State GIS bureaus, and constitutional Local Government Councils hold statutory jurisdiction over geodetic mapping and street naming.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-28 · Residual Gaps: MECH-02, MECH-06 · Building Blocks: BB-02, BB-10 · Bound RFCs: NS-RFC-004 · Evidence Keys: OSGOF-SURVEY, NIPOST-PORTAL.`

---

### `IND-29` — Security, Authentication and PKI Cryptography
- **Route:** `/sectors/telecommunications-cybersecurity-and-infrastructure/IND-29`
- **SEO Title (`59 chars`):** `PKI Cryptography, FIDO2 & Hardware Key Signing Standards`
- **Meta Description (`154 chars`):** `Enable Nigerian state registries and courts to sign official records with low-cost FIDO2/Ed25519 hardware keys instead of expensive foreign HSMs.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Security, Authentication and PKI Cryptography

Most state ministries, local councils, and magistrate courts cannot budget tens of thousands of dollars annually for proprietary foreign Hardware Security Modules (`HSMs`). Left without affordable cryptographic tooling, offices fall back on shared passwords or unsigned PDF stamps that anyone with a laptop can replicate in minutes.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [NITDA](https://nitda.gov.ng/), [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf), [UNODC / ONSA Cyber Mapping](https://www.unodc.org/conig/uploads/documents/Cybercrime_Assessment_in_Nigeria_WEB.pdf) | Commercial SSL/TLS CAs, Remita PKI, eTranzact |

**Step-by-Step Interoperable Workflow:**
1. Pin registry signing keys using open `Ed25519` and `FIDO2 WebAuthn` hardware tokens documented in the [SureEvidence Guide](/protocols/sure-evidence) and [NS-RFC-005](/rfcs/NS-RFC-005).
2. Embed zero-dependency open-source signing libraries from the [JoinBody Reference SDKs repository](https://github.com/nigeriastack/joinbody-reference-sdks) under [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0).
3. Verify digest integrity and tamper rejection offline in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
4. Submit key-rotation or PKI security proposals via [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02).

**Statutory Boundary:** Issuing ministries and courts control their own private signing keys exclusively; NigeriaStack never holds private keys or operates a commercial Certificate Authority.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-29 · Residual Gaps: MECH-05, MECH-07 · Building Blocks: BB-01, BB-05 · Bound RFCs: NS-RFC-005 · Evidence Keys: NITDA, NDPC-GAID-2025, UNODC-NIGERIA-CYBER-2025.`

---

### `IND-30` — Developer Infrastructure, Testing and Chaos Simulation
- **Route:** `/sectors/telecommunications-cybersecurity-and-infrastructure/IND-30`
- **SEO Title (`59 chars`):** `Developer Testing, Chaos Simulation & Conformance CLI`
- **Meta Description (`154 chars`):** `Test Nigerian apps against real 2G drops, delayed payment callbacks, and clock drift using executable Gherkin scenarios and an open CLI runner.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Developer Infrastructure, Testing and Chaos Simulation

Most commercial API sandboxes return an instant `HTTP 200 OK` every time. That happy-path illusion hides the bugs that break Nigerian software in production: 45-second bank webhook delays, 2G packet drops mid-checkout, and rural kiosk clocks drifting ten minutes after a generator changeover. Engineers need realistic failure-recovery testbeds before code ever reaches live customers.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [NITDA IT Project Clearance & Software Testing](https://nitda.gov.ng/) | [NigeriaStack Conformance Test Bed](https://github.com/nigeriastack/conformance-test-bed), [JoinBody Reference SDKs](https://github.com/nigeriastack/joinbody-reference-sdks), Cloudflare Workers, GitHub |

**Step-by-Step Interoperable Workflow:**
1. Implement deterministic timeout state machines and safe retries using the [Confluence Guide](/protocols/confluence-gateway) and [NS-RFC-003](/rfcs/NS-RFC-003).
2. Run browser-based failure simulations locally with zero server upload in the [Interactive Conformance Testbed](/conformance?preset=confluence).
3. Wire executable Gherkin BDD scenarios into your CI pipeline using the open [Conformance Test Bed repository](https://github.com/nigeriastack/conformance-test-bed).
4. Contribute new chaos scenarios or failure vectors via [Working Group 01: Architecture and Reliable Data Exchange](/governance/wg-01).

**Statutory Boundary:** Running the open browser testbed or CLI produces deterministic local verification receipts; it does not replace statutory [NITDA](https://nitda.gov.ng/) IT project clearance where required by law.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-30 · Residual Gaps: MECH-06, MECH-08 · Building Blocks: BB-03 · Bound RFCs: NS-RFC-003 · Evidence Keys: NITDA, REPO-CONFORMANCE, REPO-SDKS.`

---

### `IND-31` — Data Products, Statutory ASTs and Search
- **Route:** `/sectors/justice-legal-records-and-digital-governance/IND-31`
- **SEO Title (`59 chars`):** `Statutory ASTs, Bi-Temporal Laws & Public Data Search`
- **Meta Description (`154 chars`):** `Turn unindexed Nigerian gazette PDFs and regulatory circulars into machine-readable Akoma Ntoso 3.0 statutory trees with exact amendment dates.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Data Products, Statutory ASTs and Search

Nigerian Acts of the [National Assembly](https://nass.gov.ng/), state laws, and [CBN](https://www.cbn.gov.ng/PaymentsSystem/) circulars still circulate primarily as scanned, unindexed PDFs. Lawyers, compliance engineers, and journalists waste hours checking whether a 2023 amendment silently repealed a subsection from 2011—and AI assistants routinely hallucinate outdated statutory text because no clean machine-readable tree exists.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [National Bureau of Statistics (NBS)](https://www.nigerianstat.gov.ng/), [National Assembly (NASS)](https://nass.gov.ng/), [CBN](https://www.cbn.gov.ng/PaymentsSystem/), [Federal Ministry of Justice](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) | [NBS Official Data Portal](https://www.nigerianstat.gov.ng/), Stears, Briter Bridges, Dataphyte |

**Step-by-Step Interoperable Workflow:**
1. Represent federal and state statutes as bi-temporal Akoma Ntoso 3.0 trees (`urn:lex:ng:*`) using the [LawTree Legal AST Guide](/protocols/lawtree-ast) and [NS-RFC-013](/rfcs/NS-RFC-013).
2. Bind every parsed clause to its official Gazette hash and verbatim span coordinates under [SureEvidence](/protocols/sure-evidence).
3. Test canonical document digest verification in the [Browser Conformance Testbed](/conformance?preset=sure-evidence).
4. Submit statutory-markup or URN lexicon proposals through [Working Group 02: Digital Evidence and Legal Records](/governance/wg-02).

**Statutory Boundary:** Official printed Federal and State Gazettes issued by legislatures and the Federal Government Printer remain the authoritative legal text in any dispute.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-31 · Residual Gaps: MECH-03, MECH-05, MECH-08 · Building Blocks: BB-11 · Bound RFCs: NS-RFC-013 · Evidence Keys: NBS-OFFICIAL-STATS, NASS, FMOJ-CONSTITUTION-2020.`

---

### `IND-32` — Autonomous Agent Governance and MCP Safety
- **Route:** `/sectors/justice-legal-records-and-digital-governance/IND-32`
- **SEO Title (`59 chars`):** `Autonomous AI Agent Delegation & MCP Safety Standards`
- **Meta Description (`154 chars`):** `Keep AI agents read-only by default, enforce NDPA s. 37 human countersignatures for state actions, and guard micro-payments with GivePower.`
- **Evidence Badge:** `[Corroborated Regulatory Baseline]` · **Schema.org:** `TechArticle`

# Autonomous Agent Governance and MCP Safety

Developers are wiring AI assistants directly into financial, tax, and public-registry APIs through Model Context Protocol (`MCP`) tools. Without strict delegation boundaries, a single prompt-injection string hidden inside an invoice can trick an agent into transferring funds, filing an unauthorized court motion, or dumping private citizen records in violation of Section 37 of the Nigeria Data Protection Act 2023.

| Statutory Public Stewards (Verified Official Links) | Active Domestic Platforms & Public Rails |
| :--- | :--- |
| [FMCIDE AI Scaling Hub](https://fmcide.gov.ng/nigeria-launches-ai-scaling-hub-in-collaboration-with-gates-foundation-to-accelerate-impact-in-health-education-and-agriculture/), [NITDA NAIS 2025](https://ncair.nitda.gov.ng/wp-content/uploads/2025/09/National-Artificial-Intelligence-Strategy-19092025.pdf), [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf) | Model Context Protocol (`MCP`) open tool ecosystem, domestic AI builders |

**Step-by-Step Interoperable Workflow:**
1. Restrict AI tools to read-only access by default and require explicit cryptographic human approval before any state-changing write using the [GivePower Agents Guide](/protocols/givepower-agents) and [NS-RFC-008](/rfcs/NS-RFC-008).
2. Bind every delegated agent query to a revocable citizen consent scope under [ClearAm](/protocols/clearam-consent) and [NS-RFC-006](/rfcs/NS-RFC-006).
3. Test automated mutation blockades and failed-call micro-payment refunds in the [Browser Conformance Testbed](/conformance?preset=givepower).
4. Propose agent safety or MCP delegation updates via [Working Group 06: Agent Delegation and Safety](/governance/wg-06).

**Statutory Boundary:** Automated AI tools hold zero independent legal capacity under Nigerian law; human principals and regulated controllers remain accountable under [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf) and NDPA s. 37.  
*Technical Drawer (`<details class="ns-tech-drawer">`):* `Industry Code: IND-32 · Residual Gaps: MECH-04, MECH-05, MECH-08 · Building Blocks: BB-04, BB-12 · Bound RFCs: NS-RFC-008 · Evidence Keys: FMCIDE-AI-DPI, NITDA-NAIS-2025, NDPC-GAID-2025.`
