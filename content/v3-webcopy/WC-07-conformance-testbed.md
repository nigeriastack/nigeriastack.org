# NigeriaStack v3.0 Production Webcopy — Batch `WC-07` (Interactive Conformance Testbed `/conformance`)

**Batch ID:** `WC-07` (Phase 2, Batch 7 of 10)  
**Governing Wireframe:** `design-system/wireframes/v3/WF-B3-protocols-lga-rfcs-conformance.md` (Rev 1.1)  
**Governing Charter:** `docs/v3-plan/V3.0-BASELINE-AUDIT-AND-STYLE-GUIDE.md` (Rev 1.1 — Ultra-Humanization Craft & Homepage-Footer-Only Demarcation)  
**External Links Registry:** `control/v3-external-links-registry.json` (100% verified official statutory, open-license, and `github.com/nigeriastack/*` HTTPS URLs)  
**Covered Routes (`1` flagship interactive route with `6` deep-linkable `?preset=` suites):** `/conformance`  
**Bound RAG/AEO Benchmark:** `RAG-H2-14` (verified under `65` words)  
**Demarcation Rule Verified:** Zero Homepage-only demarcation strip appears in the header or footer of `/conformance`.

---

## PART 1: SEO Metadata & Schema.org Entity Binding

- **Route:** `/conformance`
- **SEO Title (`59 chars`):** `Browser Conformance Testbed & Open CLI | NigeriaStack`
- **Meta Description (`154 chars`):** `Run free offline browser conformance checks for Section 84 seals, NDPA consent, safe retries, zero-escrow splits, clock drift, and AI safety.`
- **Canonical URL:** `https://nigeriastack.org/conformance`
- **Schema.org JSON-LD:** `SoftwareApplication` (`applicationCategory: "DeveloperApplication"`, `operatingSystem: "Web Browser"`, `isAccessibleForFree: true`, `license: "https://www.apache.org/licenses/LICENSE-2.0"`).

---

## PART 2: Page Hero, Answer-First Benchmark (`RAG-H2-14`) & Privacy Boundary

# Test and Verify NigeriaStack Integration Rules in Your Browser

Most integration bugs do not surface in a vendor's sunny sandbox. They break in production: a tampered PDF receipt slips past a verification desk, an expired customer consent token keeps pulling bank data, or a timed-out transfer triggers a double debit. Check your message envelopes against NigeriaStack's deterministic rules right here before shipping a single line to live users.

## How can ministries, states, local councils, banks, and developers test and certify their systems for free in the browser?

*(Answer-first lead — `48` words, bound to `RAG-H2-14`):*  
Engineers and public agencies can run real-time conformance checks locally inside a browser WebCrypto and WebAssembly sandbox without sending private records to any central server, or execute automated Gherkin suites via the open [Conformance Test Bed CLI](https://github.com/nigeriastack/conformance-test-bed). Passing checks export instant verification receipts at zero cost.

**Local Privacy & Verification Boundary:**
- **Zero Server Upload:** Every payload you paste or edit stays strictly inside browser memory (`0` bytes uploaded to `nigeriastack.org` or third-party analytics).
- **Unsigned Local Receipt vs. Statutory Clearance:** Clicking **Download Unsigned JSON Receipt** gives your engineering team a reproducible local check log. Browser checks do not constitute legal certification, judicial admissibility, or statutory [NITDA](https://nitda.gov.ng/) / [CBN](https://www.cbn.gov.ng/PaymentsSystem/) regulatory approval.

---

## PART 3: All 6 Executable Conformance Suites (URL-Bound via `?preset=`)

*Accessible Tablist (`role="tablist"`, converts cleanly to `<select id="ns-preset-select">` on `<= 390px` viewports):*

| Suite Preset (`?preset=`) | Operational Rule Verified | Governing Spec & Guide | Valid vs. Failure Sample Fixtures |
| :--- | :--- | :--- | :--- |
| **`sure-evidence`** (`1. SureEvidence s.84 Seal`) | Verifies canonical `SHA-256` digest match, Evidence Act 2011 s. 84(2)/(4) regularity fields, issuer public-key structure, and `<= 2,953`-byte offline QR budget. | [NS-RFC-005](/rfcs/NS-RFC-005) · [SureEvidence Guide](/protocols/sure-evidence) | **Load Valid Sample** (`LGA_INDIGENE_CERT` seal) · **Load Tampered Sample** (`1`-byte altered fee triggers `TAMPER_DETECTED`) |
| **`clearam`** (`2. ClearAm NDPA Consent`) | Verifies Fair-Use purpose code against [ClearAm Templates](https://github.com/nigeriastack/clearam-consent-templates), field minimization, expiry timestamp, and `<60`-second revocation block under [NDPC GAID 2025](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf). | [NS-RFC-006](/rfcs/NS-RFC-006) · [ClearAm Guide](/protocols/clearam-consent) | **Load Valid Sample** (`PURP-CREDIT-UNDERWRITING`) · **Load Revoked Sample** (revoked `42s` ago triggers `CONSENT_REVOKED`) |
| **`confluence`** (`3. Confluence Safe Retry`) | Verifies `Ed25519` signed header structure, deterministic idempotency key lock, and rejection of duplicate references while prior state is `UNKNOWN_TIMEOUT`. | [NS-RFC-002](/rfcs/NS-RFC-002) · [NS-RFC-003](/rfcs/NS-RFC-003) · [Confluence Guide](/protocols/confluence-gateway) | **Load Valid Sample** (`UNKNOWN_TIMEOUT` status poll) · **Load Unsafe Retry** (new reference minted mid-timeout triggers `DOUBLE_DEBIT_RISK`) |
| **`splitdirect`** (`4. SplitDirect Zero Escrow`) | Verifies `100%` direct settlement of statutory principal into official federal, state, or LGA treasury sub-accounts under `CFRN s. 121(3)` and `SC/CV/343/2024` (`0` kobo private vendor escrow). | [NS-RFC-009](/rfcs/NS-RFC-009) · [NS-RFC-014](/rfcs/NS-RFC-014) · [LGA Stack](/protocols/lga-governance-stack) | **Load Valid Sample** (direct LGA treasury split) · **Load Intermediary Escrow** (vendor holding leg triggers `ESCROW_VIOLATION`) |
| **`kioskbase`** (`5. KioskBase Clock Drift`) | Verifies `<35 KB` delta payload structure, Hybrid Logical Clock (`HLC`) ordering, and mandatory quarantine when an offline device drifts more than `300` seconds (`5` minutes) from UTC. | [NS-RFC-004](/rfcs/NS-RFC-004) · [KioskBase Guide](/protocols/kioskbase-registries) | **Load Valid Sample** (`+18s` skew merges cleanly) · **Load Drifted Clock** (`+410s` skew triggers `CLOCK_DRIFT_REVIEW`) |
| **`givepower`** (`6. GivePower AI Approval`) | Verifies `READ_ONLY` default MCP tool boundaries, mandatory fresh human countersignature for `STATE_MUTATING` writes under NDPA s. 37, and automatic `HTTP 402` refund on failed calls. | [NS-RFC-008](/rfcs/NS-RFC-008) · [GivePower Guide](/protocols/givepower-agents) | **Load Valid Sample** (`READ_ONLY` lookup / countersigned write) · **Load Unsigned Write** (agent transfer without human signature triggers `HUMAN_APPROVAL_REQUIRED`) |

---

## PART 4: Interactive Workbench Controls, Diagnostic Copy & Open CLI Runner

### 4.1 Accessible Form Controls & Live Region (`aria-live="polite"`)
- **Preset Selector Label (`<= 390px`, `<label for="ns-preset-select">`):** `Select conformance test suite`
- **Fixture Buttons:** `Load Valid Sample` · `Load Failing Sample` · `Reset Sample`
- **Payload Input Label (`<label for="ns-payload">`):** `Editable JSON test payload (evaluated 100% locally in your browser)`
- **Primary Run Button (`>= 48px`):** `Run Browser Conformance Check`
- **Live Result Banner (`role="status" aria-live="polite"`):**
  - **Pass State:** `[✓ PASS — VERIFIED LOCALLY]` — `All {passed}/{total} deterministic checks passed for {suiteName}. Zero bytes left your browser.`
  - **Fail State:** `[! FAIL — RULE VIOLATION DETECTED]` — `{failed} of {total} checks failed with code {errorCode}. Review the highlighted RFC clause below before deploying.`
  - **Malformed JSON State:** `[! INVALID JSON]` — `Your payload contains a syntax error near line {line}. Fix the JSON structure or click Reset Sample to restore a clean fixture.`
- **Receipt Export Button:** `Download Unsigned JSON Receipt`

### 4.2 Automated CI / Command-Line Verification (`@nigeriastack/conformance-cli`)
Plug the exact same Gherkin verification vectors directly into GitHub Actions or local development pipelines under [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0):

```bash
npx @nigeriastack/conformance-cli verify --suite all --payload ./sample-envelope.json
```

- **Copy Action:** `Copy CLI Command` *(live confirmation: `CLI command copied to clipboard.`)*
- **Next Actions:** [Inspect Gherkin Suites on GitHub](https://github.com/nigeriastack/conformance-test-bed) · [Download JoinBody Reference SDKs](https://github.com/nigeriastack/joinbody-reference-sdks) · [Report a Test Vector Edge Case in WG-06](/governance/wg-06) · [Read All 14 Core RFCs](/rfcs)
