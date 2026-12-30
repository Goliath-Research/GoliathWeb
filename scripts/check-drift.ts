import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { GENERATED_MANIFEST } from "../packages/semantic/generated/manifest.ts";
import { WORKFLOW_COUNT } from "../sites/www/src/lib/facts.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function walkFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walkFiles(full, out);
    else if (/\.(astro|ts|md)$/.test(name)) out.push(full);
  }
  return out;
}

const errors: string[] = [];

const appActions = JSON.parse(
  readFileSync(join(root, "packages/semantic/cache/goliathapp-actions.json"), "utf8"),
) as { actions: Record<string, unknown> };
const omicsActions = JSON.parse(
  readFileSync(join(root, "packages/semantic/cache/goliathomics-actions.json"), "utf8"),
) as { actions: Record<string, unknown> };

if (Object.keys(appActions.actions).length !== GENERATED_MANIFEST.goliathappActionCount) {
  errors.push("GENERATED_MANIFEST.goliathappActionCount does not match goliathapp-actions.json");
}
if (Object.keys(omicsActions.actions).length !== GENERATED_MANIFEST.goliathomicsActionCount) {
  errors.push("GENERATED_MANIFEST.goliathomicsActionCount does not match goliathomics-actions.json");
}
if (WORKFLOW_COUNT !== 44) {
  errors.push(`Expected WORKFLOW_COUNT === 44, got ${WORKFLOW_COUNT}`);
}

const forbidden: readonly RegExp[] = [
  /\b43 workflow diagrams\b/i,
  /G1\) is not yet wired/i,
  /\bmethyl-gateway\b/,
];

for (const file of walkFiles(join(root, "sites/www/src"))) {
  const text = readFileSync(file, "utf8");
  for (const pattern of forbidden) {
    if (pattern.test(text)) {
      errors.push(`Stale phrase ${pattern} found in ${file}`);
    }
  }
}

if (errors.length > 0) {
  console.error("Drift check failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(
  `Drift check passed (workflows=${WORKFLOW_COUNT}, appActions=${GENERATED_MANIFEST.goliathappActionCount}, omicsActions=${GENERATED_MANIFEST.goliathomicsActionCount}).`,
);
