import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import {
  ACADEMY_PORTAL_URL,
  isEligibleForAcademy,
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

test("only explicit non-florida selection unlocks Academy portal URL", () => {
  assert.equal(isEligibleForAcademy("unset"), false);
  assert.equal(isEligibleForAcademy("florida"), false);
  assert.equal(isEligibleForAcademy("non-florida"), true);

  assert.equal(resolveAcademyPortalHref("unset"), null);
  assert.equal(resolveAcademyPortalHref("florida"), null);
  assert.equal(resolveAcademyPortalHref("non-florida"), ACADEMY_PORTAL_URL);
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

test("key Academy-facing pages disclose the Florida Chapter 1005, F.S. restriction", () => {
  const pages = [
    join(process.cwd(), "sites", "www", "src", "pages", "academy", "index.astro"),
    join(process.cwd(), "sites", "www", "src", "pages", "index.astro"),
    join(process.cwd(), "sites", "www", "src", "pages", "contact", "index.astro"),
    join(process.cwd(), "sites", "www", "src", "pages", "partnerships", "index.astro"),
  ];
  for (const page of pages) {
    const text = readFileSync(page, "utf8");
    assert.ok(
      text.includes("Chapter 1005, F.S.") || text.includes("academyEligibility"),
      `missing Chapter 1005, F.S. restriction reference in ${page}`,
    );
  }
});
