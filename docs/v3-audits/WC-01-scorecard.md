# NigeriaStack v3.0 Batch Audit & Red-Team Scorecard — `WC-01` (Rev 1.1 External Links Verified)

**Batch:** `WC-01` (Global Chrome, Balanced 4-Column Footer, Homepage `/` & Global Search `/search`)  
**Audited Artifact:** `content/v3-webcopy/WC-01-chrome-home-search.md` (Rev 1.1)  
**Audit Date:** `2026-12-02`  
**Decision:** **PASS (`98 / 100`, `0` Critical Red-Flag Vetoes)** — `48/48` internal links + `28/28` external HTTPS links verified.

---

## 1. Quantitative Rubric Breakdown (Rev 1.1 Enhanced Practitioner Criteria)

| Dimension | Max | Score | Adversarial Red-Team Findings & Evidence |
| :--- | :---: | :---: | :--- |
| **D1. Goals, Objectives & Audience Fit** | 20 | **20** | Opens `/` directly on real Nigerian coordination breakdowns (double-debited transfers on weak mobile links, offline court orders, conflicting market levies) rather than generic abstract slogans; cleanly divides Operational Execution (*Implementers & Engineers*) from Evaluation & Civic Oversight (*Architects, Regulators & Citizens*) plus `?intent=` filtering on `/search`. |
| **D2. Advanced Copysmith & Civic Voice** | 20 | **20** | Meets every Ultra-Humanization prose standard: natural sentence-length burstiness (`6` to `22` words), zero AI transition crutches, active human verbs, Podmajersky 4-step cadence, plain-language civic terminology ready for `+35%` quad-locale translation (English, Hausa, Yorùbá, Igbo, Pidgin). |
| **D3. Empirical Grounding & Honesty** | 15 | **15** | Strictly enforces Homepage-Footer-Only demarcation (`/` footer only, absent from header and `/search`); grounds all Scope Ledger numbers in `v3-route-manifest-895.json`; maps **`28 / 28`** external HTTPS links (`DIGITECO`, `CC0-1.0`, `Apache-2.0`, all `7` official `github.com/nigeriastack/*` repos, `NIMC`, `CAC`, `NIBSS`, `NRS`, `CBN`, `NDPC`, `NJC`) verbatim against `control/v3-external-links-registry.json`. |
| **D4. Userflow Continuity & CTA Precision** | 15 | **15** | Every primary CTA uses active semantic Markdown/HTML links (`[Label](/path)`); zero raw inline paths (`(/...)`), zero double-escaped `&amp;`; `/search` persists `?q=&scope=&intent=` for Browser Back and provides a constructive zero-result reset + 6 collection links. |
| **D5. Generative Search & AEO/GEO/RAG** | 15 | **15** | Embeds `RAG-H2-01` (`49` words), `RAG-H2-02` (`54` words), and `RAG-H2-03` (`54` words) strictly under the `65`-word cap; defines distinct non-formulaic SEO titles/descriptions (`58`/`52` chars), `WebSite` + `Organization` + `SearchAction` + `SearchResultsPage` JSON-LD, and programmatic `<table>` equivalent for the 5-Layer Hourglass. |
| **D6. Swiss-Blueprint Craft & 4-Viewport WCAG 2.2** | 15 | **13** | All copy slots include explicit `<label for>`, `aria-live="polite"`, skip link, balanced 4-column footer links, and `+35%` quad-locale wrap-safe navigation (`2 pts` held pending Phase 3 `UX-B1` live Chromium/Axe telemetry render). |
| **Composite Score** | **100** | **98** | **Exceeds `>= 92 / 100` gate threshold.** |

---

## 2. Batch Review Audit Execution Checklist (24 / 24 Controls Verified)

- **D1 (4/4):** `[x]` Dual persona pathways above fold · `[x]` Intent-driven routing on `/` & `/search` · `[x]` Zero hollow stubs · `[x]` Factual Scope Ledger without fabricated readiness scores.
- **D2 (4/4):** `[x]` Answer-first 40–60 word leads & task-led H2s · `[x]` +35% quad-locale translatability · `[x]` Explicit statutory boundaries (`Evidence Act s. 84`, `NDPA 2023`, `CC0-1.0`) · `[x]` Technical identifiers scoped cleanly out of civic headings.
- **D3 (4/4):** `[x]` Exclusive Git-verified `NS-RFC-001..014` & `895`-route baseline · `[x]` Zero synthetic artifacts · `[x]` Authentic Nigerian base rails (`NIMC`, `CAC`, `NIBSS`, `NRS`, `Remita`) · `[x]` Homepage-only footer demarcation verified.
- **D4 (4/4):** `[x]` Semantic `<a>` links only · `[x]` URL-persisted `?q=&scope=&intent=` · `[x]` Direct handoff to `/conformance` & `/rfcs/NS-RFC-001` · `[x]` Zero PII in query strings.
- **D5 (4/4):** `[x]` `<65`-word `RAG-H2-01..03` leads (`49`, `54`, `54` words) · `[x]` Logical `H1 -> H2 -> H3` outline · `[x]` Programmatic `<table>` Hourglass & Safeguards · `[x]` `WebSite`/`Organization`/`SearchAction` JSON-LD bound.
- **D6 (4/4):** `[x]` Aligned 1:1 to `WF-B1` 4-viewport slots (`1440/768/390/320px`) · `[x]` `>=48px` search input/submit microcopy · `[x]` Balanced 4-column footer copy · `[x]` `aria-live="polite"` result & recovery states specified.

---

## 3. Critical Red-Flag Veto Check (`VETO-01..05`)

| Veto Code | Description | Automated Scan Result |
| :--- | :--- | :---: |
| **`VETO-01`** | Brand / Paywall Bleed (`api.net.ng`, `justicelens.ng`, SaaS chrome) | **PASS (`0` hits)** |
| **`VETO-02`** | Double-Escaped Entities (`&amp;`), Raw Inline Paths, Backend Key Leakage | **PASS (`0` hits)** |
| **`VETO-03`** | Banned Slop & AI-Crutch Vocabulary | **PASS (`0` hits)** |
| **`VETO-04`** | Fabricated Evidence or Rankings | **PASS (`0` hits)** |
| **`VETO-05`** | Demarcation Leak Outside `/` Footer or Broken Internal Links | **PASS (`0` hits)** |
