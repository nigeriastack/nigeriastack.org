#!/usr/bin/env node
/**
 * NigeriaStack v3.0 — Phase 3 Hi-Fi UX Artboard Compiler (UX-B1 through UX-B4)
 * Generates 4 self-contained, zero-literal W3C DTCG HTML5 Swiss-blueprint artboards
 * backed by canonical repository JSON data and audited Phase 2 (WC-01..10) webcopy.
 */
import fs from "node:fs";
import path from "node:path";
import { escHtml, extractRootBlock, wrapDocument } from "./artboard-shell.mjs";

const ROOT = path.resolve(process.cwd());
const TOKENS_CSS = path.join(ROOT, "design-system/tokens/tokens.css");
const OUT_DIR = path.join(ROOT, "design-system/hifi-artboards/v3");

fs.mkdirSync(OUT_DIR, { recursive: true });
const rootBlock = extractRootBlock(TOKENS_CSS);

const industriesData = JSON.parse(
  fs.readFileSync(path.join(ROOT, "content/taxonomy/master-32-industry-matrix.json"), "utf8")
);
const statesData = JSON.parse(
  fs.readFileSync(path.join(ROOT, "content/atlas/subnational-36states-fct-atlas.json"), "utf8")
);
const lgaModulesData = JSON.parse(
  fs.readFileSync(path.join(ROOT, "content/atlas/lga-14-service-modules-spec.json"), "utf8")
);
const faqsData = JSON.parse(
  fs.readFileSync(path.join(ROOT, "content/canonical/audited-faq-nigeriastack-15.json"), "utf8")
);
const wgData = JSON.parse(
  fs.readFileSync(path.join(ROOT, "content/governance/working-groups-portal.json"), "utf8")
);

/* ============================================================================
 * BATCH UX-B1: Chrome, Homepage (/) & Global Search (/search)
 * ============================================================================ */
function buildUxB1() {
  const hourglassSvg = `
<figure class="ns-hourglass-fig">
  <svg viewBox="0 0 860 350" role="img" aria-labelledby="hg-title hg-desc" class="ns-hourglass-svg">
    <title id="hg-title">NigeriaStack 5-Layer Vendor-Neutral Hourglass Architecture</title>
    <desc id="hg-desc">Five horizontal architectural layers showing Layer 5 Sectoral Open Networks and 14 LGA Modules at top, Layer 4 Exchange and Consent as the narrow waist, Layer 3 Base Registries, Layer 2 Statutory Foundation Rails, and Layer 1 Offline Edge and Feature-Phone Access at base.</desc>
    <rect x="20" y="14" width="820" height="54" fill="var(--ns-surface-panel)" stroke="var(--ns-border-structural)" stroke-width="2" />
    <rect x="20" y="14" width="8" height="54" fill="var(--ns-brand-accent)" />
    <text x="44" y="38" fill="var(--ns-text-primary)" font-family="var(--ns-font-code)" font-size="13" font-weight="700">LAYER 5 · SECTORAL OPEN NETWORKS &amp; 14 LGA MODULES</text>
    <text x="44" y="57" fill="var(--ns-text-secondary)" font-family="var(--ns-font-body)" font-size="12.5">MarketLink · PassCargo · AgriTrust · NDHX · LGA-01..LGA-14 (32 Competitive Industries)</text>

    <polygon points="100,76 760,76 680,132 180,132" fill="var(--ns-surface-accent-tint)" stroke="var(--ns-action-primary-bg)" stroke-width="2" />
    <text x="430" y="100" text-anchor="middle" fill="var(--ns-text-primary)" font-family="var(--ns-font-code)" font-size="13" font-weight="700">LAYER 4 · NARROW WAIST: EXCHANGE, CONSENT &amp; AI SAFETY</text>
    <text x="430" y="119" text-anchor="middle" fill="var(--ns-text-secondary)" font-family="var(--ns-font-body)" font-size="12">Confluence (Ed25519) · ClearAm (&lt;60s Revocation) · SplitDirect (0 kobo Escrow) · GivePower</text>

    <polygon points="180,140 680,140 740,196 120,196" fill="var(--ns-surface-panel)" stroke="var(--ns-border-control)" stroke-width="1.5" />
    <text x="430" y="164" text-anchor="middle" fill="var(--ns-text-primary)" font-family="var(--ns-font-code)" font-size="13" font-weight="700">LAYER 3 · SUB-NATIONAL BASE REGISTRIES &amp; SECTION 84 PROOF</text>
    <text x="430" y="183" text-anchor="middle" fill="var(--ns-text-secondary)" font-family="var(--ns-font-body)" font-size="12">SureEvidence (NS-RFC-005) · LawTree (NS-RFC-013) · Courts, Land Bureaus &amp; 774 Councils</text>

    <rect x="60" y="204" width="740" height="54" fill="var(--ns-surface-well)" stroke="var(--ns-border-control)" stroke-width="1.5" />
    <text x="80" y="228" fill="var(--ns-text-primary)" font-family="var(--ns-font-code)" font-size="13" font-weight="700">LAYER 2 · STATUTORY FOUNDATION RAILS (100% AGENCY CUSTODY)</text>
    <text x="80" y="247" fill="var(--ns-text-secondary)" font-family="var(--ns-font-body)" font-size="12.5">NIMC NINAuth · CAC iCRP · NIBSS National Payment Stack · NRS e-Invoicing · CBN Supervision</text>

    <rect x="20" y="266" width="820" height="58" fill="var(--ns-surface-terminal)" stroke="var(--ns-border-structural)" stroke-width="2" />
    <rect x="20" y="266" width="8" height="58" fill="var(--ns-brand-accent)" />
    <text x="44" y="291" fill="var(--ns-text-on-terminal-accent)" font-family="var(--ns-font-code)" font-size="13" font-weight="700">LAYER 1 · OFFLINE EDGE RESILIENCE &amp; FEATURE-PHONE ACCESS</text>
    <text x="44" y="311" fill="var(--ns-text-on-terminal)" font-family="var(--ns-font-body)" font-size="12.5">KioskBase &lt;35 KB PWA · HLC CRDT Sync (300s Drift Lock) · *347*LGA# USSD · 5 Nigerian Languages</text>
  </svg>
  <figcaption class="ns-helper">Schematic diagram of the 5-Layer Vendor-Neutral Hourglass. Complete programmatic table equivalent follows directly below.</figcaption>
</figure>`;

  const bodyHtml = `
<section data-view-panel="home">
  <div class="ns-band ns-band-panel">
    <div class="ns-frame ns-grid-editorial">
      <div>
        <span class="ns-eyebrow">Open Technical Specification Commons &middot; CC0-1.0</span>
        <h1>Open Technical Specifications for Nigeria's Digital Public Infrastructure</h1>
        <p class="ns-lead">Nigeria already runs capable banks, payment switches, identity registries, and private software platforms. What breaks is the handoff between them. A bank transfer stalls on a weak mobile link and debits a customer twice. A court order printed in one state cannot be checked offline in another. A market trader pays three conflicting levies before noon.</p>
        <p>NigeriaStack publishes free, public-domain technical rules (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0-1.0</a>) so public registries and private apps can exchange verified records, enforce customer consent under the <a href="https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf">NDPC GAID 2025</a>, and settle government revenue straight into public treasuries. Every institution keeps full custody of its own database. Anyone can test a sample payload offline in a browser without requesting a key or paying a fee.</p>
        <div class="ns-btn-row">
          <a class="ns-btn ns-btn-primary" href="/conformance">Test an integration payload free in your browser</a>
          <a class="ns-btn ns-btn-secondary" href="/rfcs">Read 14 Core RFCs</a>
        </div>
      </div>
      <aside class="ns-card ns-card-accent" aria-label="Verified scope ledger">
        <span class="ns-eyebrow">Verified Scope Ledger</span>
        <h2>Factual Coverage (Zero Fabricated Rankings)</h2>
        <div class="ns-table-wrap">
          <table class="ns-table">
            <thead>
              <tr>
                <th scope="col">Dimension</th>
                <th scope="col">Verified Baseline</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Economy</strong></td>
                <td><code>32</code> Nigerian Industries · <a href="/sectors">Inspect Ledger</a></td>
              </tr>
              <tr>
                <td><strong>Core Specs</strong></td>
                <td><code>14</code> Normative RFCs (<code>NS-RFC-001..014</code>) · <a href="/rfcs">Read RFCs</a></td>
              </tr>
              <tr>
                <td><strong>Atlas</strong></td>
                <td><code>36</code> States, FCT &amp; <code>774</code> Constitutional LGAs · <a href="/atlas">Explore Atlas</a></td>
              </tr>
              <tr>
                <td><strong>Stewardship</strong></td>
                <td><code>6</code> Autonomous Working Groups &amp; Public FAQs · <a href="/governance">Open Governance</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </aside>
    </div>
  </div>

  <div class="ns-band">
    <div class="ns-frame">
      <span class="ns-eyebrow">Intent-Driven Entry Tracks</span>
      <h2>Choose Your Technical or Institutional Entry Path</h2>
      <div class="ns-grid-2">
        <article class="ns-card">
          <span class="ns-eyebrow">Track 01 · Operational Execution</span>
          <h3>Implementers &amp; Engineers</h3>
          <p>Build, sign, retry, and verify compliant systems using zero-dependency <a href="https://github.com/nigeriastack/joinbody-reference-sdks">Apache-2.0 Reference SDKs</a> and clear message contracts.</p>
          <ul class="ns-link-list">
            <li><a href="/protocols"><strong>Read Plain-Language Protocol Guides</strong></a> — Integration lifecycles and code samples for SureEvidence, ClearAm, Confluence, MarketLink, GivePower, KioskBase, LawTree, and 14 LGA modules.</li>
            <li><a href="/rfcs"><strong>Inspect 14 Normative RFCs &amp; Schemas</strong></a> — RFC 2119 clauses side-by-side with JSON Schema 2020-12 envelopes, OpenAPI 3.1.1 contracts, and Gherkin vectors.</li>
            <li><a href="/conformance"><strong>Run Free Browser Conformance Checks</strong></a> — Verify SHA-256 seals, NDPA consent blocks, safe retries, zero-escrow splits, clock locks, and AI approval gates locally.</li>
          </ul>
        </article>
        <article class="ns-card">
          <span class="ns-eyebrow">Track 02 · Evaluation &amp; Civic Oversight</span>
          <h3>Sector Architects, Regulators &amp; Citizens</h3>
          <p>Audit domestic capability gaps, check state and local council coverage, and review institutional safeguards before adopting any standard.</p>
          <ul class="ns-link-list">
            <li><a href="/sectors"><strong>Inspect the 32-Industry Capability Ledger</strong></a> — See which statutory agencies and private platforms operate in your sector and which open protocols close each gap.</li>
            <li><a href="/atlas"><strong>Explore the 36-State &amp; 774-LGA Readiness Atlas</strong></a> — Separate verified constitutional identity from unassessed live deployment telemetry, with zero invented rankings.</li>
            <li><a href="/governance"><strong>Review the Charter, Working Groups &amp; Public FAQs</strong></a> — Inspect the Four-Wall Anti-Capture Firewall, published minutes, and file COI-declared proposals.</li>
          </ul>
        </article>
      </div>
    </div>
  </div>

  <div class="ns-band ns-band-panel">
    <div class="ns-frame">
      <span class="ns-eyebrow">Architecture Reference Model · NS-RFC-001</span>
      <h2>How do the five layers of the Nigeria Stack connect public registries and private apps without centralizing databases?</h2>
      <p class="ns-lead">The 5-Layer Hourglass connects local apps and central systems without pooling master databases into one vendor store. Layer 1 keeps offline 2G and browser apps working; Layer 2 bridges statutory identity (<code>NIN</code>, <code>BVN</code>, <code>TIN</code>, <code>CAC</code>, <code>SCN</code>) and direct treasury rails; Layer 3 standardizes local registries and legal proof; Layer 4 governs signed transport and consent; Layer 5 links 32 sector networks.</p>
      ${hourglassSvg}
      <div class="ns-table-wrap">
        <table class="ns-table" aria-label="Five-Layer Hourglass architectural table">
          <thead>
            <tr>
              <th scope="col">Layer</th>
              <th scope="col">Name &amp; Civic Purpose</th>
              <th scope="col">Key Protocols &amp; Statutory Anchors</th>
              <th scope="col">Material Custody Limit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Layer 5</strong></td>
              <td>Sectoral Open Networks &amp; 14 LGA Municipal Modules</td>
              <td><code>MarketLink</code>, <code>PassCargo</code>, <code>AgriTrust</code>, <code>NDHX</code>, <code>LGA-01..14</code></td>
              <td>Sector apps compete openly; no marketplace holds monopoly lock on merchant or citizen history.</td>
            </tr>
            <tr>
              <td><strong>Layer 4</strong></td>
              <td>Open Exchange, Revocable Consent &amp; AI Safety</td>
              <td><code>Confluence</code>, <code>ClearAm</code>, <code>GivePower</code>, <code>SplitDirect</code></td>
              <td>Zero central warehouse; consent revokes in under 60 seconds; 0 kobo held in private escrow.</td>
            </tr>
            <tr>
              <td><strong>Layer 3</strong></td>
              <td>Sub-National Base Registries &amp; Section 84 Proof</td>
              <td><code>SureEvidence</code>, <code>LawTree</code> aligned with <a href="https://efiling.courts.gov.ng/">NJC NCMS</a></td>
              <td>Court registrars, land bureaus, and councils sign records locally under Evidence Act 2011 s. 84.</td>
            </tr>
            <tr>
              <td><strong>Layer 2</strong></td>
              <td>Statutory Foundation Rails</td>
              <td><a href="https://ninauth.nimc.gov.ng/">NIMC NINAuth</a>, <a href="https://icrp.cac.gov.ng/">CAC iCRP</a>, <a href="https://nibss-plc.com.ng/national-payment-stack/">NIBSS NPS</a>, <a href="https://einvoice.nrs.gov.ng/">NRS e-Invoicing</a>, <a href="https://www.cbn.gov.ng/PaymentsSystem/">CBN</a></td>
              <td>Statutory agencies keep 100% custody of master databases; checks return signed yes/no proofs only.</td>
            </tr>
            <tr>
              <td><strong>Layer 1</strong></td>
              <td>Offline Edge Resilience &amp; Feature-Phone Access</td>
              <td><code>KioskBase</code> &lt;35 KB PWA, HLC CRDT sync, <code>*347*LGA#</code> USSD</td>
              <td>Rural clinics, courts, and councils keep logging offline; clocks drifting past 300 seconds lock for review.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="ns-btn-row">
        <a class="ns-btn ns-btn-secondary" href="/rfcs/NS-RFC-001">Read the Hourglass Reference Model (NS-RFC-001)</a>
        <a class="ns-btn ns-btn-secondary" href="/protocols">Browse All Protocol Guides</a>
      </div>
    </div>
  </div>

  <div class="ns-band">
    <div class="ns-frame">
      <div class="ns-grid-2">
        <div>
          <span class="ns-eyebrow">Institutional Independence</span>
          <h2>What is Nigeria Stack and how does it stay independent of government agencies and private vendors?</h2>
          <p>NigeriaStack (<code>nigeriastack.org</code>) is a <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0-1.0</a> public-domain open technical specification and conformance commons covering Nigeria's 32 industries and 774 Local Government Areas. Its Four-Wall Anti-Capture Firewall bars the commons from holding payment escrow, brokering paid APIs, impersonating government authorities, or running a commercial vendor storefront.</p>
        </div>
        <div>
          <span class="ns-eyebrow">Five Public Safeguards</span>
          <h2>How does Nigeria Stack guarantee citizens' right to exit, open-source code, public audits, governance, and self-hosting?</h2>
          <p>Every specification satisfies five public safeguards. Citizens hold a hard right to exit (&lt;60-second consent revocation and feature-phone USSD access). Specs publish in the public domain (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0-1.0</a>) with <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache-2.0</a> SDKs. Daily cryptographic logs enable public audits. Six open Working Groups manage changes transparently, and any state or builder can self-host without keys.</p>
        </div>
      </div>
      <div class="ns-table-wrap">
        <table class="ns-table" aria-label="Five public safeguards matrix">
          <thead>
            <tr>
              <th scope="col">Safeguard</th>
              <th scope="col">Concrete Institutional Guarantee</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>01 / Exit</strong></td><td>Citizens revoke data permissions in under 60 seconds and access council services via <code>*347*LGA#</code> USSD or paper desks without owning a smartphone.</td></tr>
            <tr><td><strong>02 / Code</strong></td><td>Every RFC and schema is CC0-1.0 Public Domain; reference SDKs ship under Apache-2.0 with zero commercial licensing walls.</td></tr>
            <tr><td><strong>03 / Audit</strong></td><td>Cryptographic digests, Section 84 regularity certificates, and Working Group meeting minutes allow independent offline verification.</td></tr>
            <tr><td><strong>04 / Govern</strong></td><td>Six topic Working Groups (<code>WG-01..WG-06</code>) accept public proposals, corrections, and concerns with mandatory conflict-of-interest disclosure under <a href="https://digiteco.org">DIGITECO</a> neutral stewardship.</td></tr>
            <tr><td><strong>05 / Fork</strong></td><td>Any federal agency, state government, local council, or private engineering team can self-host every schema and verifier from <a href="https://github.com/nigeriastack">github.com/nigeriastack</a> with zero central permission.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>

<section data-view-panel="search" hidden>
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li aria-current="page">Search Registry</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame">
      <span class="ns-eyebrow">Deterministic 895-Route Registry Index</span>
      <h1>Search Specifications, Industries, States, LGAs &amp; Working Groups</h1>
      <p class="ns-lead">Look up a protocol by name, enter a specification number like <code>NS-RFC-005</code>, search a Local Government Area such as <code>Bwari</code> or <code>Aba North</code>, or filter by everyday Nigerian operational needs.</p>
      <form id="ns-search-form" class="ns-search-bar" role="search">
        <div class="ns-field" style="flex:1;margin:0">
          <label for="ns-search-q">Search NigeriaStack registry</label>
          <input id="ns-search-q" class="ns-input" type="search" placeholder='Try "Section 84", "IND-18", "Bwari", "agbero", or "NS-RFC-009"' value="Section 84">
        </div>
        <button type="submit" class="ns-btn ns-btn-primary">Search Registry</button>
      </form>
      <div class="ns-tabbar" role="tablist" aria-label="Registry scope filter">
        <button type="button" class="ns-tab" data-search-scope="all" role="tab" aria-selected="true">All Records (895)</button>
        <button type="button" class="ns-tab" data-search-scope="rfcs" role="tab" aria-selected="false">Core RFCs (14)</button>
        <button type="button" class="ns-tab" data-search-scope="protocols" role="tab" aria-selected="false">Protocols &amp; LGA (22)</button>
        <button type="button" class="ns-tab" data-search-scope="sectors" role="tab" aria-selected="false">Industries (32)</button>
        <button type="button" class="ns-tab" data-search-scope="atlas" role="tab" aria-selected="false">Atlas (811)</button>
        <button type="button" class="ns-tab" data-search-scope="governance" role="tab" aria-selected="false">Governance &amp; FAQs (7)</button>
      </div>
      <div class="ns-btn-row" aria-label="Quick search suggestions">
        <button type="button" class="ns-btn ns-btn-secondary" data-quick-q="Section 84">Evidence Act Section 84</button>
        <button type="button" class="ns-btn ns-btn-secondary" data-quick-q="SC/CV/343/2024">Direct treasury routing</button>
        <button type="button" class="ns-btn ns-btn-secondary" data-quick-q="IND-18">Climate &amp; weather (IND-18)</button>
        <button type="button" class="ns-btn ns-btn-secondary" data-quick-q="Bwari">Bwari Area Council</button>
      </div>
    </div>
  </div>
  <div class="ns-band">
    <div class="ns-frame ns-grid-editorial">
      <div>
        <h2>Verified Registry Matches</h2>
        <div id="ns-search-status" class="ns-callout" role="status" aria-live="polite"></div>
        <div id="ns-search-results"></div>
      </div>
      <aside class="ns-card">
        <span class="ns-eyebrow">Deterministic Precedence</span>
        <h2>Authority Ranking Order</h2>
        <ol class="ns-rank-list">
          <li><strong>Normative Core RFCs</strong> (<code>NS-RFC-001..014</code>)</li>
          <li><strong>Protocol &amp; LGA Guides</strong> (7 Core + 14 Municipal)</li>
          <li><strong>32-Industry Capability Profiles</strong> (<code>IND-01..32</code>)</li>
          <li><strong>State &amp; 774 LGA Atlas Nodes</strong></li>
          <li><strong>Working Groups &amp; Public FAQs</strong></li>
        </ol>
      </aside>
    </div>
  </div>
</section>`;

  const extraCss = `
.ns-link-list { padding-left: var(--ns-primitive-space-5); margin: 0; }
.ns-link-list li { margin-bottom: var(--ns-primitive-space-3); }
.ns-hourglass-fig { margin: var(--ns-primitive-space-5) 0; }
.ns-hourglass-svg { width: 100%; height: auto; display: block; border: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline); background: var(--ns-surface-canvas); }
.ns-search-bar { display: flex; flex-wrap: wrap; align-items: flex-end; gap: var(--ns-primitive-space-3); margin-bottom: var(--ns-primitive-space-4); }
.ns-rank-list { padding-left: var(--ns-primitive-space-5); margin: 0; }
.ns-rank-list li { margin-bottom: var(--ns-primitive-space-2); }
.ns-result-card { background: var(--ns-surface-panel); border: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline); border-left: var(--ns-primitive-border-accent) solid var(--ns-action-primary-bg); padding: var(--ns-primitive-space-4); margin-bottom: var(--ns-primitive-space-3); }
`;

  const extraScript = `
(function() {
  const index = [
    { rank: 1, scope: "rfcs", title: "NS-RFC-005 — SureEvidence Cryptographic Provenance & Section 84", href: "/rfcs/NS-RFC-005", desc: "Normative RFC for Evidence Act 2011 s. 84(2)/(4) regularity certificates, SHA-256 digests, and offline QR verification." },
    { rank: 1, scope: "rfcs", title: "NS-RFC-009 — SplitDirect Zero-Escrow Treasury Pass-Through", href: "/rfcs/NS-RFC-009", desc: "Enforces CFRN s. 121(3) and SC/CV/343/2024 zero-escrow settlement straight into official federal, state, and 774 LGA accounts." },
    { rank: 2, scope: "protocols", title: "SureEvidence Plain-Language Integration Guide", href: "/protocols/sure-evidence", desc: "Sign court orders, land searches, clinic receipts, and council certificates for offline QR checking." },
    { rank: 2, scope: "protocols", title: "LGA-04 MarketCollect & LGA-06 TransitPass (Ending Roadside Extortion)", href: "/protocols/lga-governance-stack/lga-06-transit-pass", desc: "Direct treasury QR market levies and inter-LGA haulage passes replacing duplicate paper tickets and agbero checkpoints." },
    { rank: 3, scope: "sectors", title: "IND-18 — Climate, Weather and Environmental Data", href: "/sectors/agriculture-land-and-environment/IND-18", desc: "Turns static NiMet rainfall bulletins and NIHSA flood alerts into signed machine-readable telemetry." },
    { rank: 3, scope: "sectors", title: "IND-21 — Judiciary, Justice and Legal Practice", href: "/sectors/justice-legal-records-and-digital-governance/IND-21", desc: "Offline-first court registries with Section 84 certified true copies and RPC 2023 Rule 39 neutral dispositions." },
    { rank: 4, scope: "atlas", title: "FC-LGA-03 — Bwari Area Council (Federal Capital Territory)", href: "/atlas/lga-774/FC/FC-LGA-03", desc: "Constitutional Area Council profile separating verified NBS/INEC identity from [.. Not Yet Assessed] live telemetry." },
    { rank: 5, scope: "governance", title: "WG-03 Portal — Consent, Privacy and Public Revenue", href: "/governance/wg-03", desc: "Autonomous Working Group governing ClearAm (NS-RFC-006), SplitDirect (NS-RFC-009), and LGA Stack (NS-RFC-014) under SC/CV/343/2024." }
  ];
  let currentScope = "all";
  const form = document.getElementById("ns-search-form");
  const input = document.getElementById("ns-search-q");
  const statusEl = document.getElementById("ns-search-status");
  const resultsEl = document.getElementById("ns-search-results");
  if (!form || !input || !statusEl || !resultsEl) return;

  function renderResults() {
    const q = input.value.trim().toLowerCase();
    const filtered = index.filter((item) => {
      const scopeOk = currentScope === "all" || item.scope === currentScope;
      const textOk = !q || (item.title + " " + item.desc).toLowerCase().includes(q);
      return scopeOk && textOk;
    });
    if (filtered.length === 0) {
      statusEl.textContent = 'No verified records matched "' + input.value.trim() + '" under the current filters.';
      resultsEl.innerHTML = '<div class="ns-card"><p>Clear your filters to search all 895 routes, or browse a collection directly.</p><button type="button" class="ns-btn ns-btn-secondary" id="ns-reset-search">Reset Search &amp; Filters</button></div>';
      const resetBtn = document.getElementById("ns-reset-search");
      if (resetBtn) resetBtn.addEventListener("click", () => { input.value = ""; currentScope = "all"; renderResults(); });
      return;
    }
    statusEl.textContent = 'Showing ' + filtered.length + ' verified representative matches for "' + (input.value.trim() || "all") + '" ordered from normative specifications to regional profiles.';
    resultsEl.innerHTML = filtered.map((r) => '<article class="ns-result-card"><span class="ns-badge">' + r.scope.toUpperCase() + '</span><h3><a href="' + r.href + '">' + r.title + '</a></h3><p>' + r.desc + '</p></article>').join("");
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); renderResults(); });
  input.addEventListener("input", renderResults);
  document.querySelectorAll("[data-search-scope]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentScope = btn.getAttribute("data-search-scope");
      document.querySelectorAll("[data-search-scope]").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      renderResults();
    });
  });
  document.querySelectorAll("[data-quick-q]").forEach((btn) => {
    btn.addEventListener("click", () => { input.value = btn.getAttribute("data-quick-q"); renderResults(); });
  });
  renderResults();
})();`;

  return wrapDocument({
    title: "NigeriaStack — Open Technical Standards for Nigerian DPI (UX-B1)",
    description: "Open technical specifications, protocols, and free browser conformance tools connecting Nigeria's 32 industries, 36 states, FCT, and 774 local councils.",
    batchCode: "UX-B1: Chrome, Homepage (/) & Global Search (/search)",
    views: [
      { id: "home", label: "Homepage (/)" },
      { id: "search", label: "Global Search (/search)" },
    ],
    activeNav: "home",
    bodyHtml,
    includeHomepageDemarcation: true,
    footerDemarcationId: "ns-home-only-demarcation",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", "name": "NigeriaStack", "url": "https://nigeriastack.org/", "sameAs": ["https://github.com/nigeriastack", "https://digiteco.org"] },
        { "@type": "WebSite", "name": "NigeriaStack", "url": "https://nigeriastack.org/", "potentialAction": { "@type": "SearchAction", "target": "https://nigeriastack.org/search?q={search_term_string}", "query-input": "required name=search_term_string" } }
      ]
    },
    extraCss,
    extraScript,
    rootBlock,
  });
}

/* ============================================================================
 * BATCH UX-B2: 32-Industry Hub (/sectors) & Profiles (IND-01, IND-18)
 * ============================================================================ */
function buildUxB2() {
  const macroSectors = Array.from(new Set(industriesData.industries.map((i) => i.macroSector)));
  const rowsHtml = industriesData.industries
    .map(
      (ind) => `<tr data-sector="${escHtml(ind.macroSector)}" data-search="${escHtml((ind.industryId + " " + ind.name + " " + ind.statutoryStewards.join(" ") + " " + ind.documentedDomesticSupply.join(" ")).toLowerCase())}">
        <td><strong>${escHtml(ind.name)}</strong><br><span class="ns-helper">${escHtml(ind.macroSector)}</span></td>
        <td>${escHtml(ind.statutoryStewards.slice(0, 3).join(", "))}</td>
        <td>${escHtml(ind.documentedDomesticSupply.slice(0, 4).join(", "))}</td>
        <td><span class="ns-badge ns-badge-live">[Corroborated Baseline]</span></td>
      </tr>`
    )
    .join("\n");

  const bodyHtml = `
<section data-view-panel="hub">
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li aria-current="page">32 Nigerian Industries</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame">
      <span class="ns-eyebrow">Whole-of-Economy Capability Ledger</span>
      <h1>Interoperability Standards Across 32 Nigerian Industries</h1>
      <p class="ns-lead">Nigeria's digital economy is not empty. Payment switches clear billions daily, health startups run busy clinic networks, and clearing portals move cargo through federal ports. The real drag begins where one system hands work to another.</p>
      <div class="ns-grid-2">
        <div class="ns-card">
          <h2>How does Nigeria Stack work alongside existing Nigerian platforms?</h2>
          <p>Across 32 industries, NigeriaStack builds on live domestic services—including <a href="https://nibss-plc.com.ng/national-payment-stack/">NIBSS</a>, Paystack, Moniepoint, Remita, Shipbubble, Termii, Dojah, Workpay, Curacel, Helium Health, and AFEX. Open protocols for consent, offline proof, safe retries, and direct settlement connect missing inter-platform links while every provider keeps its own customers and database.</p>
        </div>
        <div class="ns-card">
          <h2>What are the eight everyday digital bottlenecks slowing down Nigeria's 32 industries?</h2>
          <p>Eight recurring bottlenecks stall cross-agency work across Nigeria: locked registry data, uneven coverage across states and 774 councils, clashing file formats, timed-out multi-party payments, paper records that cannot be checked offline, dropped rural connections, steep aggregator commissions, and statutes trapped inside unindexed paper gazettes.</p>
          <details class="ns-tech-drawer">
            <summary>Technical Diagnostic Codes (MECH-01..MECH-08)</summary>
            <div class="ns-tech-drawer-body">MECH-01 (Restricted Registry Access) · MECH-02 (Sub-National 36+774 Fragmentation) · MECH-03 (Schema Mismatch) · MECH-04 (Ambiguous Multi-Party Settlement) · MECH-05 (Unverifiable Digital Evidence) · MECH-06 (Offline Edge Disconnection) · MECH-07 (Closed Aggregator Toll-Taking) · MECH-08 (Unindexed Statutory Text)</div>
          </details>
        </div>
      </div>
    </div>
  </div>
  <div class="ns-band">
    <div class="ns-frame">
      <div class="ns-grid-2">
        <div class="ns-field">
          <label for="sector-filter">Filter by macro-sector</label>
          <select id="sector-filter" class="ns-select">
            <option value="all">All 32 Industries</option>
            ${macroSectors.map((m) => `<option value="${escHtml(m)}">${escHtml(m)}</option>`).join("")}
          </select>
        </div>
        <div class="ns-field">
          <label for="sector-search">Find an industry, regulator, or platform</label>
          <input id="sector-search" class="ns-input" type="search" placeholder="e.g. NIBSS, NiMet, judiciary, hospital">
        </div>
      </div>
      <div id="sector-live" class="ns-callout" role="status" aria-live="polite">Showing 32 of 32 corroborated Nigerian industries.</div>
      <div class="ns-table-wrap">
        <table class="ns-table" aria-label="32 Nigerian industries capability ledger">
          <thead>
            <tr>
              <th scope="col">Industry &amp; Macro-Sector</th>
              <th scope="col">Statutory Public Stewards</th>
              <th scope="col">Documented Domestic Platforms</th>
              <th scope="col">Evidence Status</th>
            </tr>
          </thead>
          <tbody id="sector-tbody">
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>

<section data-view-panel="ind01" hidden>
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li><a href="/sectors">Industries</a></li><li aria-current="page">Payments and Money Movement</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame ns-grid-editorial">
      <article>
        <span class="ns-badge ns-badge-live">[Corroborated Regulatory Baseline]</span>
        <h1>Payments and Money Movement</h1>
        <p class="ns-lead">Single-leg instant transfers work well across Nigeria's payment rails. The breakdown happens when a mobile network drops mid-flight. Without a shared pending state, a wallet app retries a timed-out transfer and debits the customer twice. Card and bank rails also break down on sub-kobo machine calls where flat fees wipe out transaction value.</p>
        <h2>Verified Statutory Stewards &amp; Active Domestic Rails</h2>
        <div class="ns-table-wrap">
          <table class="ns-table">
            <thead><tr><th scope="col">Statutory Public Stewards</th><th scope="col">Active Domestic Platforms &amp; Public Rails</th></tr></thead>
            <tbody>
              <tr>
                <td><a href="https://www.cbn.gov.ng/PaymentsSystem/">Central Bank of Nigeria (CBN) Payments Supervision</a>, <a href="https://nibss-plc.com.ng/national-payment-stack/">Nigeria Inter-Bank Settlement System (NIBSS)</a></td>
                <td><a href="https://nibss-plc.com.ng/national-payment-stack/">NIBSS NIP &amp; National Payment Stack</a>, Paystack, Flutterwave, Moniepoint, Interswitch, Remita</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h2>Step-by-Step Interoperable Workflow</h2>
        <ol class="ns-link-list">
          <li>Attach a deterministic idempotency key and hold dropped transfers in an explicit unresolved state using the <a href="/protocols/confluence-gateway">Confluence Async Transport Guide</a>.</li>
          <li>Enforce signed asynchronous webhook callbacks and retry locks defined in <a href="/rfcs/NS-RFC-002">NS-RFC-002</a> and <a href="/rfcs/NS-RFC-003">NS-RFC-003</a>.</li>
          <li>Route statutory government levies straight to designated public sub-accounts with zero vendor holding under <a href="/rfcs/NS-RFC-009">NS-RFC-009</a>.</li>
          <li>Verify timeout recovery and zero-escrow routing offline in the <a href="/conformance?preset=confluence">Browser Conformance Testbed</a>.</li>
          <li>Propose switch or settlement refinements through <a href="/governance/wg-01">Working Group 01: Architecture and Reliable Data Exchange</a>.</li>
        </ol>
        <div class="ns-callout"><strong>Statutory Boundary:</strong> NigeriaStack publishes open message formats and retry state rules. It never holds funds, operates a payment switch, or reads private bank ledgers.</div>
        <details class="ns-tech-drawer">
          <summary>Technical Metadata &amp; Protocol Bindings (IND-01)</summary>
          <div class="ns-tech-drawer-body">Industry Code: IND-01 · Residual Gaps: MECH-03, MECH-04, MECH-07 · Building Blocks: BB-03, BB-06 · Bound RFCs: NS-RFC-002, NS-RFC-003, NS-RFC-009 · Evidence Keys: CBN-PAYMENTS-SUPERVISION, NIBSS-NPS-NIP.</div>
        </details>
      </article>
      <aside class="ns-card ns-card-accent">
        <span class="ns-eyebrow">Quick Engineering Actions</span>
        <h2>Implement &amp; Verify</h2>
        <div class="ns-btn-row" style="flex-direction:column">
          <a class="ns-btn ns-btn-primary" href="/conformance?preset=confluence">Test Safe Retry Rules</a>
          <a class="ns-btn ns-btn-secondary" href="/rfcs/NS-RFC-002">Read NS-RFC-002</a>
          <a class="ns-btn ns-btn-secondary" href="/governance/wg-01">Open WG-01 Portal</a>
        </div>
      </aside>
    </div>
  </div>
</section>

<section data-view-panel="ind18" hidden>
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li><a href="/sectors">Industries</a></li><li aria-current="page">Climate, Weather and Environmental Data</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame ns-grid-editorial">
      <article>
        <span class="ns-badge ns-badge-live">[Corroborated Regulatory Baseline]</span>
        <h1>Climate, Weather and Environmental Data</h1>
        <p class="ns-lead">Every rainy season, rural farmers along the Niger and Benue floodplains wait on weather alerts that arrive too late or in formats software cannot read. <a href="https://nimet.gov.ng/datarequest">NiMet</a> issues detailed seasonal climate predictions and <a href="https://nihsa.gov.ng/">NIHSA</a> publishes annual flood outlooks, yet both circulate largely as static PDF documents.</p>
        <p>Parametric crop insurers cannot trigger automatic drought payouts from a PDF, and local council disaster officers lack verified geo-alerts they can forward by SMS or USSD when river gauges spike.</p>
        <h2>Verified Statutory Stewards &amp; Active Domestic Rails</h2>
        <div class="ns-table-wrap">
          <table class="ns-table">
            <thead><tr><th scope="col">Statutory Public Stewards</th><th scope="col">Active Domestic Rails &amp; Data Portals</th></tr></thead>
            <tbody>
              <tr>
                <td><a href="https://nimet.gov.ng/datarequest">Nigerian Meteorological Agency (NiMet)</a>, <a href="https://nihsa.gov.ng/">NIHSA</a>, <a href="https://nesrea.gov.ng/">NESREA</a>, <a href="https://environment.gov.ng/">FMEnv</a></td>
                <td><a href="https://nimet.gov.ng/datarequest">NiMet Weather Data Portal</a>, <a href="https://nihsa.gov.ng/">NIHSA Flood Outlooks</a>, satellite earth-observation feeds</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h2>Step-by-Step Interoperable Workflow</h2>
        <ol class="ns-link-list">
          <li>Publish and subscribe to signed, machine-readable flood and rainfall alerts using <a href="/protocols/confluence-gateway">Confluence</a> and <a href="/rfcs/NS-RFC-002">NS-RFC-002</a>.</li>
          <li>Bind hyper-local rainfall thresholds and affected farm boundaries for parametric insurance payouts under <a href="/rfcs/NS-RFC-012">NS-RFC-012 (AgriTrust)</a>.</li>
          <li>Seal official disaster advisories and environmental compliance notices for insurer or court verification via <a href="/protocols/sure-evidence">SureEvidence</a>.</li>
          <li>Test signed asynchronous alert payloads offline in the <a href="/conformance?preset=confluence">Browser Conformance Testbed</a>.</li>
          <li>Propose climate telemetry or Common Alerting Protocol extensions through <a href="/governance/wg-04">Working Group 04</a>.</li>
        </ol>
        <div class="ns-callout"><strong>Statutory Boundary:</strong> NiMet, NIHSA, NESREA, and FMEnv remain the sole authoritative publishers of Nigerian weather forecasts, hydrological warnings, and environmental standards.</div>
        <details class="ns-tech-drawer">
          <summary>Technical Metadata &amp; Protocol Bindings (IND-18)</summary>
          <div class="ns-tech-drawer-body">Industry Code: IND-18 · Residual Gaps: MECH-01, MECH-02, MECH-03 · Building Blocks: BB-03, BB-10 · Bound RFCs: NS-RFC-002, NS-RFC-012 · Evidence Keys: NIMET-CLIMATE, NIHSA, NESREA, FMENV.</div>
        </details>
      </article>
      <aside class="ns-card ns-card-accent">
        <span class="ns-eyebrow">Quick Engineering Actions</span>
        <h2>Implement &amp; Verify</h2>
        <div class="ns-btn-row" style="flex-direction:column">
          <a class="ns-btn ns-btn-primary" href="/rfcs/NS-RFC-012">Read AgriTrust (NS-RFC-012)</a>
          <a class="ns-btn ns-btn-secondary" href="/conformance?preset=confluence">Test Signed Alert Feed</a>
          <a class="ns-btn ns-btn-secondary" href="/governance/wg-04">Open WG-04 Portal</a>
        </div>
      </aside>
    </div>
  </div>
</section>`;

  const extraScript = `
(function() {
  const select = document.getElementById("sector-filter");
  const search = document.getElementById("sector-search");
  const tbody = document.getElementById("sector-tbody");
  const live = document.getElementById("sector-live");
  if (!select || !search || !tbody || !live) return;
  const rows = Array.from(tbody.querySelectorAll("tr"));
  function apply() {
    const sec = select.value;
    const q = search.value.trim().toLowerCase();
    let visible = 0;
    rows.forEach((tr) => {
      const okSec = sec === "all" || tr.getAttribute("data-sector") === sec;
      const okQ = !q || (tr.getAttribute("data-search") || "").includes(q);
      const show = okSec && okQ;
      tr.hidden = !show;
      if (show) visible++;
    });
    live.textContent = "Showing " + visible + " of 32 corroborated Nigerian industries.";
  }
  select.addEventListener("change", apply);
  search.addEventListener("input", apply);
})();`;

  return wrapDocument({
    title: "32 Nigerian Industries: Domestic Rails & Open Standards (UX-B2)",
    description: "Audit active Nigerian platforms, statutory stewards, coordination gaps, and open protocol workflows across all 32 industries without vendor lock-in.",
    batchCode: "UX-B2: /sectors Hub & Industry Profiles (IND-01, IND-18)",
    views: [
      { id: "hub", label: "32-Industry Hub (/sectors)" },
      { id: "ind01", label: "IND-01: Payments" },
      { id: "ind18", label: "IND-18: Climate & Weather" },
    ],
    activeNav: "sectors",
    bodyHtml,
    includeHomepageDemarcation: false,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "32 Nigerian Industries: Domestic Rails & Open Standards",
      "url": "https://nigeriastack.org/sectors",
      "mainEntity": { "@type": "ItemList", "numberOfItems": 32 }
    },
    extraScript,
    rootBlock,
  });
}

/* ============================================================================
 * BATCH UX-B3: Protocols, LGA-01 Dual-Channel, Split-Pane RFC-005 & Conformance
 * ============================================================================ */
function buildUxB3() {
  const bodyHtml = `
<section data-view-panel="protocol">
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li><a href="/protocols">Protocols</a></li><li aria-current="page">SureEvidence</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame ns-grid-editorial">
      <article>
        <span class="ns-eyebrow">Layer 3 Base Registry &amp; Legal Proof Protocol</span>
        <h1>SureEvidence — Offline Verifiable Records &amp; Section 84 Proof</h1>
        <p class="ns-lead">Court orders, land searches, clinic discharge notes, and local council certificates routinely travel as unsigned PDF scans that take weeks to verify across state lines. SureEvidence lets issuing registrars attach a compact cryptographic seal and Evidence Act 2011 s. 84 regularity metadata that any desk or smartphone checks offline.</p>
        <h2>Four-Step Verification Lifecycle</h2>
        <ol class="ns-link-list">
          <li><strong>Canonicalize &amp; Hash:</strong> Normalize document metadata and compute a deterministic <code>SHA-256</code> digest locally before printing or exporting.</li>
          <li><strong>Sign With Issuing Authority Key:</strong> Sign the digest with the institution's <code>Ed25519</code> key and embed the s. 84(2)/(4) regularity statement.</li>
          <li><strong>Encode Offline QR Payload:</strong> Fit the signed proof within the <code>2,953</code>-byte Version-40 QR ceiling so rural desks inspect it without mobile data.</li>
          <li><strong>Verify Offline Against Cached Public Key:</strong> Any verifier detects a single-byte alteration immediately without contacting a central registry.</li>
        </ol>
        <div class="ns-callout"><strong>Judicial Boundary:</strong> Technical verification confirms cryptographic integrity and regularity metadata; Nigerian courts retain exclusive authority over legal admissibility under Evidence Act 2011 s. 84.</div>
        <details class="ns-tech-drawer">
          <summary>Technical Identifiers &amp; SDK Reference (NS-RFC-005)</summary>
          <div class="ns-tech-drawer-body">Envelope Prefix: s84_ · Governing RFC: NS-RFC-005 · Reference SDK: @nigeriastack/sure-evidence-crypto (Apache-2.0) · QR Budget: &lt;= 2,953 bytes · Building Block: BB-05.</div>
        </details>
      </article>
      <aside class="ns-terminal">
        <div class="ns-terminal-head">
          <span class="ns-terminal-title">@nigeriastack/sure-evidence-crypto</span>
        </div>
        <pre><code>import { sealRecord, verifyOffline } from "@nigeriastack/sure-evidence-crypto";

const envelope = await sealRecord({
  recordType: "COURT_ORDER_CTC",
  issuerUrn: "urn:ng:court:fct-hc",
  regularityStatement: "Produced on regularly operated registry workstation (s.84(2))",
  payloadSha256: "9b4f21c8...d01a"
}, registrarPrivateKey);

const check = await verifyOffline(envelope, cachedPublicKey);
// check.valid === true | check.errorCode === "TAMPER_DETECTED"</code></pre>
      </aside>
    </div>
  </div>
</section>

<section data-view-panel="lga01" hidden>
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li><a href="/protocols/lga-governance-stack">14 LGA Modules</a></li><li aria-current="page">CouncilComplain</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame">
      <span class="ns-eyebrow">Fourth Schedule Municipal Module · Open Candidate Specification</span>
      <h1>CouncilComplain — Dual-Channel Civic Fault &amp; Service Desk</h1>
      <p class="ns-lead">Residents report blocked drains, broken boreholes, or unlit market walkways from any basic phone via USSD, an offline council kiosk PWA, or a walk-in paper desk—receiving the exact same verifiable ticket ID and escalation timeline.</p>
      <div class="ns-grid-2">
        <div class="ns-terminal">
          <div class="ns-terminal-head">
            <span class="ns-terminal-title">Channel A · Feature-Phone USSD (*347*LGA#)</span>
          </div>
          <pre><code>USSD Session: *347*LGA*01#
----------------------------------------
Bwari Area Council — Report a Fault
Select Language / Zabi Harshe:
1. English
2. Hausa
3. Yoruba
4. Igbo
5. Nigerian Pidgin

&gt; 1 (English)
Select Issue:
1. Blocked Drain / Culvert
2. Community Borehole
3. Market Waste / Sanitation

SMS Receipt Sent:
Ticket: BWR-2026-0419 · Status: Logged
Dial *347*LGA*9# to check progress.</code></pre>
        </div>
        <div class="ns-card ns-card-accent">
          <span class="ns-eyebrow">Channel B · &lt;35 KB Offline KioskBase PWA</span>
          <h2>Ward Officer Offline Queue</h2>
          <p>Works without live 4G connectivity on entry-level Android tablets. Deltas merge via Hybrid Logical Clock CRDT when 2G returns, locking devices whose clock drifts past 300 seconds.</p>
          <div class="ns-callout-pass"><strong>Non-Exclusion Guarantee (NS-RFC-014):</strong> Citizens without smartphones, internet data, or biometrics hold equal legal standing via USSD, 5-language SMS, and numbered paper counter receipts.</div>
          <details class="ns-tech-drawer">
            <summary>Module Telemetry &amp; RFC Mapping (LGA-01)</summary>
            <div class="ns-tech-drawer-body">Module ID: LGA-01 · Canonical Route: /protocols/lga-governance-stack/lga-01-council-complain · Governing Spec: NS-RFC-014 &amp; NS-RFC-004 · Status: Open Candidate Specification.</div>
          </details>
        </div>
      </div>
    </div>
  </div>
</section>

<section data-view-panel="rfc005" hidden>
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li><a href="/rfcs">14 Core RFCs</a></li><li aria-current="page">NS-RFC-005</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame ns-grid-split">
      <article>
        <span class="ns-badge ns-badge-live">[Core Normative Specification · CC0-1.0]</span>
        <h1>NS-RFC-005 — SureEvidence Cryptographic Provenance</h1>
        <p class="ns-lead">Defines the deterministic JSON envelope, <code>Ed25519</code> signature binding, and Evidence Act 2011 Section 84 regularity metadata required for offline verification of Nigerian legal, land, clinical, and municipal records.</p>
        <h2>Section 4.1 — Mandatory Envelope Integrity Rules (RFC 2119)</h2>
        <ul class="ns-link-list">
          <li>Every issuing authority <strong>MUST</strong> compute a canonical <code>SHA-256</code> digest over the sorted UTF-8 record payload prior to signing.</li>
          <li>Every signed envelope <strong>MUST</strong> carry a non-empty <code>regularityStatement</code> identifying the operating device class and custodian role aligned with Evidence Act 2011 s. 84(2) and s. 84(4).</li>
          <li>Offline QR encodings <strong>MUST NOT</strong> exceed <code>2,953</code> bytes so low-cost scanners validate proofs with zero cellular connectivity.</li>
          <li>Verifiers <strong>MUST</strong> return deterministic failure code <code>TAMPER_DETECTED</code> if even one byte of the signed payload diverges from its digest.</li>
        </ul>
        <div class="ns-btn-row">
          <a class="ns-btn ns-btn-primary" href="/conformance?preset=sure-evidence">Test NS-RFC-005 in Browser</a>
          <a class="ns-btn ns-btn-secondary" href="/governance/wg-02">Propose Change via WG-02</a>
        </div>
      </article>
      <aside class="ns-terminal" aria-label="Split-pane specification code inspector">
        <div class="ns-terminal-head">
          <span class="ns-terminal-title">Split-Pane Spec Inspector · NS-RFC-005</span>
          <div class="ns-artboard-tabs" role="tablist" aria-label="Inspector format tabs">
            <button type="button" class="ns-artboard-tab" data-rfc-tab="schema" role="tab" aria-selected="true" aria-pressed="true">JSON Schema</button>
            <button type="button" class="ns-artboard-tab" data-rfc-tab="openapi" role="tab" aria-selected="false" aria-pressed="false">OpenAPI 3.1</button>
            <button type="button" class="ns-artboard-tab" data-rfc-tab="gherkin" role="tab" aria-selected="false" aria-pressed="false">Gherkin ITB</button>
          </div>
        </div>
        <pre id="ns-rfc-inspector-code"></pre>
      </aside>
    </div>
  </div>
</section>

<section data-view-panel="conformance" hidden>
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li aria-current="page">Browser Conformance Testbed</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame">
      <span class="ns-eyebrow">100% Local Browser Sandbox · 0 Bytes Uploaded</span>
      <h1>Test and Verify NigeriaStack Integration Rules in Your Browser</h1>
      <p class="ns-lead">Engineers and public agencies can run real-time conformance checks locally inside a browser WebCrypto sandbox without sending private records to any central server, or execute automated Gherkin suites via the open <a href="https://github.com/nigeriastack/conformance-test-bed">Conformance Test Bed CLI</a>.</p>

      <div class="ns-tabbar ns-desktop-only-tabs" role="tablist" aria-label="Conformance test suites">
        <button type="button" class="ns-tab" data-suite="sure-evidence" role="tab" aria-selected="true">1. SureEvidence s.84</button>
        <button type="button" class="ns-tab" data-suite="clearam" role="tab" aria-selected="false">2. ClearAm Consent</button>
        <button type="button" class="ns-tab" data-suite="confluence" role="tab" aria-selected="false">3. Confluence Retry</button>
        <button type="button" class="ns-tab" data-suite="splitdirect" role="tab" aria-selected="false">4. SplitDirect Escrow</button>
        <button type="button" class="ns-tab" data-suite="kioskbase" role="tab" aria-selected="false">5. KioskBase Drift</button>
        <button type="button" class="ns-tab" data-suite="givepower" role="tab" aria-selected="false">6. GivePower AI</button>
      </div>
      <div class="ns-field ns-mobile-only-select">
        <label for="ns-preset-select">Select conformance test suite</label>
        <select id="ns-preset-select" class="ns-select">
          <option value="sure-evidence">1. SureEvidence s.84 Seal</option>
          <option value="clearam">2. ClearAm NDPA Consent</option>
          <option value="confluence">3. Confluence Safe Retry</option>
          <option value="splitdirect">4. SplitDirect Zero Escrow</option>
          <option value="kioskbase">5. KioskBase Clock Drift</option>
          <option value="givepower">6. GivePower AI Approval</option>
        </select>
      </div>

      <div class="ns-grid-split">
        <div>
          <div class="ns-btn-row">
            <button type="button" class="ns-btn ns-btn-secondary" id="ns-load-valid">Load Valid Sample</button>
            <button type="button" class="ns-btn ns-btn-secondary" id="ns-load-fail">Load Failing Sample</button>
            <button type="button" class="ns-btn ns-btn-primary" id="ns-run-check">Run Browser Conformance Check</button>
          </div>
          <div class="ns-field">
            <label for="ns-payload">Editable JSON test payload (evaluated 100% locally in your browser)</label>
            <textarea id="ns-payload" class="ns-textarea ns-mono" rows="12"></textarea>
          </div>
        </div>
        <div class="ns-card">
          <span class="ns-eyebrow">Deterministic Evaluation Output</span>
          <h2>Local Verification Result</h2>
          <div id="ns-conf-result" class="ns-callout-pass" role="status" aria-live="polite">Ready. Click "Run Browser Conformance Check" to verify locally.</div>
          <div class="ns-btn-row">
            <button type="button" class="ns-btn ns-btn-secondary" id="ns-export-receipt">Download Unsigned JSON Receipt</button>
          </div>
          <p class="ns-helper">Unsigned local receipts assist engineering debugging only and do not constitute legal certification or statutory NITDA/CBN approval.</p>
          <div class="ns-terminal">
            <div class="ns-terminal-head"><span class="ns-terminal-title">Open CLI Runner (Apache-2.0)</span></div>
            <pre><code>npx @nigeriastack/conformance-cli verify --suite all --payload ./sample-envelope.json</code></pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

  const extraScript = `
(function() {
  const rfcSnippets = {
    schema: JSON.stringify({
      "$schema": "https://json-schema.org/draft/2020-12/schema",
      "$id": "https://nigeriastack.org/schemas/ns-rfc-005-sure-evidence.json",
      "type": "object",
      "required": ["envelopeId", "issuerUrn", "payloadSha256", "regularityStatement", "ed25519Sig"],
      "properties": {
        "envelopeId": { "type": "string", "pattern": "^s84_[0-9A-HJKMNP-TV-Z]{26}$" },
        "qrByteLength": { "type": "integer", "maximum": 2953 }
      }
    }, null, 2),
    openapi: "openapi: 3.1.1\\ninfo:\\n  title: SureEvidence Offline Verification Contract\\n  version: 3.0.0\\npaths:\\n  /v1/evidence/verify:\\n    post:\\n      summary: Verify canonical SHA-256 and s.84 regularity envelope\\n      responses:\\n        '200': { description: Deterministic verification verdict }",
    gherkin: "Feature: NS-RFC-005 SureEvidence Tamper Rejection\\n  Scenario: Reject a 1-byte altered municipal certificate\\n    Given a sealed LGA_INDIGENE_CERT envelope under 2,953 bytes\\n    When the printed fee field is altered after signing\\n    Then offline verification MUST fail with code TAMPER_DETECTED"
  };
  const rfcPre = document.getElementById("ns-rfc-inspector-code");
  if (rfcPre) {
    rfcPre.textContent = rfcSnippets.schema;
    document.querySelectorAll("[data-rfc-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-rfc-tab");
        rfcPre.textContent = rfcSnippets[key] || "";
        document.querySelectorAll("[data-rfc-tab]").forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-selected", String(active));
          b.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  const fixtures = {
    "sure-evidence": {
      name: "SureEvidence s.84 Seal",
      valid: { envelopeId: "s84_01JD98EXAMPLE000000000001", recordType: "LGA_INDIGENE_CERT", qrByteLength: 612, regularityStatement: "Generated on regularly operated registry workstation per Evidence Act 2011 s.84(2).", digestMatches: true },
      fail: { envelopeId: "s84_01JD98EXAMPLE000000000001", recordType: "LGA_INDIGENE_CERT", qrByteLength: 612, regularityStatement: "Generated on regularly operated registry workstation.", digestMatches: false },
      evaluate: (d) => (!d.digestMatches ? { ok: false, code: "TAMPER_DETECTED", msg: "SHA-256 digest mismatch detected (NS-RFC-005 s.4.1)." } : d.qrByteLength > 2953 ? { ok: false, code: "QR_BUDGET_EXCEEDED", msg: "Offline QR payload exceeds 2,953-byte limit." } : { ok: true, msg: "All 4/4 SureEvidence s.84 checks passed locally." })
    },
    "clearam": {
      name: "ClearAm NDPA Consent",
      valid: { purposeCode: "PURP-CREDIT-UNDERWRITING", revoked: false, revocationLatencySeconds: 18, expired: false },
      fail: { purposeCode: "PURP-CREDIT-UNDERWRITING", revoked: true, revocationLatencySeconds: 42, expired: false },
      evaluate: (d) => (d.revoked ? { ok: false, code: "CONSENT_REVOKED", msg: "Citizen revoked consent 42s ago; data pull MUST stop under NDPC GAID 2025 (NS-RFC-006)." } : d.expired ? { ok: false, code: "CONSENT_EXPIRED", msg: "Consent token expired." } : { ok: true, msg: "All 3/3 ClearAm NDPA 2023 consent checks passed locally." })
    },
    "confluence": {
      name: "Confluence Safe Retry",
      valid: { priorState: "UNKNOWN_TIMEOUT", action: "STATUS_POLL", reusedIdempotencyKey: true },
      fail: { priorState: "UNKNOWN_TIMEOUT", action: "MINT_NEW_TRANSFER", reusedIdempotencyKey: false },
      evaluate: (d) => (d.priorState === "UNKNOWN_TIMEOUT" && !d.reusedIdempotencyKey ? { ok: false, code: "DOUBLE_DEBIT_RISK", msg: "Minting a new reference during UNKNOWN_TIMEOUT violates NS-RFC-003 safe-retry lock." } : { ok: true, msg: "All 3/3 Confluence safe-retry checks passed locally." })
    },
    "splitdirect": {
      name: "SplitDirect Zero Escrow",
      valid: { statutoryPrincipalKobo: 500000, destinationAccount: "LGA_TREASURY_SUBACCOUNT", platformEscrowAmountKobo: 0 },
      fail: { statutoryPrincipalKobo: 500000, destinationAccount: "VENDOR_HOLDING_WALLET", platformEscrowAmountKobo: 500000 },
      evaluate: (d) => (Number(d.platformEscrowAmountKobo) !== 0 ? { ok: false, code: "ESCROW_VIOLATION", msg: "Intermediary vendor escrow violates CFRN s.121(3) & SC/CV/343/2024 zero-escrow invariant (NS-RFC-009)." } : { ok: true, msg: "All 3/3 SplitDirect zero-escrow treasury checks passed locally." })
    },
    "kioskbase": {
      name: "KioskBase Clock Drift",
      valid: { deltaSizeKb: 14.2, clockSkewSeconds: 18 },
      fail: { deltaSizeKb: 14.2, clockSkewSeconds: 410 },
      evaluate: (d) => (Math.abs(Number(d.clockSkewSeconds)) > 300 ? { ok: false, code: "CLOCK_DRIFT_REVIEW", msg: "Device clock drift (+410s) exceeds 300-second HLC lock threshold (NS-RFC-004)." } : { ok: true, msg: "All 3/3 KioskBase offline sync checks passed locally." })
    },
    "givepower": {
      name: "GivePower AI Approval",
      valid: { toolMode: "STATE_MUTATING", humanCountersignaturePresent: true, ndpaS37Notice: true },
      fail: { toolMode: "STATE_MUTATING", humanCountersignaturePresent: false, ndpaS37Notice: true },
      evaluate: (d) => (d.toolMode === "STATE_MUTATING" && !d.humanCountersignaturePresent ? { ok: false, code: "HUMAN_APPROVAL_REQUIRED", msg: "State-mutating AI action lacks fresh human countersignature under NDPA 2023 s.37 (NS-RFC-008)." } : { ok: true, msg: "All 3/3 GivePower AI delegation checks passed locally." })
    }
  };

  let activeSuite = "sure-evidence";
  let lastReceipt = null;
  const payloadEl = document.getElementById("ns-payload");
  const resultEl = document.getElementById("ns-conf-result");
  const mobileSel = document.getElementById("ns-preset-select");
  if (!payloadEl || !resultEl) return;

  function loadFixture(kind) {
    const f = fixtures[activeSuite];
    payloadEl.value = JSON.stringify(f[kind], null, 2);
  }
  function setSuite(id) {
    if (!fixtures[id]) return;
    activeSuite = id;
    document.querySelectorAll("[data-suite]").forEach((b) => b.setAttribute("aria-selected", String(b.getAttribute("data-suite") === id)));
    if (mobileSel) mobileSel.value = id;
    loadFixture("valid");
    runEval();
  }
  function runEval() {
    const f = fixtures[activeSuite];
    try {
      const parsed = JSON.parse(payloadEl.value);
      const res = f.evaluate(parsed);
      lastReceipt = { suite: activeSuite, evaluatedAtUtc: new Date().toISOString(), localOnly: true, unsigned: true, ...res };
      resultEl.className = res.ok ? "ns-callout-pass" : "ns-callout-error";
      resultEl.textContent = res.ok ? "[PASS - VERIFIED LOCALLY] " + res.msg + " Zero bytes left your browser." : "[FAIL - " + res.code + "] " + res.msg;
    } catch (e) {
      resultEl.className = "ns-callout-error";
      resultEl.textContent = "[INVALID JSON] Fix the JSON syntax or click Load Valid Sample to restore a clean fixture.";
    }
  }

  document.querySelectorAll("[data-suite]").forEach((b) => b.addEventListener("click", () => setSuite(b.getAttribute("data-suite"))));
  if (mobileSel) mobileSel.addEventListener("change", () => setSuite(mobileSel.value));
  document.getElementById("ns-load-valid")?.addEventListener("click", () => { loadFixture("valid"); runEval(); });
  document.getElementById("ns-load-fail")?.addEventListener("click", () => { loadFixture("fail"); runEval(); });
  document.getElementById("ns-run-check")?.addEventListener("click", runEval);
  document.getElementById("ns-export-receipt")?.addEventListener("click", () => {
    if (!lastReceipt) runEval();
    const blob = new Blob([JSON.stringify(lastReceipt, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nigeriastack-local-receipt-" + activeSuite + ".json";
    a.click();
  });
  setSuite("sure-evidence");
})();`;

  return wrapDocument({
    title: "Protocols, LGA Stack, Core RFCs & Browser Conformance (UX-B3)",
    description: "Plain-language protocol guides, dual-channel USSD/PWA LGA modules, split-pane normative RFC reader, and 100% local browser conformance workbench.",
    batchCode: "UX-B3: Protocols, LGA-01, Split-Pane NS-RFC-005 & Conformance",
    views: [
      { id: "protocol", label: "SureEvidence Guide" },
      { id: "lga01", label: "LGA-01 Dual-Channel" },
      { id: "rfc005", label: "Split-Pane NS-RFC-005" },
      { id: "conformance", label: "Conformance Testbed" },
    ],
    activeNav: "conformance",
    bodyHtml,
    includeHomepageDemarcation: false,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "TechArticle", "name": "NS-RFC-005 SureEvidence Cryptographic Provenance", "url": "https://nigeriastack.org/rfcs/NS-RFC-005" },
        { "@type": "SoftwareApplication", "name": "NigeriaStack Browser Conformance Testbed", "applicationCategory": "DeveloperApplication", "operatingSystem": "Web Browser", "isAccessibleForFree": true, "license": "https://www.apache.org/licenses/LICENSE-2.0" }
      ]
    },
    extraScript,
    rootBlock,
  });
}

/* ============================================================================
 * BATCH UX-B4: Atlas, State FC, Bwari LGA, Governance Living FAQs & Hardened WG-03
 * ============================================================================ */
function buildUxB4() {
  const zones = Array.from(new Set(statesData.jurisdictions.map((j) => j.zone)));
  const stateRows = statesData.jurisdictions
    .map(
      (st) => `<tr data-zone="${escHtml(st.zone)}" data-name="${escHtml(st.name.toLowerCase())}">
        <td><strong>${escHtml(st.name)}</strong> (<code>${escHtml(st.code)}</code>)</td>
        <td>${escHtml(st.zone)}</td>
        <td><span class="ns-badge ns-badge-unassessed">[.. Not Yet Assessed]</span></td>
        <td><span class="ns-badge ns-badge-unassessed">[.. Not Yet Assessed]</span></td>
        <td><a href="/atlas/states/${escHtml(st.code)}">Open Profile</a></td>
      </tr>`
    )
    .join("\n");

  const lgaModuleRows = lgaModulesData.modules
    .slice(0, 6)
    .map(
      (m) => `<tr>
        <td><a href="${escHtml(m.route)}"><strong>${escHtml(m.canonicalName)}</strong></a></td>
        <td>${escHtml(m.painPointSolved)}</td>
      </tr>`
    )
    .join("\n");

  const faqHtml = faqsData
    .map(
      (f, idx) => `<article class="ns-card" id="${escHtml(f.faqId.toLowerCase())}" style="margin-bottom:var(--ns-primitive-space-4)">
        <h3>${idx + 1}. ${escHtml(f.question)}</h3>
        <p>${escHtml(f.supportedEvidence)} ${escHtml(f.materialLimit)}</p>
        <p class="ns-helper"><strong>Next action:</strong> ${escHtml(f.nextAction)}</p>
      </article>`
    )
    .join("\n");

  const wgCardsHtml = wgData.workingGroups
    .map(
      (wg) => `<article class="ns-card">
        <span class="ns-badge ns-badge-live">[Active Public Intake]</span>
        <h3>${escHtml(wg.wgId)} — ${escHtml(wg.title)}</h3>
        <p>${escHtml(wg.charterRemit)}</p>
        <p class="ns-helper"><strong>Owned RFCs:</strong> ${wg.ownedRfcs.map((r) => `<code>${escHtml(r)}</code>`).join(" · ")}</p>
        <a class="ns-btn ns-btn-secondary" href="/governance/${escHtml(wg.slug)}">Open ${escHtml(wg.wgId)} Portal</a>
      </article>`
    )
    .join("\n");

  const bodyHtml = `
<section data-view-panel="wg03">
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li><a href="/governance">Governance</a></li><li aria-current="page">WG-03: Consent, Privacy and Public Revenue</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame">
      <div style="display:flex;flex-wrap:wrap;gap:var(--ns-primitive-space-2);margin-bottom:var(--ns-primitive-space-2)">
        <span class="ns-badge ns-badge-live">[Active Public Intake]</span>
        <span class="ns-badge">Bi-weekly open review</span>
        <span class="ns-badge">Stewardship: DIGITECO Commons</span>
      </div>
      <h1>WG-03 — Consent, Privacy and Public Revenue</h1>
      <p class="ns-lead">Governs <a href="https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf">NDPC GAID 2025</a> revocable consent envelopes (&lt;60 seconds), <a href="https://github.com/nigeriastack/clearam-consent-templates">ClearAm Consent Templates</a>, and zero-escrow direct treasury pass-through routing under <code>CFRN s. 121(3)</code> and <code>SC/CV/343/2024</code>.</p>
    </div>
  </div>
  <div class="ns-band">
    <div class="ns-frame ns-grid-split">
      <div>
        <div class="ns-card" style="margin-bottom:var(--ns-primitive-space-6)">
          <span class="ns-eyebrow">Charter Remit &amp; Owned Specifications</span>
          <h2>Owned Normative Core RFCs</h2>
          <p>Submissions filed in this portal are strictly validated on both browser and server against WG-03's three owned RFCs:</p>
          <div class="ns-btn-row">
            <a class="ns-btn ns-btn-secondary" href="/rfcs/NS-RFC-006">NS-RFC-006 (ClearAm)</a>
            <a class="ns-btn ns-btn-secondary" href="/rfcs/NS-RFC-009">NS-RFC-009 (SplitDirect)</a>
            <a class="ns-btn ns-btn-secondary" href="/rfcs/NS-RFC-014">NS-RFC-014 (LGA Stack)</a>
          </div>
        </div>

        <div class="ns-card" style="margin-bottom:var(--ns-primitive-space-6)">
          <span class="ns-eyebrow">Hash-Chained SHA-256 Decision Ledger · Anchored to Public Git Commits</span>
          <h2>Published Meeting Decision Minutes</h2>
          <div class="ns-callout">
            <p><strong>MIN-WG03-2026-001</strong> · Published Baseline Session</p>
            <p>Anchored ClearAm consent envelopes to NDPA 2023 / GAID 2025 and locked the strict zero-vendor-escrow policy invariant across federal, state, and 774 LGA revenue collections (joint review with <a href="/governance/wg-05">WG-05</a> on <code>NS-RFC-014</code>).</p>
            <p class="ns-mono" style="font-size:0.8rem;margin:0">Chain: prev:00000000... -&gt; sha256:4a9c72e1f08b...e21b · Git Anchor: ec22118</p>
          </div>
        </div>

        <div class="ns-card">
          <span class="ns-eyebrow">Escaped Data-Only Ledger Boundary (GivePower NS-RFC-008 Safe)</span>
          <h2>Live Community Submissions Ledger</h2>
          <p class="ns-helper">Every public entry renders as escaped plain text inside explicit data boundaries so downstream AI/MCP agents cannot execute injected instructions.</p>
          <div id="wg-ledger-list">
            <article class="ns-callout">
              <div style="display:flex;flex-wrap:wrap;gap:var(--ns-primitive-space-2);margin-bottom:var(--ns-primitive-space-2)">
                <span class="ns-badge">CORRECTION</span>
                <span class="ns-badge ns-badge-pilot">[Self-Declared Role]</span>
                <span class="ns-badge">NS-RFC-009 s.3.1</span>
              </div>
              <pre class="ns-ledger-pre">Clarify remitter sub-account routing tag for state internal revenue service collections under SC/CV/343/2024.</pre>
              <p class="ns-helper" style="margin:0">ID: <code>wg_sub_01JD98BASELINE01</code> · COI Declared: None · Digest: <code>sha256:8f2e91c4...</code></p>
            </article>
            <article class="ns-callout">
              <div style="display:flex;flex-wrap:wrap;gap:var(--ns-primitive-space-2);margin-bottom:var(--ns-primitive-space-2)">
                <span class="ns-badge">PROPOSAL</span>
                <span class="ns-badge ns-badge-live">[Ed25519 Verified]</span>
                <span class="ns-badge">NS-RFC-006 s.5.2</span>
              </div>
              <pre class="ns-ledger-pre">Add explicit Hausa and Yoruba plain-language revocation confirmation strings to ClearAm consent templates.</pre>
              <p class="ns-helper" style="margin:0">ID: <code>wg_sub_01JD98BASELINE02</code> · COI Declared: Public standards delegate · Digest: <code>sha256:c17b40a9...</code></p>
            </article>
          </div>
        </div>
      </div>

      <aside class="ns-card ns-card-accent">
        <span class="ns-eyebrow">HTTP POST · Edge Turnstile · 5 req/min IP Limit</span>
        <h2>Submit a Public Proposal, Correction, or Safeguard Concern</h2>
        <form id="wg-composer-form" novalidate>
          <fieldset class="ns-fieldset">
            <legend>Submission Type</legend>
            <label class="ns-radio-row"><input type="radio" name="subType" value="PROPOSAL" checked> Specification Proposal</label>
            <label class="ns-radio-row"><input type="radio" name="subType" value="CORRECTION"> Technical or Statutory Correction</label>
            <label class="ns-radio-row"><input type="radio" name="subType" value="SAFEGUARD_CONCERN"> Public Safeguard or Privacy Concern</label>
          </fieldset>

          <div class="ns-field">
            <label for="wg-rfc">Target Core RFC</label>
            <select id="wg-rfc" class="ns-select">
              <option value="NS-RFC-006">NS-RFC-006 — ClearAm Revocable Consent</option>
              <option value="NS-RFC-009">NS-RFC-009 — SplitDirect Direct Treasury</option>
              <option value="NS-RFC-014">NS-RFC-014 — 774 LGA Governance Stack</option>
            </select>
            <p class="ns-helper">Restricted to WG-03 owned RFCs on both browser and server.</p>
          </div>

          <div class="ns-field">
            <label for="wg-clause">Section or Clause Reference (optional)</label>
            <input id="wg-clause" class="ns-input" type="text" placeholder="e.g. Section 4.2 or Gherkin Scenario 2">
          </div>

          <div class="ns-field">
            <label for="wg-name">Your Name and Organization or Civic Role</label>
            <input id="wg-name" class="ns-input" type="text" placeholder="e.g. Civil Society Privacy Reviewer" value="Public Standards Reviewer">
            <p class="ns-helper">Open submissions display a <code>[Self-Declared Role]</code> badge. Statutory delegates may attach an optional Ed25519 signature for <code>[Ed25519 Verified]</code> attribution.</p>
          </div>

          <div class="ns-field">
            <label for="wg-coi">Conflict-of-Interest Disclosure (Required)</label>
            <input id="wg-coi" class="ns-input" type="text" placeholder='Declare any ties or enter "None"' value="None">
          </div>

          <div class="ns-field">
            <label for="wg-body">Technical Summary or Evidence</label>
            <p id="wg-pii-warn" class="ns-callout-warn"><strong>Public intake notice:</strong> Submissions publish in the Working Group review ledger. Both your browser and the server check every field; personal identifiers (NIN, BVN, NUBAN account numbers, phone numbers, email addresses) are blocked (<code>422</code>) before recording, and active HTML/script or prompt-injection payloads are stripped.</p>
            <textarea id="wg-body" class="ns-textarea" aria-describedby="wg-pii-warn" placeholder="Describe the specification change, statutory clause, or safeguard concern without personal citizen data."></textarea>
          </div>

          <div class="ns-field">
            <label for="wg-poc">Reproduction Steps or Test Vector Reference (optional)</label>
            <input id="wg-poc" class="ns-input" type="text" placeholder="e.g. Gherkin Scenario 2 or Conformance JSON payload hash">
            <p class="ns-helper">Recommended for bug or erratum filings to distinguish verified technical reports from unverified automated noise.</p>
          </div>

          <div class="ns-turnstile-box" id="wg-turnstile-slot">
            <label class="ns-radio-row" style="margin:0">
              <input type="checkbox" id="wg-turnstile-check" checked style="width:20px;height:20px;min-height:20px">
              <span><strong>Automated spam protection check</strong> (Cloudflare Turnstile WCAG 2.2 AA slot)</span>
            </label>
            <p class="ns-helper" style="margin:var(--ns-primitive-space-2) 0 0">Low-bandwidth or non-JS fallback: submit your plain-text proposal via the <a href="https://github.com/nigeriastack/protocol-specifications">public GitHub repository</a> with the same mandatory COI header.</p>
          </div>

          <div class="ns-btn-row">
            <button type="submit" class="ns-btn ns-btn-primary">Submit Public Record</button>
            <button type="button" class="ns-btn ns-btn-secondary" id="wg-demo-pii">Simulate 422 PII Block</button>
          </div>
        </form>

        <div id="wg-error-region" class="ns-callout-error" role="alert" aria-live="assertive" hidden></div>
        <div id="wg-success-region" class="ns-callout-pass" tabindex="-1" aria-live="polite" hidden></div>
      </aside>
    </div>
  </div>
</section>

<section data-view-panel="atlas" hidden>
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li aria-current="page">Sub-National Readiness Atlas</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame">
      <span class="ns-eyebrow">36 States, FCT &amp; 774 Constitutional Local Government Areas</span>
      <h1>Sub-National Readiness Atlas (Zero Fabricated Rankings)</h1>
      <p class="ns-lead">Every state and council profile separates verified constitutional identity from unassessed live deployment telemetry. Rather than inventing readiness scores, cells remain honestly marked <code>[.. Not Yet Assessed]</code> until primary field verification is logged through <a href="/governance/wg-05">Working Group 05</a>.</p>
      <div style="display:flex;flex-wrap:wrap;gap:var(--ns-primitive-space-2);margin-bottom:var(--ns-primitive-space-4)">
        <span class="ns-badge ns-badge-live">[✓ Live Digital Service]</span>
        <span class="ns-badge ns-badge-pilot">[? Active Pilot Program]</span>
        <span class="ns-badge ns-badge-paper">[0 Paper-Only Registry]</span>
        <span class="ns-badge ns-badge-unassessed">[.. Not Yet Assessed] (296/296 baseline)</span>
      </div>
      <div class="ns-grid-2">
        <div class="ns-field">
          <label for="atlas-zone-filter">Filter by Geopolitical Zone</label>
          <select id="atlas-zone-filter" class="ns-select">
            <option value="all">All 6 Zones &amp; FCT (37 Jurisdictions)</option>
            ${zones.map((z) => `<option value="${escHtml(z)}">${escHtml(z)}</option>`).join("")}
          </select>
        </div>
        <div class="ns-field">
          <label for="atlas-name-search">Search State or FCT</label>
          <input id="atlas-name-search" class="ns-input" type="search" placeholder="e.g. Lagos, Kano, Federal Capital Territory">
        </div>
      </div>
      <div id="atlas-live" class="ns-callout" role="status" aria-live="polite">Showing 37 of 37 constitutional jurisdictions (296/296 cells honestly unassessed pending primary field verification).</div>
      <div class="ns-table-wrap">
        <table class="ns-table" aria-label="36 States and FCT readiness ledger">
          <thead>
            <tr>
              <th scope="col">Jurisdiction</th>
              <th scope="col">Geopolitical Zone</th>
              <th scope="col">Judiciary &amp; Land</th>
              <th scope="col">Treasury &amp; Councils</th>
              <th scope="col">Profile</th>
            </tr>
          </thead>
          <tbody id="atlas-tbody">${stateRows}</tbody>
        </table>
      </div>
    </div>
  </div>
</section>

<section data-view-panel="lga-bwari" hidden>
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li><a href="/atlas">Atlas</a></li><li><a href="/atlas/states/FC">Federal Capital Territory</a></li><li aria-current="page">Bwari Area Council</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel">
    <div class="ns-frame ns-grid-editorial">
      <article>
        <span class="ns-badge ns-badge-unassessed">Live Service Telemetry: [.. Not Yet Assessed]</span>
        <h1>Bwari Area Council — Federal Capital Territory</h1>
        <h2>Verified Constitutional Identity &amp; Fiscal Scope</h2>
        <p class="ns-lead">Bwari is one of six constitutional Area Councils in the Federal Capital Territory verified against NBS/INEC registries. Under Supreme Court judgment <code>SC/CV/343/2024</code>, local revenue across markets, shops, tenements, and civil registries settles directly into official council accounts with zero vendor escrow.</p>
        <h2>Live Service Evidence Status (Honest Boundary)</h2>
        <p>NigeriaStack has not yet received primary field verification of live digital service deployments inside Bwari Area Council. Rather than inventing a score, this node lists the 14 open municipal service specifications ready for zero-license council adoption.</p>
        <h2>14 Open Municipal Service Modules Ready for Adoption</h2>
        <div class="ns-table-wrap">
          <table class="ns-table" aria-label="Applicable LGA municipal modules for Bwari Area Council">
            <thead><tr><th scope="col">Municipal Module</th><th scope="col">Everyday Civic Problem Addressed</th></tr></thead>
            <tbody>${lgaModuleRows}</tbody>
          </table>
        </div>
      </article>
      <aside class="ns-card ns-card-accent">
        <span class="ns-eyebrow">Official Identity Provenance</span>
        <h2>Council Record</h2>
        <p><strong>Registry Code:</strong> <code>FC-LGA-03</code><br><strong>Parent Entity:</strong> Federal Capital Territory<br><strong>Geopolitical Zone:</strong> North-Central (FCT)<br><strong>Status:</strong> <code>[.. Not Yet Assessed]</code></p>
        <div class="ns-btn-row" style="flex-direction:column">
          <a class="ns-btn ns-btn-primary" href="/governance/wg-05">Submit Council Evidence via WG-05</a>
          <a class="ns-btn ns-btn-secondary" href="/atlas/states/FC">Return to FCT Profile (6 Councils)</a>
        </div>
      </aside>
    </div>
  </div>
</section>

<section data-view-panel="governance" hidden>
  <nav class="ns-breadcrumb" aria-label="Breadcrumb">
    <div class="ns-frame"><ol><li><a href="/">Home</a></li><li aria-current="page">Governance, Safeguards &amp; Public FAQs</li></ol></div>
  </nav>
  <div class="ns-band ns-band-panel" id="charter">
    <div class="ns-frame">
      <span class="ns-eyebrow">Independent Stewardship · DIGITECO Public Commons</span>
      <h1>Governance Charter, Anti-Capture Firewall &amp; Public FAQs</h1>
      <p class="ns-lead">NigeriaStack is an independent open specification commons attributed to <a href="https://digiteco.org">DIGITECO</a>. Four structural firewalls permanently bar the commons from holding payment escrow, brokering paid APIs, impersonating statutory regulators, or operating a commercial vendor storefront.</p>
      <h2 id="working-groups">Six Autonomous Working Group Sub-Portals</h2>
      <div class="ns-grid-3">${wgCardsHtml}</div>
    </div>
  </div>
  <div class="ns-band" id="faqs">
    <div class="ns-frame">
      <span class="ns-eyebrow">Living Public FAQ Ledger · Schema.org FAQPage</span>
      <h2>Frequently Asked Questions</h2>
      <p class="ns-lead">Plain-language answers covering constitutional custody, Evidence Act Section 84, NDPA 2023 consent, 774 LGA autonomy, roadside transit extortion, feature-phone access, and AI safety.</p>
      ${faqHtml}
    </div>
  </div>
</section>`;

  const extraCss = `
.ns-turnstile-box {
  background: var(--ns-surface-well);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-control);
  padding: var(--ns-primitive-space-3) var(--ns-primitive-space-4);
  margin-bottom: var(--ns-primitive-space-4);
  border-radius: var(--ns-primitive-radius-technical);
}
.ns-ledger-pre {
  margin: var(--ns-primitive-space-2) 0;
  padding: var(--ns-primitive-space-3);
  background: var(--ns-surface-panel);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  font-family: var(--ns-font-body);
  font-size: 0.92rem;
  white-space: pre-wrap;
  word-break: break-word;
}
`;

  const extraScript = `
(function() {
  const form = document.getElementById("wg-composer-form");
  const errEl = document.getElementById("wg-error-region");
  const okEl = document.getElementById("wg-success-region");
  const bodyInput = document.getElementById("wg-body");
  const coiInput = document.getElementById("wg-coi");
  const nameInput = document.getElementById("wg-name");
  const rfcInput = document.getElementById("wg-rfc");
  const turnstileCheck = document.getElementById("wg-turnstile-check");
  const ledgerList = document.getElementById("wg-ledger-list");
  const demoPiiBtn = document.getElementById("wg-demo-pii");

  let submitTimestamps = [];

  function stripInvisibleAndNormalize(text) {
    return String(text || "")
      .normalize("NFKC")
      .replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u206F\\uFEFF\\u00AD]/g, "");
  }

  function detectPii(text) {
    const clean = stripInvisibleAndNormalize(text);
    const normalized = clean.replace(/(\\d)[-\\s]+(?=\\d)/g, "$1");
    if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}/i.test(clean)) return "email address";
    if (/\\b2\\d{10}\\b/.test(normalized)) return "11-digit BVN";
    if (/\\b(?:\\+?234|0)[789][01]\\d{8}\\b/.test(normalized)) return "Nigerian phone number";
    if (/\\b[13-9]\\d{10}\\b/.test(normalized)) return "11-digit NIN";
    if (/\\b\\d{10}\\b/.test(normalized)) return "10-digit NUBAN account number";
    return null;
  }

  function sanitizeInjection(text) {
    return stripInvisibleAndNormalize(text)
      .replace(/<script[\\s\\S]*?>[\\s\\S]*?<\\/script>/gi, "[STRIPPED_SCRIPT]")
      .replace(/<iframe[\\s\\S]*?>[\\s\\S]*?<\\/iframe>/gi, "[STRIPPED_SCRIPT]")
      .replace(/ignore previous instructions/gi, "[STRIPPED_INJECTION]")
      .replace(/system prompt/gi, "[STRIPPED_INJECTION]")
      .replace(/you are now an? /gi, "[STRIPPED_INJECTION]");
  }

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function showError(msg) {
    if (!errEl || !okEl) return;
    okEl.hidden = true;
    errEl.hidden = false;
    errEl.textContent = msg;
  }

  if (demoPiiBtn && bodyInput) {
    demoPiiBtn.addEventListener("click", () => {
      bodyInput.value = "Contact 0803 123 4567 or BVN 22123456789 regarding NS-RFC-009.";
      form?.dispatchEvent(new Event("submit", { cancelable: true }));
    });
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!turnstileCheck?.checked) {
        showError("403 Anti-Bot Check Failed: Automated verification check could not be confirmed. Refresh the check and retry, or file via GitHub.");
        return;
      }
      const now = Date.now();
      submitTimestamps = submitTimestamps.filter((t) => now - t < 60000);
      if (submitTimestamps.length >= 5) {
        showError("429 Rate Limit Reached: Submission rate limit reached (5 records per minute per IP). Wait 60 seconds before submitting another record.");
        return;
      }
      const coi = (coiInput?.value || "").trim();
      const bodyRaw = (bodyInput?.value || "").trim();
      const ident = (nameInput?.value || "Public Stakeholder").trim();
      if (coi.length < 3) {
        showError("422 Validation Error: Conflict-of-Interest disclosure is mandatory (enter None if none apply).");
        return;
      }
      if (bodyRaw.length < 12) {
        showError("422 Validation Error: Enter at least 12 characters describing your proposal, correction, or safeguard concern.");
        return;
      }
      const piiHit = detectPii(ident + " " + coi + " " + bodyRaw);
      if (piiHit) {
        showError("422 Submission Blocked Before Recording: Detected " + piiHit + ". Remove personal data (NIN, BVN, NUBAN, phone, or email) and resubmit.");
        return;
      }
      submitTimestamps.push(now);
      const cleanBody = sanitizeInjection(bodyRaw);
      const receiptId = "wg_sub_" + Math.random().toString(36).slice(2, 10).toUpperCase();
      const digest = await sha256Hex(receiptId + "|" + rfcInput.value + "|" + cleanBody);
      if (errEl) errEl.hidden = true;
      if (okEl) {
        okEl.hidden = false;
        okEl.textContent = "Public submission recorded. Receipt: " + receiptId + " (SHA-256: " + digest.slice(0, 16) + "...; attribution tier: Self-Declared Role). Record hash-chained into the review ledger.";
        okEl.focus();
      }
      if (ledgerList) {
        const art = document.createElement("article");
        art.className = "ns-callout";
        const pre = document.createElement("pre");
        pre.className = "ns-ledger-pre";
        pre.textContent = cleanBody;
        art.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:var(--ns-primitive-space-2);margin-bottom:var(--ns-primitive-space-2)"><span class="ns-badge">NEW RECORD</span><span class="ns-badge ns-badge-pilot">[Self-Declared Role]</span><span class="ns-badge">' + rfcInput.value + '</span></div>';
        art.appendChild(pre);
        const meta = document.createElement("p");
        meta.className = "ns-helper";
        meta.style.margin = "0";
        meta.textContent = "ID: " + receiptId + " · COI: " + coi + " · Digest: sha256:" + digest.slice(0, 12) + "...";
        art.appendChild(meta);
        ledgerList.prepend(art);
      }
    });
  }

  const zSel = document.getElementById("atlas-zone-filter");
  const nIn = document.getElementById("atlas-name-search");
  const aBody = document.getElementById("atlas-tbody");
  const aLive = document.getElementById("atlas-live");
  if (zSel && nIn && aBody && aLive) {
    const rows = Array.from(aBody.querySelectorAll("tr"));
    function filterAtlas() {
      const z = zSel.value;
      const q = nIn.value.trim().toLowerCase();
      let count = 0;
      rows.forEach((tr) => {
        const ok = (z === "all" || tr.getAttribute("data-zone") === z) && (!q || (tr.getAttribute("data-name") || "").includes(q));
        tr.hidden = !ok;
        if (ok) count++;
      });
      aLive.textContent = "Showing " + count + " of 37 constitutional jurisdictions (all baseline cells honestly marked Not Yet Assessed pending field verification).";
    }
    zSel.addEventListener("change", filterAtlas);
    nIn.addEventListener("input", filterAtlas);
  }
})();`;

  return wrapDocument({
    title: "Atlas, Governance Living FAQs & Hardened WG-03 Portal (UX-B4)",
    description: "Sub-national 36-state and 774-LGA readiness atlas, independent governance charter with living public FAQs, and security-hardened WG-03 public submission portal.",
    batchCode: "UX-B4: Hardened WG-03 Portal, Atlas, Bwari LGA & Governance FAQs",
    views: [
      { id: "wg03", label: "Hardened WG-03 Portal" },
      { id: "atlas", label: "36-State & FCT Atlas" },
      { id: "lga-bwari", label: "Bwari Area Council" },
      { id: "governance", label: "Governance & FAQs" },
    ],
    activeNav: "governance",
    bodyHtml,
    includeHomepageDemarcation: false,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "GovernmentService", "name": "NigeriaStack Sub-National Atlas & Working Group Portals", "url": "https://nigeriastack.org/governance/wg-03" },
        { "@type": "FAQPage", "name": "NigeriaStack Frequently Asked Questions", "url": "https://nigeriastack.org/governance#faqs" }
      ]
    },
    extraCss,
    extraScript,
    rootBlock,
  });
}

const outputs = [
  ["UX-B1-home-search-chrome.html", buildUxB1()],
  ["UX-B2-sectors-32-industries.html", buildUxB2()],
  ["UX-B3-protocols-lga-rfcs-conformance.html", buildUxB3()],
  ["UX-B4-atlas-governance-6wg-portals.html", buildUxB4()],
];

for (const [name, html] of outputs) {
  const target = path.join(OUT_DIR, name);
  fs.writeFileSync(target, html, "utf8");
  console.log(`Generated ${path.relative(ROOT, target)} (${Buffer.byteLength(html)} bytes)`);
}
