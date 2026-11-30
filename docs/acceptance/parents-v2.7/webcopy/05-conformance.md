# Parent Webcopy: `/conformance`

---

<!-- route /conformance -->

**Route** `/conformance`  
**Title** NigeriaStack Interoperability Test Bed | Conformance  
**Meta description** Check a sample document against its SHA-256 digest in your browser and download the unsigned result.  
**Canonical** https://nigeriastack.org/conformance  
**Robots** `noindex, nofollow`  
**Frozen HTML SHA-256** `c4669907575cbc3b5f7fd36f810cd4495d7cdd770e673b2c4944d4edb5491d05`

<details>
<summary>Heading hierarchy and anchors</summary>

- H1  Test an integration rule (`#test-an-integration-rule`)
- H2  Available checks (`#verification-execution-modes`)
- H3  Digest check in your browser (`#in-browser-schema-validation-client-side-wasm`)
- H3  Live testing (`#live-sandbox-endpoint-verification-beckn-async-pattern`)
- H2  Protocol references (`#test-suite-selection`)
- H3  SureEvidence reference (`#cryptographic-evidence-checks-sureevidence--ns-rfc-001`)
- H3  ClearAm reference (`#consent--revocation-envelopes-clearam--ns-rfc-002`)
- H3  Safe retries and treasury routing (`#idempotency--treasury-routing-confluence--ns-rfc-003--ns-rfc-009`)
- H3  GivePower reference (`#delegated-authority-guardrails-givepower--ns-rfc-008`)
- H2  Run the local check (`#test-execution--input-control`)
- H3  Sample input
- H4  Load a sample (`#load-verified-synthetic-examples`)
- H4  Connection settings (`#configure-custom-node-url-and-handshake-keys`)
- H2  Check result (`#results--cryptographic-audit-receipts`)
- H3  What the result means (`#real-time-execution-log-and-rule-assertions`)
- H3  Download the local result (`#download-signed-test-receipt-json`)
- H2  How can ministries, states, local councils, banks, and developers test and certify their systems for free in the browser? (`#RAG-H2-14`)

</details>

<div id="page-content" class="frame reading-grid" role="main" tabindex="-1">

# Test an integration rule

Check whether a sample document matches its SHA-256 digest. Run the check in your browser and download an unsigned result.

<span id="test-input" class="bookmark"></span><span id="payload-input-and-sandbox-configuration" class="bookmark"></span>

Use sample data. Your browser calculates a SHA-256 digest from the document and compares it with the digest you supply.

Load a sample

Sample JSON

<div class="form-actions">

Run the check

Download unsigned result

</div>

Technical details

The browser compares the SHA-256 digest of the sample document. The result is unsigned and covers only this comparison.

[Read the reference test results](#RAG-H2-14)

The check uses JavaScript.

<div class="section reference-content" aria-label="Check scope and references">

## Available checks

### Digest check in your browser

Compare the supplied SHA-256 digest with one calculated from the sample document in your browser.

### Live testing

This page offers the browser check. A live testing service has not been verified.

## Protocol references

### SureEvidence reference

Read NS-RFC-005 for SureEvidence requirements. This page compares a sample document and its digest.

- [SureEvidence for digital records](/rfcs/NS-RFC-005)

### ClearAm reference

Read NS-RFC-006 for consent and revocation requirements. The sample digest check does not assess them.

- [ClearAm consent and lawful purpose](/rfcs/NS-RFC-006)

### Safe retries and treasury routing

Read NS-RFC-003 for safe retries and NS-RFC-009 for treasury routing.

- [Workflow state and safe same-reference retry](/rfcs/NS-RFC-003)
- [SplitDirect treasury routing](/rfcs/NS-RFC-009)

### GivePower reference

Read NS-RFC-008 for agent permissions and human approval requirements.

- [GivePower agent delegation and approval](/rfcs/NS-RFC-008)

## Run the local check

### Sample input

[Go to the sample input](#test-payload)

#### Load a sample

Load the sample or paste sample JSON with a document and supplied digest.

#### Connection settings

The local check needs a sample document and digest. It runs without an external connection.

## Check result

### What the result means

A match means the browser calculated the digest you supplied. A mismatch means the digests differ.

### Download the local result

Keep the result as an unsigned JSON file.

</div>

<div class="section record-section" governed-answer="">

## How can ministries, states, local councils, banks, and developers test and certify their systems for free in the browser?

The local reference receipt records five passing executable scenarios, ITB-01 through ITB-05, covering 24 Gherkin steps. These checks exercise SDK fixtures in a local process. They do not establish production deployment, statutory approval or formal accreditation.

A reproducible conformance test demonstrates that the stated checks passed in a recorded environment. Formal accreditation, statutory approval and deployed service performance are separate determinations. NigeriaStack can report verified test results without conflating these distinctions.

</div>

</div>

<details>
<summary>Controls and field labels</summary>

- button: Load a sample
- label: Sample JSON
- button: Run the check
- button: Download unsigned result
- summary: Technical details

</details>

<details>
<summary>Header and footer copy</summary>

**Header**

NigeriaStack
HomeIndustriesProtocolsSpecificationsAtlasGovernanceSearchCheck a sample

**Footer**

NigeriaStackIndependent commons for open technical specifications.
Digital Economic Development Initiative | DIGITECO
Explore
Industries
Protocol guides
Specifications
Atlas
Project
Charter
Working Groups
Open licence
Developer resources
NigeriaStack on GitHub
Specification source
API.net.ng (planned portal)
Open Standards & Non-Impersonation Notice (CC0-1.0): NigeriaStack (nigeriastack.org) is an independent open specification and conformance commons attributed to Digital Economic Development Initiative | DIGITECO. It is not a government agency, payment processor, or central database operator. Statutory institutions retain 100% custody of their records and revenues.

</details>

<details>
<summary>Exact JSON-LD</summary>

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://nigeriastack.org/#organization","name":"NigeriaStack","alternateName":"Nigeria Stack","url":"https://nigeriastack.org/","description":"NigeriaStack is an independent, Nigerian-designed, whole-of-economy open technical specification and conformance commons for digital interoperability, versioned RFCs, schemas and reference implementation guidance.","disambiguatingDescription":"Institutionally distinct from India Stack, GovStack, X-Road, Diia and Nigerian statutory agencies; it does not act as a government regulator, payment processor or official registry.","sameAs":["https://github.com/nigeriastack"]},{"@type":"WebSite","@id":"https://nigeriastack.org/#website","name":"NigeriaStack","url":"https://nigeriastack.org/","publisher":{"@id":"https://nigeriastack.org/#organization"},"inLanguage":"en-NG"},{"@type":"BreadcrumbList","@id":"https://nigeriastack.org/conformance#breadcrumb","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://nigeriastack.org/"},{"@type":"ListItem","position":2,"name":"Test an integration rule","item":"https://nigeriastack.org/conformance"}]},{"@type":"WebPage","@id":"https://nigeriastack.org/conformance#entity","url":"https://nigeriastack.org/conformance","name":"Test an integration rule","description":"Check a sample document against its SHA-256 digest in your browser and download the unsigned result.","inLanguage":"en-NG","isPartOf":{"@id":"https://nigeriastack.org/#website"},"publisher":{"@id":"https://nigeriastack.org/#organization"},"breadcrumb":{"@id":"https://nigeriastack.org/conformance#breadcrumb"}}]}
```

</details>
