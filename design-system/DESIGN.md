# DESIGN.md — NigeriaStack (`nigeriastack.org`) v3.0 Visual Intent & Swiss-Blueprint Contract

**Design Tradition:** Josef Müller-Brockmann Swiss International Style × Sovereign Archival Technical Blueprint  
**Token Authority:** `design-system/tokens/nigeriastack.dtcg.tokens.json` (`v3.0.0`) -> `design-system/tokens/tokens.css`  
**Verification Gate:** Gate NS-G5 (`scripts/ci/validate-tokens.sh`) + `scripts/v3/audit-ux-artboards.mjs`

---

## 1. Visual Intent & Anti-Slop Philosophy
NigeriaStack is a public-domain technical specification and conformance commons (`CC0-1.0`), not a commercial SaaS product. Every pixel communicates institutional neutrality, mathematical legibility, and offline-first resilience across Nigeria's 32 industries, 36 states, FCT, and 774 Local Government Areas.

- **Allowed Visual Vocabulary:** Archival parchment canvas (`#F8FAF8`), pure specification sheets (`#FFFFFF`), 1px Swiss grid hairlines (`#D4DDD7`), 2px structural ink rules (`#0D1512`), 4px Nigerian Federal Green (`#008751`) directional accents, high-contrast emerald actions (`#0A5C36`, `8.09:1` AAA), and `#0D1512` dark technical inspectors for JSON Schema / OpenAPI / Gherkin / USSD terminals.
- **Prohibited AI-Slop Patterns:** Zero neon/purple/indigo gradients, zero glassmorphism blur blobs, zero floating SaaS shadows, zero rounded marketing pills stacked in hero sections, zero login/pricing/demo chrome (`VETO-02`), zero cross-domain brand bleed (`VETO-01`).

---

## 2. Mathematical Grid & Proportional System
- **Base Spatial Unit:** `8px` (`--ns-primitive-space-2`), with `4px` micro-step (`--ns-primitive-space-1`) reserved strictly for focus offsets, inline padding, and border accents.
- **Maximum Content Measure:** `1360px` container (`--ns-layout-max-width`) with fluid responsive gutter `clamp(16px, 3vw, 40px)`.
- **Editorial Asymmetric Ratio:** `2fr : 1fr` (`.ns-grid-editorial`, equivalent to 8 columns : 4 columns on a 12-column Swiss grid) for narrative specification + provenance sidebar; `1.25fr : 1fr` (`.ns-grid-split`) for split-pane RFC clauses + dark code inspector and Working Group charter + public composer.
- **Line Measure:** Maximum `68ch` (`--ns-reading-measure`) on all narrative prose to preserve effortless reading cadence.
- **Structural Border Weight Hierarchy:**
  - `1px` (`--ns-primitive-border-hairline`) — internal table rows, grid wells, secondary cards.
  - `2px` (`--ns-primitive-border-structural`) — `<header>`, `<footer>`, `<thead>`, card headers, primary interactive frames.
  - `3px` (`--ns-primitive-border-focus`) — `:focus-visible` keyboard ring (`--ns-border-focus`, `offset: 2px`, WCAG 2.2 SC 2.4.13).
  - `4px` (`--ns-primitive-border-accent`) — directional accent edges (Federal Green on featured institutional panels, Homepage-only footer demarcation, status callouts).

---

## 3. Typographic Scale & Functional Role Separation
- **Archival Headings (`Source Serif 4`, Georgia fallback):** `h1` `clamp(1.65rem, 3.2vw, 2.55rem)`, `h2` `clamp(1.25rem, 2.1vw, 1.65rem)`, `h3` `clamp(1.05rem, 1.5vw, 1.22rem)`; tight tracking (`-0.015em`); strict heading continuity (`H1 -> H2 -> H3`, zero skipped levels).
- **Civic & Specification Prose (`Public Sans`, system sans fallback):** `16px` base (`1.6` line-height); all form inputs locked to `>= 16px` font size to prevent iOS auto-zoom.
- **Technical & Tabular Data (`JetBrains Mono`, monospace fallback):** `font-variant-numeric: tabular-nums` for RFC IDs, SHA-256 digests, ULIDs, USSD strings, and JSON schemas. Inside dark `.ns-terminal` panels, `<pre><code>` resets background and border to `transparent` so text maintains `> 15:1` contrast.

---

## 4. Constitutional Chrome & Accessibility Invariants
1. **Homepage-Footer-Only Demarcation (`VETO-05`):** The institutional demarcation notice appears exclusively in the `/` Homepage footer—never in `<header>` and never on any of the remaining `894` routes.
2. **Zero Backend Variable Bleed:** Raw `IND-*`, `MECH-*`, `BB-*`, and ULID prefixes stay inside collapsed `<details class="ns-tech-drawer">` elements or dark technical inspector panels.
3. **4-Viewport & `+35%` Quad-Locale Resilience:** Every template passes `0px` horizontal overflow across `1440px`, `768px`, `390px`, and `320px` (`400%` zoom reflow), including under `+35%` Nigerian-diacritic (`ẹ`, `ọ`, `ṣ`, `ɗ`, `ƙ`, `ń`) pseudo-localization expansion.
4. **Touch & Keyboard Contract:** All interactive buttons and links `>= 44px`, form controls `>= 48px`, `Tab`/`Shift+Tab` trap-free, `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)` mandatory.
5. **Human-in-the-Loop Governance:** Automated Playwright/CI JSON receipts explicitly declare `automatedChecksOnly: true` and `ownerSignOffStatus: "PENDING_HUMAN_REVIEW"` until signed off by a human reviewer.
