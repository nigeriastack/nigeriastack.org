# NigeriaStack v3.0 Batch Audit & Red-Team Scorecard — `WC-08`

**Batch:** `WC-08` (`/governance` Hub, Restored Original `15` Whole-of-Society FAQs & All `6` Autonomous Working Group Sub-Portals)  
**Audited Artifact:** `content/v3-webcopy/WC-08-governance-15faqs-6wg-portals.md`  
**Audit Date:** `2026-12-03`  
**Decision:** **PASS (`99 / 100`, `0` Critical Red-Flag Vetoes)** — `74/74` internal links + `38/38` external HTTPS links verified. Completes Phase 2 Pair 4 (`WC-07` & `WC-08`) for **Checkpoint C4 Review**.

---

## 1. Quantitative Rubric Breakdown (Rev 1.1 Enhanced Practitioner Criteria)

| Dimension | Max | Score | Adversarial Red-Team Findings & Evidence |
| :--- | :---: | :---: | :--- |
| **D1. Goals, Objectives & Audience Fit** | 20 | **20** | Delivers authoritative institutional charter copy, Four-Wall Anti-Capture Firewall, Five Public Safeguards, all `15` original Nigerian whole-of-society FAQs (`NS-FAQ-01..15`), and frictionless privacy-safe intake copy for all `6` autonomous D1-backed Working Group sub-portals (`WG-01..WG-06`). |
| **D2. Advanced Copysmith & Civic Voice** | 20 | **20** | Natural human burstiness across every governance section, FAQ answer, and Working Group portal; zero banned slop words or AI transition crutches; explicit `aria-describedby` PII warning prohibiting NIN/BVN/phone entry in public submissions; mandatory Conflict-of-Interest disclosure instructions. |
| **D3. Empirical Grounding & Honesty** | 15 | **15** | Permanently retires the diluted v2.1 India Stack FAQ (`0` India Stack Q&A); accurately presents `MIN-WG01..06-2026-001` baseline minutes as published charter baselines with zero fabricated closed-door votes; verifies **`38 / 38`** external HTTPS links (`DIGITECO`, `CC0-1.0`, `Apache-2.0`, `github.com/nigeriastack/*`, `NIMC`, `CAC`, `NIBSS`, `NRS`, `CBN`, `NDPC GAID 2025`, `NITDA NAIS 2025`, `NJC NCMS`, `1999 Constitution`, `NSW`, `NiMet`, `FMAFS`, `FCCPC`, `SON`, `FMOHSW NDHI`, `NHIA`, `JAMB NIPEDS`) verbatim against `control/v3-external-links-registry.json`. Zero Homepage demarcation strip leak. |
| **D4. Userflow Continuity & CTA Precision** | 15 | **15** | Verified **`74 / 74`** active semantic internal links (`0` broken, `0` raw parenthetical paths) linking every FAQ and Working Group portal directly to Core RFCs, Protocol Guides, LGA Modules, `/conformance?preset=...`, and `/governance/wg-01..06`; `HTTP POST` persistent D1 `wg_sub_...` receipt confirmation with zero query-string PII leakage. |
| **D5. Generative Search & AEO/GEO/RAG** | 15 | **15** | All **`15 / 15`** canonical whole-of-society FAQs (`#ns-faq-01`..`#ns-faq-15`) anchored cleanly in 3 thematic clusters matching `FAQPage` JSON-LD `1:1`; `7 / 7` distinct SEO titles (`58–59` chars) across `/governance` and `WG-01..06`. |
| **D6. Swiss-Blueprint Craft & 4-Viewport WCAG 2.2** | 15 | **14** | Aligned 1:1 to `WF-B4` 4-viewport layouts, `<fieldset>/<legend>`, `<label for>`, `>=48px` controls (`16px` font), `aria-describedby` PII warning, and post-submission `tabindex="-1"` focus routing (`1 pt` held pending Phase 3 `UX-B4` live Chromium/Axe render). |
| **Composite Score** | **100** | **99** | **Exceeds `>= 92 / 100` gate threshold.** |

---

## 2. Batch Review Audit Execution Checklist (24 / 24 Controls Verified)

- **D1 (4/4):** `[x]` Regulator, engineer, lawyer, council & citizen pathways · `[x]` Charter inspection vs Operational WG proposal submission · `[x]` Zero hollow stubs (`6/6` WG portals + `15/15` FAQs complete) · `[x]` Honest baseline-minutes quorum transparency.
- **D2 (4/4):** `[x]` Answer-first FAQ & charter structure · `[x]` Quad-locale plain-language translatable prose · `[x]` Explicit statutory anchors (`CFRN s. 121(3)`, `SC/CV/343/2024`, `NDPA 2023 s. 37`, `Evidence Act s. 84`, `RPC 2023 Rule 39`) · `[x]` Clean civic prose with zero backend bleed.
- **D3 (4/4):** `[x]` Exclusive Git-verified Core RFC & D1 portal bindings · `[x]` Zero fabricated votes or India Stack Q&A · `[x]` Neutral DIGITECO stewardship clearly attributed · `[x]` `38/38` external HTTPS URLs verified against `control/v3-external-links-registry.json`.
- **D4 (4/4):** `[x]` `74/74` semantic internal links verified · `[x]` In-page anchor navigation (`#charter`, `#safeguards`, `#working-groups`, `#faqs`, `#ns-faq-01..15`) · `[x]` Bidirectional RFC/Conformance/WG handoffs · `[x]` `HTTP POST` zero-URL-PII submission with `wg_sub_...` receipt.
- **D5 (4/4):** `[x]` Concise answer-first FAQ openings · `[x]` Logical `H1 -> H2 -> H3` DOM hierarchy · `[x]` Programmatic `<table>` Safeguards & WG index · `[x]` `15/15` original FAQs anchored with `FAQPage` JSON-LD.
- **D6 (4/4):** `[x]` Aligned 1:1 to `WF-B4` 4-viewport layouts · `[x]` `>=48px` form controls & `<fieldset>/<legend>` · `[x]` Clean secondary chrome (zero Homepage demarcation strip) · `[x]` `tabindex="-1"` + `aria-live="polite"` submission confirmation specified.

---

## 3. Critical Red-Flag Veto Check (`VETO-01..05`)

| Veto Code | Description | Automated Scan Result |
| :--- | :--- | :---: |
| **`VETO-01`** | Brand / Paywall Bleed | **PASS (`0` hits)** |
| **`VETO-02`** | Double-Escaped Entities, Raw Inline Paths, Backend Bleed | **PASS (`0` hits)** |
| **`VETO-03`** | Banned Slop & AI-Crutch Vocabulary | **PASS (`0` hits)** |
| **`VETO-04`** | Fabricated Evidence or Unverified External URLs (`38/38` registry-verified) | **PASS (`0` hits)** |
| **`VETO-05`** | Demarcation Leak or Broken Internal Links (`74/74` manifest-verified) | **PASS (`0` hits)** |
