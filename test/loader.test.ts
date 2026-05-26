import { describe, expect, it } from "vitest";

import { getIndex, listManifests, loadVector, loadVectors, pathFor } from "../src/loader.js";
import { MANIFESTS } from "../src/manifest.js";

describe("manifest catalogue", () => {
  it("exposes 4 valid + 4 dirty + 2 shape vectors", () => {
    expect(MANIFESTS.filter((m) => m.category === "valid")).toHaveLength(4);
    expect(MANIFESTS.filter((m) => m.category === "dirty")).toHaveLength(4);
    expect(MANIFESTS.filter((m) => m.category === "shape")).toHaveLength(2);
  });

  it("every dirty vector lists at least one expectedFindings entry", () => {
    for (const m of MANIFESTS.filter((x) => x.category === "dirty")) {
      expect(m.expectedFindings ?? []).not.toHaveLength(0);
    }
  });

  it("getIndex returns version + timestamp + every manifest", () => {
    const idx = getIndex();
    expect(idx.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(idx.vectors).toHaveLength(MANIFESTS.length);
  });

  it("pathFor maps id + category to vectors/<category>/<id>.json", () => {
    const m = MANIFESTS.find((x) => x.id === "rag-citation-pack");
    expect(m).toBeDefined();
    expect(pathFor(m!)).toMatch(/vectors[\\/]valid[\\/]rag-citation-pack\.json$/);
  });
});

describe("listManifests filters", () => {
  it("filters by category", () => {
    expect(listManifests({ category: "valid" }).every((m) => m.category === "valid")).toBe(true);
  });

  it("filters by expected finding code", () => {
    const r = listManifests({ expects: "duplicate-item-id" });
    expect(r).toHaveLength(1);
    expect(r[0].id).toBe("duplicate-item-id");
  });

  it("returns the full set when no filter is supplied", () => {
    expect(listManifests()).toHaveLength(MANIFESTS.length);
  });
});

describe("loadVector / loadVectors", () => {
  it("loadVector returns manifest + payload with required shape", () => {
    const v = loadVector<{ evidence_bundle_version: string; bundle: { id: string }; items: unknown[] }>("rag-citation-pack");
    expect(v.payload.evidence_bundle_version).toBe("0.1");
    expect(v.payload.bundle.id).toBe("rag-trace-abc123");
    expect(v.payload.items.length).toBeGreaterThan(0);
  });

  it("loadVector throws on unknown id", () => {
    expect(() => loadVector("does-not-exist")).toThrow(/unknown vector id/);
  });

  it("loadVectors returns every manifest with payload", () => {
    const all = loadVectors();
    expect(all).toHaveLength(MANIFESTS.length);
    for (const v of all) expect(v.payload).toBeDefined();
  });

  it("loadVectors honors filter", () => {
    expect(loadVectors({ category: "dirty" })).toHaveLength(4);
  });
});

describe("vector payload sanity", () => {
  it("dirty/malformed-sha256 actually has a too-short hash", () => {
    const v = loadVector<{ items: { sha256: string }[] }>("malformed-sha256");
    expect(v.payload.items[0].sha256).not.toMatch(/^[0-9a-f]{64}$/);
  });

  it("dirty/item-path-outside-content has an item path NOT under content/", () => {
    const v = loadVector<{ items: { path: string }[] }>("item-path-outside-content");
    expect(v.payload.items[0].path.startsWith("content/")).toBe(false);
  });

  it("dirty/duplicate-item-id has two items with the same id", () => {
    const v = loadVector<{ items: { id: string }[] }>("duplicate-item-id");
    const ids = v.payload.items.map((i) => i.id);
    expect(new Set(ids).size).toBeLessThan(ids.length);
  });

  it("dirty/relationship-references-unknown points at a ghost item id", () => {
    const v = loadVector<{ items: { id: string }[]; relationships: { object: string }[] }>("relationship-references-unknown");
    const known = new Set(v.payload.items.map((i) => i.id));
    expect(known.has(v.payload.relationships[0].object)).toBe(false);
  });

  it("shape/maximal-all-blocks populates labels + relationships + provenance + signature", () => {
    const v = loadVector<{ bundle: { labels?: unknown }; relationships?: unknown[]; provenance?: unknown; signature?: unknown }>("maximal-all-blocks");
    expect(v.payload.bundle.labels).toBeDefined();
    expect((v.payload.relationships ?? []).length).toBeGreaterThanOrEqual(2);
    expect(v.payload.provenance).toBeDefined();
    expect(v.payload.signature).toBeDefined();
  });

  it("shape/single-item-no-relationships has only items[] + bundle", () => {
    const v = loadVector<{ relationships?: unknown; signature?: unknown; provenance?: unknown; items: unknown[] }>("single-item-no-relationships");
    expect(v.payload.relationships).toBeUndefined();
    expect(v.payload.signature).toBeUndefined();
    expect(v.payload.provenance).toBeUndefined();
    expect(v.payload.items).toHaveLength(1);
  });
});
