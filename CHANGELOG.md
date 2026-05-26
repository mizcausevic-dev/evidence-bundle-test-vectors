# Changelog

## v0.1.0 — 2026-05-27

- Initial release: curated conformance corpus for evidence-bundle-spec v0.1.
- 10 vectors across 3 categories — 4 valid (one per top purpose: rag-citation-pack, compliance-disclosure, incident-response, due-diligence), 4 dirty (malformed-sha256, item-path-outside-content, duplicate-item-id, relationship-references-unknown), 2 shape (maximal-all-blocks, single-item-no-relationships).
- Library API: `getIndex()`, `listManifests(filter?)`, `loadVector(id)`, `loadVectors(filter?)`, `pathFor(manifest)`. Filter by `category` and/or `expects` (FindingCode).
- Closes the evidence-bundle 4-piece kit: spec + builder + diff + test-vectors.
- Same corpus pattern as `otel-genai-test-vectors` and `prompt-provenance-test-vectors`.
- Node 20/22 CI (lint, typecheck, coverage, build, demo, `npm audit`), AGPL-3.0-or-later, Dependabot.
