import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import {
  A100_BENCHMARK_COMMIT,
  A100_PARITY_ROWS,
  INVESTOR_KPIS,
  RELEASE_VERSION,
  WORKFLOW_COUNT,
} from "../sites/www/src/lib/facts.ts";

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(astro|ts|md)$/.test(name)) out.push(full);
  }
  return out;
}

test("facts.ts exposes consistent release, workflow count, and A100 dd9e7aa parity rows", () => {
  assert.equal(WORKFLOW_COUNT, 44);
  assert.equal(A100_BENCHMARK_COMMIT, "dd9e7aa");
  assert.match(RELEASE_VERSION, /^2026\.\d+\.\d+$/);
  assert.ok(INVESTOR_KPIS.length >= 4);
  assert.ok(A100_PARITY_ROWS.some((row) => row.goliathAlign === "15.5 s"));
});

test("sites/www/src contains no regressed stale phrases", () => {
  const forbidden = [/\b43 workflow diagrams\b/i, /G1\) is not yet wired/i, /\bmethyl-gateway\b/];
  for (const file of walk(join(process.cwd(), "sites/www/src"))) {
    const text = readFileSync(file, "utf8");
    for (const pattern of forbidden) {
      assert.equal(pattern.test(text), false, `Found stale pattern ${pattern} in ${file}`);
    }
  }
});
