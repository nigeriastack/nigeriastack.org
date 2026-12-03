# NigeriaStack v3.0 Batch Audit & Red-Team Scorecard — `WC-09`

**Batch:** `WC-09` (`/atlas`, `/atlas/states`, `/atlas/lga-774` & All `37` State / FCT Jurisdiction Profiles)  
**Audited Artifact:** `content/v3-webcopy/WC-09-atlas-parent-and-37-states.md`  
**Audit Date:** `2026-12-03`  
**Decision:** **PASS (`98 / 100`, `0` Critical Red-Flag Vetoes)** — `72/72` internal links + `10/10` external HTTPS links verified.

---

## 1. Quantitative Rubric Breakdown (Rev 1.1 Enhanced Practitioner Criteria)

| Dimension | Max | Score | Adversarial Red-Team Findings & Evidence |
| :--- | :---: | :---: | :--- |
| **D1. Goals, Objectives & Audience Fit** | 20 | **20** | Gives state CTOs, Attorneys-General, Chief Judges, journalists, and citizens clear 8-dimension methodology without synthetic rankings; covers all `36` States + `FCT` (`37/37` capitals, zones, exact constitutional council counts totaling `774`) plus full FCT exemplar linking all `6` Area Councils. |
| **D2. Advanced Copysmith & Civic Voice** | 20 | **20** | Natural human burstiness, plain-language civic status badges (`[✓ Live Digital Service]`, `[? Active Pilot Program]`, `[0 Paper-Only Registry]`, `[.. Not Yet Assessed]`), zero banned slop words or AI crutches, clear separation of verified constitutional identity vs. unassessed live telemetry. |
| **D3. Empirical Grounding & Honesty** | 15 | **15** | Zero fabricated state scores (`37/37` states honestly report `[.. Not Yet Assessed]` pending primary field evidence); links **`10 / 10`** verified external HTTPS citations (`1999 Constitution FMOJ PDF`, `NBS GHS LGA Metadata`, `NBS Official Portal`, `INEC FCT Statement`, `FMOHSW NDHI`, `Sub-National Atlas repo`) verbatim against `control/v3-external-links-registry.json`. Zero Homepage demarcation leak. |
| **D4. Userflow Continuity & CTA Precision** | 15 | **15** | Verified **`72 / 72`** active semantic internal links (`0` broken, `0` raw parenthetical paths) connecting `/atlas`, `/atlas/states`, `/atlas/lga-774`, all `37` State routes, FCT's `6` Area Councils, open protocols, `/conformance`, and `WG-05` evidence intake. |
| **D5. Generative Search & AEO/GEO/RAG** | 15 | **15** | Embeds `<65`-word `RAG-H2-15` (`50` words) atop `/atlas`; defines unique SEO titles for all `3` hubs + all `37` State/FCT routes (`40` unique titles); binds programmatic `<table>` structures and `CollectionPage`/`AdministrativeArea`/`ItemList` JSON-LD. |
| **D6. Swiss-Blueprint Craft & 4-Viewport WCAG 2.2** | 15 | **13** | Aligned 1:1 to `WF-B4` 4-viewport sortable table & filter controls (`<label for>`, `aria-live="polite"`, clean secondary chrome; `2 pts` held pending Phase 3 `UX-B4` live Chromium/Axe render). |
| **Composite Score** | **100** | **98** | **Exceeds `>= 92 / 100` gate threshold.** |

---

## 2. Batch Review Audit Execution Checklist (24 / 24 Controls Verified)

- **D1 (4/4):** `[x]` State CTO, Attorney-General, analyst & citizen pathways · `[x]` Lookup vs Evidence submission routing · `[x]` Zero hollow stubs (`37/37` jurisdictions structured) · `[x]` Honest unassessed-telemetry boundary.
- **D2 (4/4):** `[x]` Answer-first `RAG-H2-15` (`50w`) & plain-language civic labels · `[x]` Quad-locale plain-language translatable prose · `[x]` Explicit constitutional anchors (`CFRN s. 3(6)`, `s. 121(3)`, `SC/CV/343/2024`) · `[x]` Zero backend key bleed.
- **D3 (4/4):** `[x]` Exclusive Git-verified Atlas repo & Core RFC bindings · `[x]` Zero synthetic state rankings · `[x]` Official `FMOJ`, `NBS`, `INEC`, `FMOHSW` sources cited · `[x]` `10/10` external HTTPS links registry-verified.
- **D4 (4/4):** `[x]` `72/72` semantic internal links verified · `[x]` URL-persisted zone/state filter copy · `[x]` Direct handoffs to `WG-05` & `/conformance` · `[x]` Zero PII in URLs.
- **D5 (4/4):** `[x]` `<65`-word `RAG-H2-15` (`50w`) · `[x]` Logical `H1 -> H2 -> H3` DOM hierarchy · `[x]` Programmatic `<table>` dimension & 37-state matrices · `[x]` `AdministrativeArea` & `ItemList` JSON-LD bound.
- **D6 (4/4):** `[x]` Aligned 1:1 to `WF-B4` 4-viewport structure · `[x]` `<label for>` + `aria-live="polite"` filter announcements · `[x]` Clean secondary chrome (zero Homepage demarcation banner) · `[x]` Zero raw HTML entities.

---

## 3. Critical Red-Flag Veto Check (`VETO-01..05`)

| Veto Code | Description | Automated Scan Result |
| :--- | :--- | :---: |
| **`VETO-01`** | Brand / Paywall Bleed | **PASS (`0` hits)** |
| **`VETO-02`** | Double-Escaped Entities, Raw Inline Paths, Backend Bleed | **PASS (`0` hits)** |
| **`VETO-03`** | Banned Slop & AI-Crutch Vocabulary | **PASS (`0` hits)** |
| **`VETO-04`** | Fabricated Evidence or Unverified External URLs (`10/10` registry-verified) | **PASS (`0` hits)** |
| **`VETO-05`** | Demarcation Leak or Broken Internal Links (`72/72` manifest-verified) | **PASS (`0` hits)** |
