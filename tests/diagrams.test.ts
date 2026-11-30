import assert from "node:assert/strict";
import test from "node:test";
import {
  ALL_DIAGRAMS,
  diagramsForProduct,
  featuredDiagramsById,
} from "../sites/www/src/lib/diagrams.ts";
import { valuePropFor } from "../sites/www/src/lib/benefits.ts";

const VALID_MERMAID_PREFIXES = [
  "flowchart ",
  "graph ",
  "sequenceDiagram",
  "erDiagram",
  "stateDiagram",
  "classDiagram",
];

test("every catalog diagram has valid metadata, unique id, https source, and Mermaid syntax header", () => {
  assert.ok(ALL_DIAGRAMS.length >= 18, "expected rich set of diagrams across apps");
  const ids = new Set<string>();
  for (const d of ALL_DIAGRAMS) {
    assert.ok(d.id.length > 0, "id must be non-empty");
    assert.equal(ids.has(d.id), false, `duplicate diagram id: ${d.id}`);
    ids.add(d.id);
    assert.ok(d.title.length > 0, `${d.id}: title required`);
    assert.ok(d.benefit.length > 0, `${d.id}: benefit required`);
    assert.ok(d.sourceUrl.startsWith("https://"), `${d.id}: sourceUrl must be https`);
    const firstLine = d.mermaid.trim().split(/\r?\n/, 1)[0] ?? "";
    assert.ok(
      VALID_MERMAID_PREFIXES.some((prefix) => firstLine.startsWith(prefix)),
      `${d.id}: unexpected Mermaid header "${firstLine}"`,
    );
  }
});

test("GoliathApp, GoliathOmics, and GoliathGroundStation all expose diagrams", () => {
  assert.ok(diagramsForProduct("goliathapp").length >= 5);
  assert.ok(diagramsForProduct("goliathomics").length >= 8);
  assert.ok(diagramsForProduct("goliathgroundstation").length >= 2);
  const picks = featuredDiagramsById(["app-platform-inheritance", "omics-packs-ecosystem"]);
  assert.equal(picks.length, 2);
});

test("core products define outcome-oriented value propositions", () => {
  for (const id of [
    "goliathapp",
    "goliathomics",
    "goliathalign",
    "goliath-extractor",
    "goliathgroundstation",
  ]) {
    const vp = valuePropFor(id);
    assert.ok(vp, `missing value proposition for ${id}`);
    assert.ok(vp.benefits.length >= 2, `expected benefits for ${id}`);
  }
});
