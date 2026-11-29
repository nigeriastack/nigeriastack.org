# NigeriaStack v2.5 archive HTML

This local review renderer takes the immutable webcopy ZIP and the corrected route index from the 24 November 2026 architecture package. It is independent of the active website build. The generated files carry `noindex, nofollow`. Keep them on a local or access-controlled surface.

Use Python 3 with PyYAML and lxml, and Pandoc 3 or 2.17 with GFM support. Run the following from the website repository with paths to the audited source files.

```sh
python apps/archive-web-v25/build.py \
  "/path/to/NigeriaStack-Master-Webcopy-934-Routes.zip" \
  "/path/to/corrected-route-index-CANDIDATE.json" \
  "/path/to/new-output-directory" \
  --receipt "/path/to/render-receipt.json"
```

The output directory must be new. The renderer checks the exact archive SHA-256, manifest shape, chosen page hashes and canonical URLs before generating HTML. It renders the marked public body and preserves each page's structured-data block, title, description, canonical URL and H1. The shell adds navigation, keyboard landmarks, a table of contents and a DIGITECO footer.

The 960 manifest entries resolve to 955 standalone HTML pages, four governance fragments and a second source for the existing RFC-004 URL. The corrected index binds RFC-004 to the core RFC source. Four hash corrections are recorded against the governance parent Markdown. The receipt also records the conformance fragment bound to the archived payload-input heading.

The review audience sees English archive copy and the local functions described below. Independent browser and accessibility evidence is tracked separately from the renderer's route and source checks.

## Option 1 candidate

The shared layout uses the approved wordmark and colours, with three homepage tasks, two Atlas entry points and responsive section navigation. Search reads the same versioned JSON returned by the read-only discovery endpoint `GET /api/v1/index.json`. It ranks exact identifiers first, accepts diacritic-insensitive queries, and supports scoped state and council searches. Directory links remain available without JavaScript.

The conformance page checks the shape and SHA-256 digest of synthetic JSON in the browser. Receipts are unsigned, contain no submitted document, and cover the local check. The page and references to it describe this scope.

Run the build with the receipt outside the output directory. The build accepts only the approved archive digest, extracts explicitly marked public copy, projects allowed fields into the search index, and rejects unexpected output files, links and internal copy markers. The receipt binds every serving file. Before saving a Sites version, compare the actual package against that receipt:

```sh
python apps/archive-web-v25/verify_package.py /path/to/site.tar.gz /path/to/receipt.json PROJECT_ID
```

## Task-first review successor

Add `--review` to build the approved 955-URL design candidate from the same immutable archive and corrected route index. The current archive-only mode remains available for provenance comparisons. The successor applies the 26 November corrective decisions and the footer placement instruction.

Visitor-facing source links use the public website repository at `3269c867717b6272246ddc5f4c65630ec281a1e8`. Its fourteen RFC files match the verified primary blobs from the specialist repository at `cf1dbcb84b8768a19e7ea5464fb9d97882d045d8`. The linked industry ledger, Atlas datasets and institutional charter also match the local source files byte for byte.

```sh
PYTHONDONTWRITEBYTECODE=1 python apps/archive-web-v25/build.py \
  /path/to/NigeriaStack-Master-Webcopy-934-Routes.zip \
  /path/to/corrected-route-index-CANDIDATE.json \
  /path/to/new-review-output \
  --receipt /path/to/review-build-receipt.json --review
```

`governed_copy.py` loads the previously reviewed FAQs, answer units and identity graph from the sources used by the portal. The FAQ questions and answers render verbatim and drive the Governance JSON-LD. The builder checks those visible and machine-readable values against the source records. `review_copy.py` supplies the task interface labels and scoped explanatory copy. Parent H1s come from the admitted v2.5 archive. `review_data.py` binds the core RFCs to 14 independently read back Git blobs and matches the governed industry and Atlas sources by stable record identity. `parent_review.py` renders seven distinct task surfaces, contextual record views, archive compatibility anchors and four supporting collection pages. Per-collection indexes and shared search use the same records. The browser check remains limited to the synthetic digest comparator. The reviewed historical SDK evidence is a separate source.

Every review route carries its original canonical URL. The full institutional notice appears in fine print after shared footer links on the seven parents. Institutional source attribution and each record’s actual status remain available throughout the corpus. The full notice is excluded from child pages. All six Working Groups remain in-page records on Governance with their own fragment. Each Working Group has a verified public GitHub issue handoff. The local draft remains on the page until the visitor copies it. GitHub handles account access, review, submission and the issue URL.

Validate the actual candidate with complete route and fragment coverage, four parent viewports, native zoom, keyboard journeys, spoken assistive-technology evidence, reviewed locales and representative task evaluation. The build receipt establishes the checked serving files. It does not establish reviewed locales, operational services or public release authority.

The brand and webcopy revision adds the grouped footer and the optically framed original v2.3 asset. Both rendering modes place the full notice in the seven parent footers. Run the editorial audit against the reviewed output and its build receipt. Pass `--webcopy` when the route-by-route copy export is needed.

```sh
PYTHONDONTWRITEBYTECODE=1 python apps/archive-web-v25/audit_editorial.py /path/to/review-output /path/to/review-build-receipt.json
```

## v2.6 delivery

Use the [manuscript and parent-page checks](../../.agents/skills/nigeriastack-release-readback/SKILL.md) on the complete serving-file receipt. The manuscript includes the 955 pages, governed metadata and shared navigation. The parent-page review produces four viewport renders for each of the seven parent routes.

`stage_pages.py` defaults to an owner-review package with no indexing. Pass `--indexed-candidate` to prepare the separate package for public Cloudflare Pages publication. It retains canonical URLs and reviewed page content, adds a sitemap and robots file, and serves the published routes at the canonical extensionless paths. The command creates an archive and a SHA-256 receipt. It performs no deployment. Use the existing Cloudflare project and deployment method when publishing, and record the production domain and rollback deployment ID.
