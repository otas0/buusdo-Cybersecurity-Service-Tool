import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { COPY } from "../survey-cloudflare/site/copy.mjs";
import {
  ACH_IDS,
  buildRecord,
  missingFields,
  parseCsv,
  sawWarning,
  tally,
  toCsv
} from "../survey-cloudflare/survey-model.mjs";

const root = process.cwd();

test("Round-2 copy checks Round-1 Halt goals and steers next build", () => {
  assert.deepEqual(ACH_IDS, ["danger", "steps", "why", "report", "timing", "honest"]);
  for (const lang of ["en", "pt-PT", "zh"] as const) {
    const copy = COPY[lang];
    assert.ok(copy.title.trim());
    assert.ok(copy.part1 && copy.part2 && copy.part3);
    assert.match(copy.part2, /Round-1|1\.ª|第一轮/);
    assert.match(copy.part3, /build next|construir a seguir|下一步/);
    assert.ok(copy.kicker.trim());
    assert.match(copy.kicker, /Round 2|2\.ª|第二轮/);
    assert.match(copy.lede, /anonymous|anónim|匿名/i);
    assert.ok(copy.trust && copy.pain && copy.next);
    assert.equal(Object.keys(copy.ach).length, ACH_IDS.length);
    for (const id of ACH_IDS) {
      assert.ok(copy.ach[id]?.trim(), `${lang} missing ${id}`);
    }
    assert.ok(copy.themeLight && copy.themeDark);
  }
  assert.match(COPY.en.ach.report, /Report this website/);
  assert.match(COPY.en.ach.timing, /check 123ms/);
  assert.match(COPY.en.findLegend, /Check a website/);
  assert.match(COPY.en.nextLegend, /fix only one thing/);
  assert.match(COPY.en.painLegend, /Biggest friction/);
  assert.match(COPY["pt-PT"].ach.report, /Denunciar este site/);
  assert.match(COPY.zh.ach.report, /举报此网站/);
  assert.match(COPY.zh.nextLegend, /只改一件事/);
});

test("Round-2 page has Part fields for trust / pain / next build", () => {
  const html = readFileSync(join(root, "survey-cloudflare/site/index.html"), "utf8");
  assert.match(html, /data-testid="survey-round2"/);
  assert.match(html, /data-testid="survey-part1"/);
  assert.match(html, /data-testid="survey-part2"/);
  assert.match(html, /data-testid="survey-part3"/);
  assert.match(html, /data-testid="survey-trust"/);
  assert.match(html, /data-testid="survey-pain"/);
  assert.match(html, /data-testid="survey-next"/);
  assert.match(html, /data-testid="survey-improve"/);
  assert.match(html, /buusdocst\.mtsu\.workers\.dev/);
  assert.doesNotMatch(html, /type="email"|name="email"|rel="icon"/i);
  const js = readFileSync(join(root, "survey-cloudflare/site/survey.js"), "utf8");
  assert.match(js, /trust_help/);
  assert.match(js, /top_pain/);
  assert.match(js, /next_build/);
  assert.match(js, /focusMissingQuestion/);
  const tallySrc = readFileSync(join(root, "scripts/survey-round2-tally.mjs"), "utf8");
  assert.match(tallySrc, /Part 1: How you use it/);
  assert.match(tallySrc, /Part 2: Round-1 Halt goals/);
  assert.match(tallySrc, /Part 3: What to build next/);
  assert.match(tallySrc, /next build/);
});

test("China notice and privacy stay free of the Round-2 survey", () => {
  const privacy = readFileSync(join(root, "components/PrivacyPanel.tsx"), "utf8");
  assert.doesNotMatch(privacy, /survey-round2|\/survey\//i);
  const china = readFileSync(join(root, "china-pages/index.html"), "utf8");
  assert.doesNotMatch(china, /survey-round2|\/survey\//i);
  const workflow = readFileSync(join(root, ".github/workflows/pages-survey.yml"), "utf8");
  assert.match(workflow, /publish_dir: \.\/survey-pages/);
  assert.match(workflow, /publish_branch: gh-pages/);
});

test("GitHub Pages is only a connectivity fallback and has no favicon", () => {
  const html = readFileSync(join(root, "survey-pages/index.html"), "utf8");
  assert.doesNotMatch(html, /<form|survey\.js|data-testid="survey-/i);
  assert.doesNotMatch(html, /rel="icon"/i);
  assert.match(html, /location\.replace\(survey\)/);
  assert.match(html, /VPS/);
  assert.match(html, /VPN/);
  assert.match(html, /buusdo-survey-round2\.mtsu\.workers\.dev/);
});

test("No warning skips Round-1 items; improve stays optional", () => {
  assert.equal(sawWarning("none"), false);
  assert.equal(sawWarning("halt"), true);
  const record = buildRecord({
    form_lang: "zh",
    surface: "website",
    sites_checked: "one",
    warning_kind: "none",
    find_check: "yes",
    trust_help: "no_warning",
    top_pain: "hard_start",
    next_build: "home_check",
    tool_useful: "extremely",
    improve: ""
  });
  assert.deepEqual(missingFields(record), []);
  assert.equal(record.ach_steps, "not_seen");
  assert.equal(record.ach_honest, "not_seen");
  assert.equal(record.after_warning, "not_seen");

  const incomplete = buildRecord({
    form_lang: "en",
    surface: "extension",
    sites_checked: "few",
    warning_kind: "halt",
    find_check: "mostly",
    trust_help: "no_unclear",
    top_pain: "no_timing",
    next_build: "show_timing",
    tool_useful: "somewhat"
  });
  assert.ok(missingFields(incomplete).includes("ach_danger"));
  assert.ok(missingFields(incomplete).includes("after_warning"));
});

test("CSV round-trips and tallies next_build / Round-1 chrome", () => {
  const full = buildRecord(
    {
      form_lang: "pt-PT",
      surface: "desktop",
      sites_checked: "many",
      warning_kind: "both",
      after_warning: "left",
      find_check: "yes",
      trust_help: "yes_left",
      top_pain: "steps_long",
      next_build: "shorten_steps",
      tool_useful: "extremely",
      role: "teacher",
      improve: 'Passo a passo, "ainda", e uma linha\nnova',
      ach_danger: "yes",
      ach_steps: "partly",
      ach_why: "yes",
      ach_report: "yes",
      ach_timing: "no",
      ach_honest: "yes"
    },
    { now: new Date("2026-11-29T00:00:00.000Z"), id: "r2-test" }
  );
  assert.deepEqual(missingFields(full), []);
  const parsed = parseCsv(toCsv([full]));
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].id, "r2-test");
  assert.equal(parsed[0].next_build, "shorten_steps");
  assert.equal(parsed[0].ach_steps, "partly");
  assert.equal(parsed[0].ach_honest, "yes");
  assert.match(parsed[0].improve, /ainda/);
  const result = tally(parsed);
  assert.equal(result.n, 1);
  assert.equal(result.achievements.steps.partly, 1);
  assert.equal(result.next_build.shorten_steps, 1);
  assert.equal(result.top_pain.steps_long, 1);
  assert.equal(result.surface_segments.desktop.next_build.shorten_steps, 1);
});
