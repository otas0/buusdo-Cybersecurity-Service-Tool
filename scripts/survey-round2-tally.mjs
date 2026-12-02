#!/usr/bin/env node
/**
 * Tally a Round-2 CSV from the ingest Worker export.
 *
 *   npm run survey:round2-tally -- path/to/survey-round2.csv
 *
 * Prints Part 1 / 2 / 3 groups, then by warning_kind and surface.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseCsv, tally } from "../survey-cloudflare/survey-model.mjs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/survey-round2-tally.mjs path/to/survey-round2.csv");
  process.exit(1);
}

const rows = parseCsv(readFileSync(resolve(file), "utf8"));
const result = tally(rows);

function printCounts(title, counts, indent = "") {
  console.log(`\n${indent}## ${title}`);
  const entries = Object.entries(counts || {}).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    console.log(`${indent}  (none)`);
    return;
  }
  for (const [key, n] of entries) {
    console.log(`${indent}  ${String(n).padStart(3, " ")}  ${key}`);
  }
}

function printSegment(label, segment) {
  console.log(`\n### ${label} (n=${segment.n})`);
  printCounts("after a warning", segment.after_warning, "  ");
  printCounts("could find check", segment.find_check, "  ");
  printCounts("trust help", segment.trust_help, "  ");
  printCounts("top pain", segment.top_pain, "  ");
  printCounts("next build", segment.next_build, "  ");
  printCounts("useful now", segment.tool_useful, "  ");
  if (segment.warning_kind) printCounts("warning kind", segment.warning_kind, "  ");
  for (const [id, counts] of Object.entries(segment.achievements || {})) {
    printCounts(`Round-1 chrome · ${id}`, counts, "  ");
  }
}

console.log(`Round 2 responses: ${result.n}`);

console.log("\n# Part 1: How you use it");
printCounts("role (optional)", result.role);
printCounts("surface (prioritise)", result.surface);
printCounts("sites checked", result.sites_checked);
printCounts("form language", result.form_lang);

console.log("\n# Part 2: Round-1 Halt goals");
printCounts("warning kind", result.warning_kind);
printCounts("after a warning", result.after_warning);
printCounts("could find check", result.find_check);
for (const [id, counts] of Object.entries(result.achievements)) {
  printCounts(`Round-1 chrome · ${id}`, counts);
}

console.log("\n# Part 3: What to build next");
printCounts("trust help", result.trust_help);
printCounts("top pain", result.top_pain);
printCounts("next build", result.next_build);
printCounts("useful now", result.tool_useful);
console.log("\n## what else can we improve");
if (!result.improvements.length) {
  console.log("  (none)");
} else {
  for (const line of result.improvements) {
    console.log(`- ${line.replace(/\n/g, " / ")}`);
  }
}

console.log("\n# By warning_kind");
for (const [kind, segment] of Object.entries(result.warning_kind_segments || {})) {
  printSegment(`warning_kind=${kind}`, segment);
}

console.log("\n# By surface");
for (const [surface, segment] of Object.entries(result.surface_segments || {})) {
  printSegment(`surface=${surface}`, segment);
}
