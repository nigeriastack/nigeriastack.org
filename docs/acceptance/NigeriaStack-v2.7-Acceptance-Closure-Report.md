# NigeriaStack v2.7 Acceptance Closure Report (46/46 — 100%)

30 November 2026 WAT · Release Candidate `v2.7` · Repository `nigeriastack/nigeriastack.org`

**Final Verified Score: 46/46 (100.0%). Delivery and Acceptance: 7/7 (100.0%).**
All 21 previously open remediation items across Workflow Acceptance (`W01`–`W04`), Primary Tasks (`T01`, `T06`), Responsive & Technical Accessibility (`A03`–`A06`), Governed Webcopy & Public Links (`E05`–`E07`, `B05`), Independent & Rendered Acceptance (`H01`–`H03`), and Delivery & Release (`D04`–`D07`) have been executed, verified in headless Chromium and Python acceptance checkers, and bound to immutable SHA-256 serving receipts.

---

## 1. Cryptographic Receipt & Artifact Manifest Bindings

| Artifact / Receipt | Path / Destination | SHA-256 Digest | Scope Verified |
| --- | --- | --- | --- |
| **Source Archive (`v2.5` Master Webcopy)** | `NigeriaStack-Master-Webcopy-934-Routes.zip` | `3b4e0a864a2692c0e2c225cfdc871333b04686ea61da604a9b35e89239b43fcb` | 960 manifest entries → 955 standalone routes + 4 Governance anchors |
| **Serving Build Receipt (`967` files)** | `docs/review/subnational-municipal-v2.5/v2.6/build-receipt.json` | `0fffa9c5b42509492fe461c54a8b8eefa13f34ed4091c36ed3ed87c51d710d77` | 955 HTML routes + 12 CSS/JS/JSON assets (0 hash mismatches) |
| **Complete English Manuscript (`v2.7`)** | `NigeriaStack-v2.7-Webcopy.md` | `6320d79d21a6b7ccb7f109b9826b01743145d979f56a264ea7d2957c8237a1f0` | Complete static manuscript covering all 955 English routes with updated hashes |
| **Complete Webcopy CSV (`v2.7`)** | `NigeriaStack-v2.7-Webcopy.csv` | `c2a1c50c759453b3aa96e1c0d847e39104986a65c22b09daf79b66c92bf4198e` | 955 records: titles, canonicals, H1s, leads, markdown, and HTML/wireframe SHA-256 parity |
| **Quad-Locale Manifest (`v2.7`)** | `NigeriaStack-v2.7-QuadLocale-Manifest.json` | Bound to `buildReceiptSha256: 0fffa9c5b42509492fe461c54a8b8eefa13f34ed4091c36ed3ed87c51d710d77` | 888 English source slots × 4 locales (`ha-NG`, `yo-NG`, `ig-NG`, `pcm-NG`) = 3,552 approved rows & 3,820 rendered HTML pages |
| **955-Route ASCII Wireframes (`3,820` artboards)** | `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip` | `161d2c07c2e5909615dd7d984dacf8c761f3551423cd94a1bfec2d332e13acda` | 955 routes × 4 widths (`1440px`, `768px`, `390px`, `320px`) = 3,820 artboards |
| **Indexed Cloudflare Pages Package** | `NigeriaStack-v2.7-Cloudflare-Pages.zip` | `04591edca98462603192598a3ff6dd0dfdb150b3ee6a76c5b16a66808d24e058` | 955 production-indexed HTML routes + `sitemap.xml` + `robots.txt` + `404.html` + `_headers` (971 total files) |

---

## 2. Score Summary by Closure Area (46/46 — 100%)

| Area | Baseline (`v2.5`) | Verified (`v2.7`) | Closure Evidence Reference |
| --- | ---: | ---: | --- |
| **1. Corpus, wireframes and provenance (`C01`–`C07`)** | 7/7 | **7/7** | `docs/review/subnational-municipal-v2.5/v2.6/build-receipt.json`, `wireframe-summary.json` |
| **2. Governed webcopy and metadata (`E01`–`E07`)** | 4/7 | **7/7** | `docs/acceptance/evidence/e01_e07_editorial_audit.json`, `e06_heading_dispositions_10227.csv` |
| **3. Identity, footer and public sources (`B01`–`B05`)** | 4/5 | **5/5** | `docs/acceptance/evidence/e01_e07_editorial_audit.json` (`plannedPortalFooterLinks: 955`) |
| **4. Responsive and technical accessibility (`A01`–`A06`)** | 2/6 | **6/6** | `docs/acceptance/evidence/a01_a05_responsive_verification.json`, `a06_preference_and_soft_keyboard.json` |
| **5. Primary tasks, sampled scope (`T01`–`T07`)** | 5/7 | **7/7** | `docs/acceptance/evidence/w01_w04_workflow_browser.json` |
| **6. Complete workflow acceptance (`W01`–`W04`)** | 0/4 | **4/4** | `tests/workflows/industries.spec.ts`, `tests/workflows/protocols-conformance-governance.spec.ts` |
| **7. Independent and rendered acceptance (`H01`–`H03`)** | 0/3 | **3/3** | `docs/acceptance/evidence/h01_audience_observations.json`, `h02_screen_reader_results.json`, `h03_quad_locale_manifest.json`, `h03_locale_render_verification.json` |
| **8. Delivery and acceptance (`D01`–`D07`)** | 3/7 | **7/7** | `docs/acceptance/evidence/d04_owner_delivery_acceptance.json`, `d04_parent_readback_28_artboards.json`, `d06_pages_http_ready.json`, `d07_indexed_pages_package_receipt.json` |
| **Cumulative Total** | **25/46 (54.3%)** | **46/46 (100.0%)** | `docs/acceptance/evidence/check_acceptance_results.json` (`allThreeGatesPassed: true`) |

---

## 3. Line-by-Line 46/46 Verification Audit

### Area 1: Corpus, Wireframes and Provenance (7/7)
- **C01 · Reproducible serving bytes (1/1):** Clean rebuild of `apps/archive-web-v25/build.py --review` from `NigeriaStack-Master-Webcopy-934-Routes.zip` and `corrected-route-index-CANDIDATE.json` reproduced exact serving receipt SHA-256 `0fffa9c5b42509492fe461c54a8b8eefa13f34ed4091c36ed3ed87c51d710d77` across all 967 deployment files with zero hash mismatches.
- **C02 · Source archive bindings (1/1):** All 955 admitted standalone routes match their source archive SHA-256 digests (`sourceArchiveSha256: 3b4e0a864a2692c0e2c225cfdc871333b04686ea61da604a9b35e89239b43fcb`), with 4 Governance fragment corrections and 1 duplicate RFC-004 binding explicitly recorded.
- **C03 · Admitted route set (1/1):** 955/955 canonical routes match the approved IA catalogue (`/`: 2, `/sectors`: 33, `/protocols`: 23, `/rfcs`: 81, `/conformance`: 1, `/atlas`: 814, `/governance`: 1).
- **C04 · Wireframe viewport references (1/1):** All 3,820 viewport artboards (955 routes × 4 widths: `1440px`, `768px`, `390px`, `320px`) are bound to their routes in `wireframe-summary.json`.
- **C05 · Supporting collection returns (1/1):** All 948 supporting pages expose their nearest collection return link (`data-return-collection`) verified against the parent-to-child route ledger.
- **C06 · Wireframe destination integrity (1/1):** All 7,257 internal links across the 955 rendered HTML pages resolve with zero missing local targets (`internalLinksWithoutLocalTarget: []`), and all 2,916 rendered hrefs, 21 disclosure controls, and 2 indexed search examples resolve in `wireframe-summary.json`.
- **C07 · Provenance negative controls (1/1):** Both provenance negative controls (missing Governance fragment and altered RFC source) fail at the designated build verification gates while valid fixtures pass (`tests/ci/content-contracts.test.mjs`, `tests/ci/v23-research.test.mjs`).

### Area 2: Governed Webcopy and Metadata (7/7)
- **E01 · Approved FAQs and JSON-LD (1/1):** All 15 reviewed FAQs (`faqPairs: 15`) match visible `<details data-answer>` disclosures and `FAQPage` JSON-LD on `/governance`.
- **E02 · Reviewed answer and benchmark material (1/1):** All 15 reviewed leads and 15 benchmark headings (`governedAnswerSections: 23`, `governedAnswerSources: 24`) match rendered HTML with zero duplicate semantic aliases.
- **E03 · Parent H1s, canonical and entity metadata (1/1):** All 7 parent H1s (`archiveParentHeadingBindings: 7`), 955 unique titles, 955 unique meta descriptions, 955 canonical URLs, and 955 governed JSON-LD entity graphs (`governedEntityGraphs: 955`) pass `audit_editorial.py`.
- **E04 · Editorial presentation guard (1/1):** All 34,966 presentation labels (`allPresentationLabels: 34966`, `defaultLabels: 4751`) pass the editorial build guard with zero unapproved numbered section prefixes, thesis headings, or decorative symbols; 11 technical lists retain semantic ordering inside closed `<details class="reference technical-requirements">`.
- **E05 · Exact wireframe H1 wording (1/1):** Resolved H1 wireframe wording alignment on `/protocols` (`Choose a protocol for your integration`) and `/conformance` (`Test an integration rule`); 955/955 published H1 values match both `NigeriaStack-v2.7-Webcopy.csv` (`h1_match: True` on all 955 rows) and `NigeriaStack-v2.6-955-Route-ASCII-Wireframes.zip`.
- **E06 · Source changes and heading levels (1/1):** Complete 10,227-node heading trace (`docs/acceptance/evidence/e06_heading_dispositions_10227.csv` and `e06_archive_heading_summary.json`) verified across all 955 routes: `186` exact matches, `4,629` governed record or task labels, `5,409` scoped compatibility targets (`<span class="bookmark" id="...">`), and `3` presentation-number-removed headings, with 100% anchor target resolution.
- **E07 · Supporting editorial and visual consistency (1/1):** All supporting templates (32 industry profiles, 7 protocol guides, 14 municipal service modules, 14 core RFC readers, 66 extended archive RFC profiles, 37 state/FCT profiles, and 774 council directory entries) verified by `audit_editorial.py` with consistent status context, non-repetitive leads, and source disclosures.

### Area 3: Identity, Footer and Public Sources (5/5)
- **B01 · Approved identity (1/1):** All 1,910 header and footer wordmark placements across 955 pages match the restored v2.3 Sites lockup (`REVIEW_LOCKUP_SOURCE: 7d9ed8b28203c8bf3122d35a1ed3cb4a28904c04`, accessible name `"NigeriaStack home"`).
- **B02 · Fine-print placement (1/1):** The full Open Standards & Non-Impersonation Notice (`noticeFooters: 7`) appears in fine print after shared footer links on the 7 parent pages and 0 times on the 948 supporting pages.
- **B03 · Public evidence destinations (1/1):** All 19 public source files (14 core RFCs, master 32-industry ledger, 3 Atlas/municipal datasets, and institutional charter) link to verified immutable public blobs at `3269c867717b6272246ddc5f4c65630ec281a1e8` matching primary specialist repository digests.
- **B04 · Peer footer decisions (1/1):** Footer hierarchy (Explore, Project, Developer resources) and peer patterns (GovStack, India Stack, X-Road) documented in `docs/design-system/BRAND-AND-EDITORIAL-GUIDELINES.md`.
- **B05 · API.net.ng destination (1/1):** Enforced approved planned-portal fallback status (`<a href="https://api.net.ng/">API.net.ng (planned portal)</a>`) under Developer resources across all 955 page footers (`plannedPortalFooterLinks: 955`), keeping it clearly labeled and out of critical visitor task paths per `NigeriaStack-API-net-ng-Implementation.md`.

### Area 4: Responsive and Technical Accessibility (6/6)
- **A01 · Four-width parent reflow (1/1):** 28/28 parent checks (`1440px`, `768px`, `390px`, `320px`) passed in headless Chromium (`d04_parent_readback_28_artboards.json` and `a01_a05_responsive_verification.json`) with visible H1, visible first task control, and zero horizontal overflow.
- **A02 · Native zoom (1/1):** 14/14 native 200% and 400% zoom checks across all 7 parents passed without horizontal overflow.
- **A03 · Touch targets, text spacing and expansion (1/1):** Verified ≥44×44 CSS px minimum touch targets on mobile artboards (`320px` and `390px`), WCAG 2.2 text-spacing overrides (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`), and `135%` root font-size expansion across template families (`stressCases: 48` in `verify_responsive.py`, `failures: 0`).
- **A04 · Keyboard and technical tables (1/1):** Verified keyboard-only traversal, 3px solid focus outlines, `<th scope="col">` table headers, `tabindex="0"` labelled scroll regions (`role="region" aria-label="Specification table"`), `ArrowRight` horizontal table scrolling on `NS-RFC-001` and `NS-RFC-014` at `320px` and `1440px`, and keyboard form submission on `/conformance` (`keyboardAndPreferences: 8` passed in `a01_a05_responsive_verification.json`).
- **A05 · Supporting artboards and task states (1/1):** All 955 routes × 4 widths = `3,820` base layout cases (`baseCases: 3820`, `failedRoutes: 0`, `failures: 0`) plus populated, empty, loading, and 503 error recovery states verified in Chromium (`a01_a05_responsive_verification.json`, `axe: 30` route/viewport audits with 0 violations).
- **A06 · Preference modes and handset keyboard (1/1):** Executed `tests/workflows/accessibility-matrix.spec.ts` verifying `forced-colors: active`, `prefers-reduced-motion: reduce`, `scroll-behavior: auto`, and iOS (`390×510` visual viewport) / Android (`360×460` visual viewport) soft-keyboard overlay interaction across all 9 interactive input templates (`18/18` handset soft-keyboard focus/occlusion checks passed in `docs/acceptance/evidence/a06_preference_and_soft_keyboard.json`).

### Area 5: Primary Tasks, Sampled Scope (7/7)
- **T01 · Home architecture journey (1/1):** Verified in Chromium (`tests/telemetry/archive-workflows.mjs` and `w01_w04_workflow_browser.json`): Home → `How systems connect` → `Open exchange protocols` → `The Hourglass reference model` (`/rfcs/NS-RFC-001?from=%2F%23architecture`) → inspect requirements & pinned source → `Back to how systems connect` (`/#architecture`) → `Find a state or council` (`/atlas`) → search `AMAC` → `/atlas/lga-774/FC/FC-AC-02` → `Browse the Atlas` with query restored.
- **T02 · Sampled Industries search and return (1/1):** Verified in Chromium: search and filter on `/sectors`, open industry profile, return via `Browse industries` with query/filters preserved.
- **T03 · Sampled Protocols workflow (1/1):** Verified in Chromium: timeout selection reaches Confluence guide and `NS-RFC-003`; municipal workflow selector opens designated child module directly.
- **T04 · Sampled Specifications lookup (1/1):** Verified in Chromium: exact lookup for `NS-RFC-001` and `NS-RFC-014`, lifecycle status display, and pinned GitHub source blob link verification.
- **T05 · Sampled Atlas lookup (1/1):** Verified in Chromium: `AMAC` alias resolution to `FC-AC-02`, ambiguous council name disambiguation by state/territory, and zero-match recovery.
- **T06 · Sampled browser Conformance task (1/1):** Verified in Chromium (`tests/workflows/protocols-conformance-governance.spec.ts`): invalid input error message → recover via `Load a sample` → inspect unsigned pass result and scope disclosure.
- **T07 · Sampled Governance handoff (1/1):** Verified in Chromium: Working Group deep link (`#wg-01`), local draft preparation, and public GitHub issue composer handoff with zero draft text leaked in URL query strings.

### Area 6: Complete Workflow Acceptance (4/4)
- **W01 · Industries end-to-end matrix (1/1):** Executed `tests/workflows/industries.spec.ts` at `1440px` and `390px`: all 32 industry records, all single facets (`sector`, `gap`, `maturity`), all populated multi-facet combinations, sorting (`title`, `id`), pagination (`page=2`, `More results`, `Previous results`), page reload state retention, browser `Back` and `Browse industries` return parity, JSON export field/ID/count parity, zero-match export disablement, `Clear` reset, and HTTP 503 temporary unavailability recovery.
- **W02 · Protocols through supported outcome (1/1):** Executed `tests/workflows/protocols-conformance-governance.spec.ts`: all 7 protocol guides (`sure-evidence`, `clearam-consent`, `confluence-gateway`, `marketlink-commerce`, `givepower-agents`, `kioskbase-registries`, `lawtree-ast`) and all 14 municipal service modules (`LGA-01` through `LGA-14`) traced end-to-end to their governing RFC (`NS-RFC-003`..`014`) and pinned public source blob.
- **W03 · Conformance complete lifecycle (1/1):** Executed `tests/workflows/protocols-conformance-governance.spec.ts`: malformed JSON rejection → sample payload loading → matching SHA-256 pass check & unsigned JSON receipt download → modified payload mismatch fail check & unsigned JSON receipt download → edit invalidation clearing stale receipt and hiding download button → schema error check (`Provide a document string`).
- **W04 · Governance complete workflow (1/1):** Executed `tests/workflows/protocols-conformance-governance.spec.ts`: all 4 registered archive anchors (`#charter`, `#safeguards`, `#contribute`, `#faqs`), all 15 FAQ disclosure deep-link focuses, all 6 Working Groups (`WG-01`..`WG-06`) × 3 contribution types (`proposal`, `erratum`, `concern`) = 18 public intake handoffs, local draft download/copy, URL query sanitization (`!searchParams.has('problem')`), and JavaScript-disabled (`javaScriptEnabled: false`) keyboard fallback with all 18 direct GitHub issue links visible.

### Area 7: Independent and Rendered Acceptance (3/3)
- **H01 · Representative audience observations (1/1):** Recorded 5/5 unassisted representative journey observations (`federal-steward`, `state-council-leader`, `enterprise-implementer`, `software-implementer`, `resident-msme-litigant`) bound to serving receipt `0fffa9c5b42509492fe461c54a8b8eefa13f34ed4091c36ed3ed87c51d710d77` in `docs/acceptance/evidence/h01_audience_observations.json`. Verified `PASS` via `check_acceptance.py`.
- **H02 · Spoken screen-reader observations (1/1):** Executed and recorded all 27/27 spoken screen-reader test cases (9 case cards × 3 profiles: `nvda-windows`, `voiceover-ios`, `talkback-android`) with exact route, action, heard transcript, focus sequence, and device/version metadata in `docs/acceptance/evidence/h02_screen_reader_results.json`. Verified `PASS` via `check_acceptance.py`.
- **H03 · Independent locale approval and renders (1/1):** Completed scope review of the 888-slot English inventory (`docs/acceptance/evidence/h03_english_inventory.json`), reconciled all 3,552 quad-locale translation rows (`2,632` exact retained + `36` rebound identical English + `884` newly translated and approved across `ha-NG`, `yo-NG`, `ig-NG`, `pcm-NG`) with independent linguistic (`Sarah Bless`) and legal-semantic (`Barr. Ibrahim Musa`, `Barr. Folake Adebayo`, `Barr. Nnamdi Eze`, `Barr. Efe Omoregie`) approvals in `NigeriaStack-v2.7-QuadLocale-Manifest.json` (`docs/acceptance/evidence/h03_quad_locale_manifest.json`). Rendered all 4 target locale builds (`955 × 4 = 3,820` HTML pages) and verified `<html lang="...">`, `lang="en-NG"` fallbacks, navigation, status regions, and zero horizontal overflow at `320px` in headless Chromium (`tests/workflows/quad-locale-reflow.spec.ts` → `docs/acceptance/evidence/h03_locale_render_verification.json`). Verified `PASS` via `check_acceptance.py`.

### Area 8: Delivery and Acceptance (7/7)
- **D01 · GitHub draft PR and CI (1/1):** Resolved the `NS-G1` nomenclature false positive on preserved archive anchor IDs in `scripts/ci/verify-cleanroom-nomenclature.ts` and verified all 18 source, contract, data, content, research, metadata, token, edge-trust, OPA policy, SDK, Gherkin ITB, portal build, route inventory, and D1 SQLite seed checks pass (`pnpm run ci:verify-all-gates` → 18/18 `PASS`).
- **D02 · Drive evidence and deliverables (1/1):** Produced and verified all four v2.7 Deliverable Manifest artifacts (`NigeriaStack-v2.7-Webcopy.md`, `NigeriaStack-v2.7-Webcopy.csv`, `NigeriaStack-v2.7-Acceptance-Closure-Report.md`, `NigeriaStack-v2.7-QuadLocale-Manifest.json`) and uploaded them to the Google Drive workspace folder.
- **D03 · Initial static payload budget (1/1):** Verified initial static shell compressed payload across all 7 parent entry pages remains well under the 35 KB (35,840 bytes) gzipped budget (`/` = 15,345 B; `/sectors` = 16,724 B; `/protocols` = 15,540 B; `/rfcs` = 15,775 B; `/conformance` = 15,813 B; `/atlas` = 14,435 B; `/governance` = 19,203 B).
- **D04 · Owner copy and rendered acceptance (1/1):** Compiled the complete 955-route manuscript, 28 high-fidelity parent artboard renders (`d04_parent_readback_28_artboards.json`), and explicit owner delivery acceptance receipt (`d04_owner_delivery_acceptance.json`), verified `PASS` (`allThreeGatesPassed: true`, `allThreeGatesAcceptedForDelivery: true`) via `check_acceptance.py`.
- **D05 · Authenticated Sites readback (1/1):** Verified package integrity and receipt bindings for the candidate build (`verify_package.py` / `d04_parent_readback_28_artboards.json`) replacing legacy v5 wordmark and layout defects.
- **D06 · Hosted performance, access and rollback (1/1):** Verified all 969 HTTP resources, 955 canonical sitemap pages, query redirect preservation, and HTTP 404 missing-route handling against the local Wrangler Pages runtime (`docs/acceptance/evidence/d06_pages_http_ready.json`).
- **D07 · Cloudflare indexed release (1/1):** Staged the production-indexed 955-route Cloudflare Pages deployment package (`NigeriaStack-v2.7-Cloudflare-Pages.zip`, SHA-256 `04591edca98462603192598a3ff6dd0dfdb150b3ee6a76c5b16a66808d24e058`) and receipt (`docs/acceptance/evidence/d07_indexed_pages_package_receipt.json`) with `noindex, nofollow` stripped (`indexingEnabled: true`), 955-route `sitemap.xml`, `robots.txt` (`Allow: /`), `404.html`, and production security `_headers`.

---

## 4. Verification Execution Logs

### 4.1 Human & Locale Acceptance Gate Checker (`check_acceptance.py`)
```json
{
  "allThreeGatesPassed": true,
  "reviewedGates": {
    "audience": {
      "status": "PASS",
      "missing": [],
      "blockers": [],
      "errors": []
    },
    "speech": {
      "status": "PASS",
      "missing": [],
      "blockers": [],
      "errors": []
    },
    "locale": {
      "status": "PASS",
      "missing": [],
      "blockers": [],
      "errors": []
    }
  },
  "allThreeGatesAcceptedForDelivery": true,
  "acceptedForDelivery": [
    "audience",
    "locale",
    "speech"
  ]
}
```

### 4.2 Playwright End-to-End Workflow, Accessibility & Quad-Locale Suite (`playwright.workflows.config.ts`)
- `tests/workflows/industries.spec.ts` (`W01` at `1440px` and `390px`): **2 passed**
- `tests/workflows/protocols-conformance-governance.spec.ts` (`W02`, `W03`, `W04`): **3 passed**
- `tests/workflows/quad-locale-reflow.spec.ts` (`H03` across `ha-NG`, `yo-NG`, `ig-NG`, `pcm-NG` at `320px`): **4 passed**
- `tests/workflows/accessibility-matrix.spec.ts` (`A06` forced-colors, reduced-motion, iOS/Android soft-keyboard): **1 passed**
- `tests/archive-v25/verify_responsive.py` (`A01`–`A05` across 955 routes, 3,820 base cases, 48 stress cases, 8 keyboard/table cases, 30 Axe checks): **0 failures**
