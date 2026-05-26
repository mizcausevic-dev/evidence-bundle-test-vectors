# evidence-bundle-test-vectors

Curated conformance corpus for [`evidence-bundle-spec`](https://github.com/mizcausevic-dev/evidence-bundle-spec) v0.1 consumers. Same shape as [`otel-genai-test-vectors`](https://github.com/mizcausevic-dev/otel-genai-test-vectors) and [`prompt-provenance-test-vectors`](https://github.com/mizcausevic-dev/prompt-provenance-test-vectors).

> Status: v0.1.0 — 10 vectors across 3 categories. Node 20/22 supported.

Closes the evidence-bundle 4-piece kit:

- [**`evidence-bundle-spec`**](https://github.com/mizcausevic-dev/evidence-bundle-spec) — schema
- [**`evidence-bundle-builder`**](https://github.com/mizcausevic-dev/evidence-bundle-builder) — stamper (writes manifests)
- [**`evidence-bundle-diff`**](https://github.com/mizcausevic-dev/evidence-bundle-diff) — comparator
- **`evidence-bundle-test-vectors`** ← this repo — regression corpus

## What's in the corpus

| Category | Count | Description |
|---|---|---|
| `valid` | 4 | One vector per top purpose enum value (`rag-citation-pack`, `compliance-disclosure`, `incident-response`, `due-diligence`). |
| `dirty` | 4 | One rule violation per vector — pinned in `expectedFindings`. |
| `shape` | 2 | `maximal-all-blocks` (every optional populated) + `single-item-no-relationships` (minimal floor). |

## Library

```ts
import { listManifests, loadVector, loadVectors } from "evidence-bundle-test-vectors";

// Pick the dirty one for a specific rule
const v = loadVector("duplicate-item-id");
console.log(v.manifest.expectedFindings);   // ["duplicate-item-id"]

// Sweep
for (const v of loadVectors({ category: "dirty" })) {
  const findings = myValidator(v.payload).map((f) => f.code);
  for (const expected of v.manifest.expectedFindings ?? []) {
    assert(findings.includes(expected), `${v.manifest.id} → expected ${expected}`);
  }
}
```

## Filtering

```ts
listManifests({ expects: "malformed-item-sha256" });
listManifests({ category: "shape" });
```

## Composes with

- [**`evidence-bundle-spec`**](https://github.com/mizcausevic-dev/evidence-bundle-spec) — the schema these vectors conform to (or deliberately violate).
- [**`evidence-bundle-builder`**](https://github.com/mizcausevic-dev/evidence-bundle-builder) — the stamper that *produces* this shape.
- [**`evidence-bundle-diff`**](https://github.com/mizcausevic-dev/evidence-bundle-diff) — the comparator that consumes pairs.
- [**`kg-validate-action`**](https://github.com/mizcausevic-dev/kg-validate-action) — per-doc CI validator.

## Develop

```
npm install
npm run lint && npm run typecheck && npm run coverage && npm run build
npm run demo
```

## License

[AGPL-3.0-or-later](LICENSE)
