import type { VectorIndex, VectorManifest } from "./types.js";

export const MANIFESTS: VectorManifest[] = [
  // ─── valid ────────────────────────────────────────────────────────────────
  {
    id: "rag-citation-pack",
    category: "valid",
    description: "RAG citation pack — two items, one cites relationship, OTel trace id."
  },
  {
    id: "compliance-disclosure",
    category: "valid",
    description: "SOC2 CC7 compliance disclosure — labelled, signed (ed25519), expires_at set."
  },
  {
    id: "incident-response",
    category: "valid",
    description: "Incident response packet — three items, two relationships, severity + ticket labels."
  },
  {
    id: "due-diligence",
    category: "valid",
    description: "Single-item vendor due-diligence packet — exercises the simplest valid shape."
  },

  // ─── dirty ────────────────────────────────────────────────────────────────
  {
    id: "malformed-sha256",
    category: "dirty",
    description: "items[0].sha256 is 8 hex chars (must be exactly 64).",
    expectedFindings: ["malformed-item-sha256"]
  },
  {
    id: "item-path-outside-content",
    category: "dirty",
    description: "items[0].path is `manifest.json` — outside the required `content/` prefix.",
    expectedFindings: ["item-path-outside-content"]
  },
  {
    id: "duplicate-item-id",
    category: "dirty",
    description: "Two items share the same id `dup`.",
    expectedFindings: ["duplicate-item-id"]
  },
  {
    id: "relationship-references-unknown",
    category: "dirty",
    description: "relationships[0].object references an item id not present in items[].",
    expectedFindings: ["relationship-references-unknown-item"]
  },

  // ─── shape ────────────────────────────────────────────────────────────────
  {
    id: "maximal-all-blocks",
    category: "shape",
    description: "Every optional block populated — labels, item enrichment, relationships, full provenance, BLS aggregate signature.",
    notes: "Stress-tests consumers that walk optional sections."
  },
  {
    id: "single-item-no-relationships",
    category: "shape",
    description: "Floor: minimal-required fields with one item and no relationships / provenance / signature."
  }
];

export const INDEX: VectorIndex = {
  version: "0.1.0",
  generatedAt: "2026-05-27T00:00:00Z",
  vectors: MANIFESTS
};
