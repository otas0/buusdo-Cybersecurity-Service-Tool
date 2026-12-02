#!/usr/bin/env node
/**
 * Download Round-2 CSV from the ingest Worker.
 *
 * Reads SURVEY_EXPORT_KEY from the environment or from .env.local (gitignored).
 *
 *   SURVEY_EXPORT_KEY=… npm run survey:round2-export
 *   npm run survey:round2-export -- ./survey-round2.csv
 *
 * Configure the same SURVEY_EXPORT_KEY in the Worker secret and local .env.local.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const DEFAULT_URL = "https://buusdocst-survey-r2.mtsu.workers.dev/export";
const outPath = resolve(process.argv[2] || "survey-round2.csv");
const exportUrl = (process.env.SURVEY_ROUND2_EXPORT_URL || DEFAULT_URL).trim();

function loadKey() {
  if (process.env.SURVEY_EXPORT_KEY?.trim()) return process.env.SURVEY_EXPORT_KEY.trim();
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return "";
  const text = readFileSync(envPath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*SURVEY_EXPORT_KEY\s*=\s*(.*)\s*$/);
    if (!m) continue;
    let value = m[1].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    return value;
  }
  return "";
}

const key = loadKey();
if (!key) {
  console.error(
    "Missing SURVEY_EXPORT_KEY. Set it in the environment or in .env.local, then:\n  npm run survey:round2-export"
  );
  process.exit(1);
}

const res = await fetch(exportUrl, {
  headers: { "x-survey-export-key": key }
});
if (!res.ok) {
  console.error(`Export failed: HTTP ${res.status}`);
  process.exit(1);
}
const csv = await res.text();
writeFileSync(outPath, csv, "utf8");
const rows = csv.trim().split(/\n/).length - 1;
console.log(`Wrote ${outPath} (${Math.max(0, rows)} data rows)`);
