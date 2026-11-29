/**
 * Round-2 survey record, CSV, and tally.
 * The Pages form POSTs here-shaped JSON to the ingest Worker.
 */

export const ROUND = "2";

export const ACH_IDS = [
  "danger",
  "ignore",
  "steps",
  "why",
  "report",
  "timing",
  "no_wipe",
  "no_crowd",
  "no_av",
  "official",
  "looks_real"
];

export const CSV_COLUMNS = [
  "id",
  "created_at",
  "round",
  "form_lang",
  "surface",
  "sites_checked",
  "warning_kind",
  "role",
  "after_warning",
  "find_check",
  "tool_useful",
  ...ACH_IDS.map((id) => `ach_${id}`),
  "improve",
  "endpoint_source",
  "user_agent"
];

const SURFACES = new Set(["website", "extension", "desktop", "several"]);
const SITES = new Set(["none", "one", "few", "many"]);
const WARNING = new Set(["halt", "caution", "both", "none"]);
const FIND = new Set(["yes", "mostly", "no"]);
const USEFUL = new Set(["extremely", "somewhat", "not_really"]);
const ACH = new Set(["yes", "partly", "no", "not_seen"]);
const ROLES = new Set(["", "student", "teacher", "parent", "other"]);
const LANGS = new Set(["en", "pt-PT", "zh"]);

export function sawWarning(kind) {
  return kind === "halt" || kind === "caution" || kind === "both";
}

export function newId(now = Date.now()) {
  const rand = Math.random().toString(16).slice(2, 10);
  return `r2-${now.toString(16)}-${rand}`;
}

function req(value, allowed, label) {
  if (!allowed.has(value)) {
    return label;
  }
  return "";
}

/**
 * @param {Record<string, string>} input
 * @param {{ now?: Date, id?: string }} [opts]
 */
export function buildRecord(input, opts = {}) {
  const warning =
    input.warning_kind === "halt" ||
    input.warning_kind === "caution" ||
    input.warning_kind === "both" ||
    input.warning_kind === "none"
      ? input.warning_kind
      : "";
  const seen = sawWarning(warning);
  const ach = {};
  for (const id of ACH_IDS) {
    ach[id] = seen ? String(input[`ach_${id}`] || "") : "not_seen";
  }
  const improve = String(input.improve || "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, 800);
  const now = opts.now instanceof Date ? opts.now : new Date();
  return {
    id: opts.id || newId(now.getTime()),
    created_at: now.toISOString(),
    round: ROUND,
    form_lang: LANGS.has(input.form_lang) ? input.form_lang : "en",
    surface: String(input.surface || ""),
    sites_checked: String(input.sites_checked || ""),
    warning_kind: warning,
    role: ROLES.has(input.role || "") ? String(input.role || "") : "",
    after_warning: seen ? String(input.after_warning || "") : "not_seen",
    find_check: String(input.find_check || ""),
    tool_useful: String(input.tool_useful || ""),
    ...Object.fromEntries(ACH_IDS.map((id) => [`ach_${id}`, ach[id]])),
    improve,
    endpoint_source: String(input.endpoint_source || ""),
    user_agent: String(input.user_agent || "")
  };
}

/** @param {ReturnType<typeof buildRecord>} record */
export function missingFields(record) {
  const missing = [];
  for (const item of [
    req(record.surface, SURFACES, "surface"),
    req(record.sites_checked, SITES, "sites_checked"),
    req(record.warning_kind, WARNING, "warning_kind"),
    req(record.find_check, FIND, "find_check"),
    req(record.tool_useful, USEFUL, "tool_useful")
  ]) {
    if (item) missing.push(item);
  }
  if (sawWarning(record.warning_kind)) {
    if (!["left", "reported", "continued"].includes(record.after_warning)) {
      missing.push("after_warning");
    }
    for (const id of ACH_IDS) {
      const key = `ach_${id}`;
      if (!ACH.has(record[key]) || record[key] === "not_seen") missing.push(key);
    }
  }
  return missing;
}

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  if (/[",\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

/** @param {Array<Record<string, string>>} rows */
export function toCsv(rows) {
  const lines = [CSV_COLUMNS.join(",")];
  for (const row of rows) {
    lines.push(CSV_COLUMNS.map((col) => csvEscape(row[col])).join(","));
  }
  return `${lines.join("\n")}\n`;
}

export function parseCsv(text) {
  const rows = [];
  let headers = null;
  let field = "";
  let row = [];
  let inQuotes = false;
  const flushField = () => {
    row.push(field);
    field = "";
  };
  const flushRow = () => {
    if (row.length === 1 && row[0] === "" && field === "") {
      row = [];
      return;
    }
    flushField();
    if (row.every((cell) => cell === "")) {
      row = [];
      return;
    }
    if (!headers) {
      headers = row;
    } else if (row[0] !== "id" || row[1] !== "created_at") {
      const obj = {};
      headers.forEach((key, i) => {
        obj[key] = row[i] ?? "";
      });
      rows.push(obj);
    }
    row = [];
  };
  const src = String(text || "").replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      flushField();
    } else if (ch === "\n") {
      flushRow();
    } else if (ch !== "\r") {
      field += ch;
    }
  }
  if (field.length || row.length) flushRow();
  return rows;
}

function countBy(rows, key) {
  const counts = {};
  for (const row of rows) {
    const value = row[key] || "(blank)";
    counts[value] = (counts[value] || 0) + 1;
  }
  return counts;
}

/** @param {Array<Record<string, string>>} rows @param {string} key */
export function segmentBy(rows, key) {
  const groups = {};
  for (const row of rows) {
    const value = row[key] || "(blank)";
    if (!groups[value]) groups[value] = [];
    groups[value].push(row);
  }
  return groups;
}

/** @param {Array<Record<string, string>>} rows */
export function tally(rows) {
  const improvements = rows
    .map((row) => (row.improve || "").trim())
    .filter(Boolean);
  const achievements = {};
  for (const id of ACH_IDS) {
    achievements[id] = countBy(rows, `ach_${id}`);
  }
  const warning_kind_segments = {};
  for (const [kind, subset] of Object.entries(segmentBy(rows, "warning_kind"))) {
    const ach = {};
    for (const id of ACH_IDS) ach[id] = countBy(subset, `ach_${id}`);
    warning_kind_segments[kind] = {
      n: subset.length,
      after_warning: countBy(subset, "after_warning"),
      find_check: countBy(subset, "find_check"),
      tool_useful: countBy(subset, "tool_useful"),
      achievements: ach
    };
  }
  const surface_segments = {};
  for (const [surface, subset] of Object.entries(segmentBy(rows, "surface"))) {
    const ach = {};
    for (const id of ACH_IDS) ach[id] = countBy(subset, `ach_${id}`);
    surface_segments[surface] = {
      n: subset.length,
      warning_kind: countBy(subset, "warning_kind"),
      find_check: countBy(subset, "find_check"),
      tool_useful: countBy(subset, "tool_useful"),
      achievements: ach
    };
  }
  return {
    n: rows.length,
    surface: countBy(rows, "surface"),
    sites_checked: countBy(rows, "sites_checked"),
    warning_kind: countBy(rows, "warning_kind"),
    after_warning: countBy(rows, "after_warning"),
    find_check: countBy(rows, "find_check"),
    tool_useful: countBy(rows, "tool_useful"),
    role: countBy(rows, "role"),
    form_lang: countBy(rows, "form_lang"),
    achievements,
    improvements,
    warning_kind_segments,
    surface_segments
  };
}
