// Conformance test vectors for evidence-bundle-spec v0.1 consumers.
// Each vector is a self-contained manifest.json document + a declarative
// manifest describing what it represents.

export type VectorCategory = "valid" | "dirty" | "shape";

/** Diagnostic codes a consumer (validator / diff / builder) might emit. */
export type FindingCode =
  | "missing-evidence-bundle-version"
  | "wrong-evidence-bundle-version"
  | "missing-bundle"
  | "missing-bundle-id"
  | "malformed-bundle-id"
  | "missing-bundle-subject"
  | "missing-bundle-creator"
  | "missing-bundle-created-at"
  | "missing-items"
  | "empty-items"
  | "item-path-outside-content"
  | "malformed-item-sha256"
  | "duplicate-item-id"
  | "relationship-references-unknown-item"
  | "signature-missing-value"
  | "signature-malformed-algorithm";

export interface VectorManifest {
  id: string;
  category: VectorCategory;
  description: string;
  notes?: string;
  expectedFindings?: FindingCode[];
}

export interface LoadedVector<T = unknown> {
  manifest: VectorManifest;
  payload: T;
}

export interface VectorIndex {
  version: string;
  generatedAt: string;
  vectors: VectorManifest[];
}
