import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import {
  ACADEMY_PORTAL_URL,
  isAvocationalAcknowledged,
  resolveAcademyPortalHref,
} from "../sites/www/src/lib/academyEligibility.ts";

function collectSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectSourceFiles(full));
    } else if (entry.name.endsWith(".astro") || entry.name.endsWith(".ts")) {
      out.push(full);
    }
  }
  return out;
}

test("only explicit avocational acknowledgment unlocks Academy portal URL", () => {
  assert.equal(isAvocationalAcknowledged(false), false);
  assert.equal(isAvocationalAcknowledged(true), true);

  assert.equal(resolveAcademyPortalHref(false), null);
  assert.equal(resolveAcademyPortalHref(true), ACADEMY_PORTAL_URL);
});

test("no un-gated direct anchor links to academy.goliathresearch.com remain in sites/www/src", () => {
  const srcRoot = join(process.cwd(), "sites", "www", "src");
  const files = collectSourceFiles(srcRoot);
  assert.ok(files.length > 0, "expected source files under sites/www/src");

  for (const file of files) {
    const text = readFileSync(file, "utf8");
    assert.equal(
      /href=\{brand\.academy\}/.test(text),
      false,
      `un-gated href={brand.academy} found in ${file}`,
    );
    assert.equal(
      /href=["']https:\/\/academy\.goliathresearch\.com/.test(text),
      false,
      `un-gated direct academy portal href found in ${file}`,
    );
    assert.equal(
      /\bbrand\.academy\b/.test(text),
      false,
      `unexpected direct brand.academy reference found in ${file}`,
    );
  }
});

test("key Academy-facing pages disclose § 1005.02(3) avocational status and avoid FL geo-gate or occupational wording", () => {
  const pages = [
    join(process.cwd(), "sites", "www", "src", "pages", "academy", "index.astro"),
    join(process.cwd(), "sites", "www", "src", "pages", "index.astro"),
    join(process.cwd(), "sites", "www", "src", "pages", "contact", "index.astro"),
    join(process.cwd(), "sites", "www", "src", "pages", "partnerships", "index.astro"),
  ];
  const forbidden = [
    /outside Florida/i,
    /Not available in Florida/i,
    /not available to Florida/i,
    /working professionals/i,
    /technical staff/i,
  ];
  for (const page of pages) {
    const text = readFileSync(page, "utf8");
    assert.ok(
      text.includes("1005.02(3)") || text.includes("academyEligibility"),
      `missing § 1005.02(3) avocational reference in ${page}`,
    );
    for (const pattern of forbidden) {
      assert.equal(
        pattern.test(text),
        false,
        `unexpected wording ${pattern} found in ${page}`,
      );
    }
  }
});
