# NigeriaStack v3.0 Production Webcopy — Batch `WC-09` (Sub-National Atlas Hubs & All 37 State/FCT Profiles)

**Batch ID:** `WC-09` (Phase 2, Batch 9 of 10)  
**Governing Wireframe:** `design-system/wireframes/v3/WF-B4-atlas-governance-6wg-portals.md` (Rev 1.1)  
**Governing Charter:** `docs/v3-plan/V3.0-BASELINE-AUDIT-AND-STYLE-GUIDE.md` (Rev 1.1 — Ultra-Humanization Craft & Homepage-Footer-Only Demarcation)  
**External Links Registry:** `control/v3-external-links-registry.json` (100% verified official statutory and `github.com/nigeriastack/*` HTTPS URLs)  
**Covered Routes (`40` routes):** `/atlas`, `/atlas/states`, `/atlas/lga-774`, and all `37` State & FCT Jurisdiction Profiles (`/atlas/states/AB` .. `/atlas/states/ZA`)  
**Bound RAG/AEO Benchmark:** `RAG-H2-15` (verified under `65` words)  
**Demarcation Rule Verified:** Zero Homepage-only demarcation strip appears in the header or footer of any `/atlas*` route.

---

## PART 1: Sub-National Readiness Atlas Overview (`/atlas`)

- **Route:** `/atlas`
- **SEO Title (`59 chars`):** `Sub-National DPI Atlas: 36 States, FCT & 774 Local Councils`
- **Meta Description (`155 chars`):** `Track digital public infrastructure across Nigeria's 36 states, FCT, and 774 constitutional councils using verifiable status categories—zero fake rankings.`
- **Schema.org JSON-LD:** `CollectionPage` + `AdministrativeArea` (`Nigeria`).

# Sub-National Digital Public Infrastructure Readiness Atlas

Digital reform in Nigeria succeeds or stalls at the sub-national level. Federal switches move money cleanly between Lagos and Abuja, yet land titles, magistrate courts, primary health clinics, state revenue desks, and market levies operate across `36` States, the Federal Capital Territory (`FCT`), and `774` constitutional councils.

## How does the Sub-National Readiness Atlas track digital public services across all 36 States, the FCT, and 774 Local Government Areas without fabricated rankings?

*(Answer-first lead — `50` words, bound to `RAG-H2-15`):*  
The Sub-National Atlas audits `36` States, the `FCT`, and `774` Local Government Areas across eight public infrastructure dimensions ([Sub-National Atlas repo](https://github.com/nigeriastack/subnational-readiness-atlas)). Instead of subjective league tables, it reports four verifiable categories—`[✓ Live Digital Service]`, `[? Active Pilot Program]`, `[0 Paper-Only Registry]`, and `[.. Not Yet Assessed]`—keeping public monitoring strictly factual.

**The Eight Audited Sub-National Dimensions:**

| Dimension | Plain-Language Scope Assessed | Primary Open Specification |
| :--- | :--- | :--- |
| **1. Judiciary & Magistracy** | Offline-capable High Court, Magistrate, and Customary registries with Section 84 seals | [KioskBase](/protocols/kioskbase-registries) · [SureEvidence](/protocols/sure-evidence) |
| **2. Land & Deeds Registries** | Cadastral parcel searches linked to active court dispute caveats (`lis pendens`) | [NS-RFC-004](/rfcs/NS-RFC-004) · [NS-RFC-005](/rfcs/NS-RFC-005) |
| **3. State Revenue & Direct Treasury** | Zero-escrow `CFRN s. 121(3)` pass-through settlement to official public accounts | [NS-RFC-009](/rfcs/NS-RFC-009) |
| **4. Health & Social Registries** | Patient-consented HL7 FHIR referrals aligned with [FMOHSW NDHI](https://health.gov.ng/fg-rallies-stakeholders-to-build-national-digital-health-backbone/) | [NS-RFC-011](/rfcs/NS-RFC-011) · [ClearAm](/protocols/clearam-consent) |
| **5. Civil Registration & Local Councils** | Offline birth/death/marriage proof and Fourth Schedule municipal modules | [LGA Stack (14 Modules)](/protocols/lga-governance-stack) |
| **6. Open Contracting & Procurement** | Geo-verified public-works milestone evidence blocking ghost contracts | [WardWorks (LGA-08)](/protocols/lga-governance-stack/lga-08-ward-works) |
| **7. Agricultural Extension & Land Polygons** | Offline smallholder farm polygons and verifiable warehouse receipts | [NS-RFC-012](/rfcs/NS-RFC-012) |
| **8. Fiber Right-of-Way & Sovereign Hosting** | Local data residency, open self-hosting, and `<35 KB` low-bandwidth access | [NS-RFC-001](/rfcs/NS-RFC-001) · [NS-RFC-004](/rfcs/NS-RFC-004) |

**Direct Atlas Navigation:** [Browse All 36 States & FCT](/atlas/states) · [Browse All 774 LGAs & Area Councils](/atlas/lga-774) · [Submit Verified State or Council Evidence via WG-05](/governance/wg-05)

---

## PART 2: Atlas Directories (`/atlas/states` & `/atlas/lga-774`)

### 2.1 36 States & FCT Directory (`/atlas/states`)
- **Route:** `/atlas/states`
- **SEO Title (`58 chars`):** `36 States & FCT Readiness Directory | NigeriaStack Atlas`
- **Meta Description (`154 chars`):** `Filter all 36 Nigerian states and the FCT by geopolitical zone, inspect verifiable 8-dimension readiness baselines, and open every local council roster.`
- **Schema.org JSON-LD:** `CollectionPage` + `ItemList` (`37` jurisdictions).

# 36 States and the Federal Capital Territory

Filter Nigeria's `37` sub-national jurisdictions by geopolitical zone (`North-Central`, `North-East`, `North-West`, `South-East`, `South-South`, `South-West`) or search by state name or capital. Every entry currently displays `[.. Not Yet Assessed]` across live deployment dimensions until primary field evidence or verified agency documentation is submitted and audited—zero synthetic scores are invented.

- **Filter Controls:** `<label for="atlas-zone">Filter by geopolitical zone</label>` (`All 37 Jurisdictions`, `North-Central (7)`, `North-East (6)`, `North-West (7)`, `South-East (5)`, `South-South (6)`, `South-West (6)`) · `<label for="atlas-state-q">Search state or capital</label>` · `aria-live="polite"`: `Showing {visible} of 37 jurisdictions.`
- **Provenance Export & Contribution:** Download open datasets directly from the [Sub-National Readiness Atlas repository](https://github.com/nigeriastack/subnational-readiness-atlas) (`CC0-1.0`) or [submit verified state deployment evidence via WG-05](/governance/wg-05).

### 2.2 774 Constitutional LGAs & Area Councils Directory (`/atlas/lga-774`)
- **Route:** `/atlas/lga-774`
- **SEO Title (`59 chars`):** `774 Constitutional LGAs & FCT Area Councils | NigeriaStack`
- **Meta Description (`155 chars`):** `Look up all 768 State Local Government Areas and 6 FCT Area Councils grounded in Section 3(6) of the 1999 Constitution, NBS metadata, and INEC records.`
- **Schema.org JSON-LD:** `CollectionPage` + `ItemList` (`774` constitutional councils).

# All 774 Constitutional Local Government Areas and FCT Area Councils

Section 3(6) and the First Schedule of the [1999 Constitution of the Federal Republic of Nigeria](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) establish `768` State Local Government Areas and `6` Federal Capital Territory Area Councils—corroborated against [NBS General Household Survey metadata](https://microdata.nigerianstat.gov.ng/index.php/catalog/82/variable/F93/V3866?name=lga) and [INEC official statements](https://wp1.inecnigeria.org/remarks-by-the-honourable-chairman-independent-national-electoral-commission-inec-prof-joash-amupitan-san-at-the-first-regular-consultative-meeting-with-media-executives-held-at-the-inec-confer/). Search any council below to inspect its verified constitutional identity, open all `14` Fourth Schedule municipal modules, or log verified field deployment evidence.

- **Filter Controls:** `<label for="lga-state-filter">Filter by State or FCT</label>` · `<label for="lga-search">Search council name or code (e.g. Bwari, Aba North, Eti-Osa)</label>` · `aria-live="polite"`: `Showing {visible} of 774 constitutional councils.`

---

## PART 3: Parametric Copy System & All 37 State / FCT Jurisdiction Profiles (`/atlas/states/{CODE}`)

### 3.1 Standardized State Profile Editorial Architecture (Applied Across All 37 Routes)
Every State / FCT profile replaces hollow blank stubs with four structured sections:
1. **Verified Constitutional Scope:** Official state/territory name, geopolitical zone, administrative capital, exact constitutional council count (`768` State LGAs + `6` FCT Area Councils = `774`), and direct links to every constituent council node.
2. **Eight-Dimension Readiness Matrix (`<table>` with `<th scope="col">`):** Honestly displays `[.. Not Yet Assessed]` where verified field deployment evidence has not yet been submitted, citing [FMOJ Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) and [NBS](https://www.nigerianstat.gov.ng/) identity provenance without inventing scores.
3. **Zero-License State Onboarding & Self-Hosting Track:** Links state CTOs, Attorneys-General, Chief Judges, and State IRS teams directly to [KioskBase](/protocols/kioskbase-registries), [SureEvidence](/protocols/sure-evidence), [SplitDirect (NS-RFC-009)](/rfcs/NS-RFC-009), [ClearAm](/protocols/clearam-consent), the [LGA Governance Stack](/protocols/lga-governance-stack), and the free [Conformance Testbed](/conformance).
4. **Verified Evidence Intake:** Direct link to [WG-05: Local Registries, Offline Services and Health](/governance/wg-05) so state agencies, civil society monitors, and local integrators can submit public HTTPS portal proofs for audit.

### 3.2 Complete 37-Jurisdiction Profile Roster (Unique SEO Titles, Capitals, Zones & Council Counts)

| Code | Route & Jurisdiction Profile | Geopolitical Zone | Capital | Constitutional Councils | Distinct SEO Title | Live Telemetry Status |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `AB` | [Abia State](/atlas/states/AB) | South-East | Umuahia | `17` LGAs | `Abia State DPI Readiness Profile (17 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `AD` | [Adamawa State](/atlas/states/AD) | North-East | Yola | `21` LGAs | `Adamawa State DPI Readiness Profile (21 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `AK` | [Akwa Ibom State](/atlas/states/AK) | South-South | Uyo | `31` LGAs | `Akwa Ibom State DPI Readiness Profile (31 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `AN` | [Anambra State](/atlas/states/AN) | South-East | Awka | `21` LGAs | `Anambra State DPI Readiness Profile (21 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `BA` | [Bauchi State](/atlas/states/BA) | North-East | Bauchi | `20` LGAs | `Bauchi State DPI Readiness Profile (20 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `BY` | [Bayelsa State](/atlas/states/BY) | South-South | Yenagoa | `8` LGAs | `Bayelsa State DPI Readiness Profile (8 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `BE` | [Benue State](/atlas/states/BE) | North-Central | Makurdi | `23` LGAs | `Benue State DPI Readiness Profile (23 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `BO` | [Borno State](/atlas/states/BO) | North-East | Maiduguri | `27` LGAs | `Borno State DPI Readiness Profile (27 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `CR` | [Cross River State](/atlas/states/CR) | South-South | Calabar | `18` LGAs | `Cross River State DPI Readiness Profile (18 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `DE` | [Delta State](/atlas/states/DE) | South-South | Asaba | `25` LGAs | `Delta State DPI Readiness Profile (25 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `EB` | [Ebonyi State](/atlas/states/EB) | South-East | Abakaliki | `13` LGAs | `Ebonyi State DPI Readiness Profile (13 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `ED` | [Edo State](/atlas/states/ED) | South-South | Benin City | `18` LGAs | `Edo State DPI Readiness Profile (18 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `EK` | [Ekiti State](/atlas/states/EK) | South-West | Ado-Ekiti | `16` LGAs | `Ekiti State DPI Readiness Profile (16 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `EN` | [Enugu State](/atlas/states/EN) | South-East | Enugu | `17` LGAs | `Enugu State DPI Readiness Profile (17 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `FC` | [Federal Capital Territory (FCT)](/atlas/states/FC) | North-Central | Abuja | `6` Area Councils | `Federal Capital Territory (FCT) DPI Profile (6 Councils)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `GO` | [Gombe State](/atlas/states/GO) | North-East | Gombe | `11` LGAs | `Gombe State DPI Readiness Profile (11 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `IM` | [Imo State](/atlas/states/IM) | South-East | Owerri | `27` LGAs | `Imo State DPI Readiness Profile (27 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `JI` | [Jigawa State](/atlas/states/JI) | North-West | Dutse | `27` LGAs | `Jigawa State DPI Readiness Profile (27 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `KD` | [Kaduna State](/atlas/states/KD) | North-West | Kaduna | `23` LGAs | `Kaduna State DPI Readiness Profile (23 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `KN` | [Kano State](/atlas/states/KN) | North-West | Kano | `44` LGAs | `Kano State DPI Readiness Profile (44 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `KT` | [Katsina State](/atlas/states/KT) | North-West | Katsina | `34` LGAs | `Katsina State DPI Readiness Profile (34 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `KE` | [Kebbi State](/atlas/states/KE) | North-West | Birnin Kebbi | `21` LGAs | `Kebbi State DPI Readiness Profile (21 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `KO` | [Kogi State](/atlas/states/KO) | North-Central | Lokoja | `21` LGAs | `Kogi State DPI Readiness Profile (21 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `KW` | [Kwara State](/atlas/states/KW) | North-Central | Ilorin | `16` LGAs | `Kwara State DPI Readiness Profile (16 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `LA` | [Lagos State](/atlas/states/LA) | South-West | Ikeja | `20` LGAs | `Lagos State DPI Readiness Profile (20 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `NA` | [Nasarawa State](/atlas/states/NA) | North-Central | Lafia | `13` LGAs | `Nasarawa State DPI Readiness Profile (13 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `NI` | [Niger State](/atlas/states/NI) | North-Central | Minna | `25` LGAs | `Niger State DPI Readiness Profile (25 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `OG` | [Ogun State](/atlas/states/OG) | South-West | Abeokuta | `20` LGAs | `Ogun State DPI Readiness Profile (20 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `ON` | [Ondo State](/atlas/states/ON) | South-West | Akure | `18` LGAs | `Ondo State DPI Readiness Profile (18 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `OS` | [Osun State](/atlas/states/OS) | South-West | Osogbo | `30` LGAs | `Osun State DPI Readiness Profile (30 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `OY` | [Oyo State](/atlas/states/OY) | South-West | Ibadan | `33` LGAs | `Oyo State DPI Readiness Profile (33 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `PL` | [Plateau State](/atlas/states/PL) | North-Central | Jos | `17` LGAs | `Plateau State DPI Readiness Profile (17 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `RI` | [Rivers State](/atlas/states/RI) | South-South | Port Harcourt | `23` LGAs | `Rivers State DPI Readiness Profile (23 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `SO` | [Sokoto State](/atlas/states/SO) | North-West | Sokoto | `23` LGAs | `Sokoto State DPI Readiness Profile (23 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `TA` | [Taraba State](/atlas/states/TA) | North-East | Jalingo | `16` LGAs | `Taraba State DPI Readiness Profile (16 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `YO` | [Yobe State](/atlas/states/YO) | North-East | Damaturu | `17` LGAs | `Yobe State DPI Readiness Profile (17 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |
| `ZA` | [Zamfara State](/atlas/states/ZA) | North-West | Gusau | `14` LGAs | `Zamfara State DPI Readiness Profile (14 LGAs)` | `[.. Not Yet Assessed]` (all `8` dims) |

---

### 3.3 Full Rendered State/Territory Exemplar — Federal Capital Territory (`/atlas/states/FC`)

# Federal Capital Territory (FCT Abuja) — Digital Public Infrastructure Profile

**Geopolitical Zone:** North-Central · **Administrative Seat:** Abuja · **Constitutional Councils:** `6` FCT Area Councils ([Abaji](/atlas/lga-774/FC/FC-LGA-01), [Abuja Municipal Area Council (AMAC)](/atlas/lga-774/FC/FC-LGA-02), [Bwari](/atlas/lga-774/FC/FC-LGA-03), [Gwagwalada](/atlas/lga-774/FC/FC-LGA-04), [Kuje](/atlas/lga-774/FC/FC-LGA-05), [Kwali](/atlas/lga-774/FC/FC-LGA-06))

The Federal Capital Territory administers six constitutional Area Councils recognized under Section 3(6) of the [1999 Constitution](https://justice.gov.ng/wp-content/uploads/2020/09/Nigerian-Constitution.pdf) and corroborated by [INEC official statements](https://wp1.inecnigeria.org/remarks-by-the-honourable-chairman-independent-national-electoral-commission-inec-prof-joash-amupitan-san-at-the-first-regular-consultative-meeting-with-media-executives-held-at-the-inec-confer/). While federal registries operate actively inside Abuja, NigeriaStack has not yet completed independent field verification across all eight FCT sub-national infrastructure dimensions; every cell therefore displays `[.. Not Yet Assessed]` rather than an invented readiness score.

**Ready-to-Adopt Open Standards for FCT Agencies & Area Councils:**
1. Pair area-council revenue collections across AMAC, Bwari, Gwagwalada, Kuje, Kwali, and Abaji with zero-escrow treasury routing under [NS-RFC-009](/rfcs/NS-RFC-009) and [MarketCollect (LGA-10)](/protocols/lga-governance-stack/lga-10-market-collect).
2. Equip satellite-town clinics, customary dockets, and council desks with `<35 KB` offline sync via [KioskBase](/protocols/kioskbase-registries) and [SureEvidence](/protocols/sure-evidence).
3. Test sample FCT council envelopes locally in the [Browser Conformance Testbed](/conformance?preset=splitdirect), or [submit verified FCT deployment evidence through WG-05](/governance/wg-05).
