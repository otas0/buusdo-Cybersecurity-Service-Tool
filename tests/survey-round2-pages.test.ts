import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { COPY } from "../survey-pages/copy.mjs";
import {
  ACH_IDS,
  buildRecord,
  missingFields,
  parseCsv,
  sawWarning,
  tally,
  toCsv
} from "../survey-pages/survey-model.mjs";

const root = process.cwd();

test("Round-2 copy asks concrete Halt chrome, plus optional improve, in EN / pt-PT / zh", () => {
  for (const lang of ["en", "pt-PT", "zh"] as const) {
    const copy = COPY[lang];
    assert.ok(copy.title.trim());
    assert.ok(copy.part1 && copy.part2 && copy.part3);
    assert.ok(copy.kicker.trim());
    assert.match(copy.kicker, /Round 2|2\.ª|第二轮/);
    assert.ok(copy.tickOne.trim());
    assert.match(copy.tickOne, /question|pergunta|题/i);
    assert.match(copy.lede, /anonymous|anónim|匿名/i);
    assert.match(copy.requiredHint, /question|pergunta|题/);
    assert.doesNotMatch(copy.requiredHint, /每一项必填/);
    assert.ok(copy.achIntro.trim());
    assert.equal(Object.keys(copy.ach).length, ACH_IDS.length);
    for (const id of ACH_IDS) {
      assert.ok(copy.ach[id]?.trim(), `${lang} missing ${id}`);
      assert.notEqual(copy.ach[id], copy.achIntro);
    }
    assert.match(copy.improveLabel, /improve|melhorar|改进/);
    assert.match(copy.improveOptional, /optional|opcional|选填/i);
    assert.ok(copy.themeLight && copy.themeDark);
    assert.equal(copy.improveLabel.includes("@"), false);
  }
  assert.equal(COPY.zh.improveLabel, "还有什么我们可以改进的？");
  assert.match(COPY.en.ach.steps, /What to do next — step by step/);
  assert.match(COPY.en.ach.report, /Report this website/);
  assert.match(COPY.en.ach.timing, /check 123ms/);
  assert.match(COPY.en.findLegend, /Check a website/);
  assert.match(COPY["pt-PT"].ach.report, /Denunciar este site/);
  assert.match(COPY["pt-PT"].findLegend, /Verificar um site/);
  assert.match(COPY.zh.ach.report, /举报此网站/);
  assert.match(COPY.zh.findLegend, /检查网站/);
});

test("Round-2 page mirrors Round-1 form shape and product brand URL", () => {
  const html = readFileSync(join(root, "survey-pages/index.html"), "utf8");
  assert.match(html, /data-testid="survey-round2"/);
  assert.match(html, /data-testid="survey-part1"/);
  assert.match(html, /data-testid="survey-part2"/);
  assert.match(html, /data-testid="survey-part3"/);
  assert.match(html, /data-testid="survey-kicker"/);
  assert.match(html, /data-testid="survey-improve"/);
  assert.match(html, /data-testid="survey-theme"/);
  assert.match(html, /data-testid="survey-lang"/);
  assert.match(html, /data-testid="survey-thanks-cta"/);
  assert.match(html, /name="improve"/);
  assert.match(html, /buusdocst\.mtsu\.workers\.dev/);
  assert.match(html, /assets\/favicon\.svg\?v=/);
  assert.doesNotMatch(html, /type="email"|name="email"/i);
  assert.doesNotMatch(html, /survey-export|survey-download|survey-copy/i);
  const css = readFileSync(join(root, "survey-pages/styles.css"), "utf8");
  assert.match(css, /\.tick\b/);
  assert.match(css, /\[data-theme="light"\] \.choices \.tick/);
  assert.match(css, /legend[\s\S]*font-weight:\s*700/);
  assert.match(css, /\.brand-logo[\s\S]*max-height:\s*48px/);
  assert.match(css, /@media \(max-width: 640px\)[\s\S]*max-height:\s*40px/);
  const js = readFileSync(join(root, "survey-pages/survey.js"), "utf8");
  assert.match(js, /fetch\(/);
  assert.match(js, /SUBMIT_URL/);
  assert.match(js, /className = "tick"/);
  assert.match(js, /focusMissingQuestion/);
  assert.match(js, /question-miss/);
  assert.match(js, /buusdocst-survey-r2-theme/);
  assert.doesNotMatch(js, /toCsv|Download CSV|localStorage\.getItem\("buusdocst-survey-r2-v1"\)/);
  const config = readFileSync(join(root, "survey-pages/config.mjs"), "utf8");
  assert.match(config, /buusdocst-survey-r2.*workers\.dev/);
  const favSurvey = readFileSync(join(root, "survey-pages/assets/favicon.svg"), "utf8");
  const favPublic = readFileSync(join(root, "public/favicon.svg"), "utf8");
  assert.equal(favSurvey, favPublic);
  const sync = readFileSync(join(root, "scripts/sync-brand-web-assets.mjs"), "utf8");
  assert.match(sync, /survey-pages\/assets/);
  assert.match(sync, /fromPlate = process\.argv\.includes\("--from-plate"\)/);
  assert.match(sync, /explicit flags only/);
  const extract = readFileSync(join(root, "scripts/extract-wordmark-plate.mjs"), "utf8");
  assert.match(extract, /Does \*\*not\*\* touch favicon/);
  assert.doesNotMatch(extract, /writeFileSync\([^\n]*favicon/);
  const tally = readFileSync(join(root, "scripts/survey-round2-tally.mjs"), "utf8");
  assert.match(tally, /Part 1: About You/);
  assert.match(tally, /Part 2: What You Saw/);
  assert.match(tally, /Part 3: Feedback/);
  const docs = readFileSync(join(root, "docs/SURVEY_ROUND2.md"), "utf8");
  assert.match(docs, /\?v=` \| When/);
  assert.match(docs, /plate1/);
  assert.match(docs, /n ≥ 20/);
  assert.match(docs, /exhibit/);
});

test("China notice and privacy stay free of the Round-2 survey", () => {
  const privacy = readFileSync(join(root, "components/PrivacyPanel.tsx"), "utf8");
  assert.doesNotMatch(privacy, /survey-round2|\/survey\//i);
  const china = readFileSync(join(root, "china-pages/index.html"), "utf8");
  assert.doesNotMatch(china, /survey-round2|\/survey\//i);
  const workflow = readFileSync(join(root, ".github/workflows/pages-survey.yml"), "utf8");
  assert.match(workflow, /publish_dir: \.\/survey-pages/);
  assert.match(workflow, /publish_branch: gh-pages/);
  assert.doesNotMatch(workflow, /external_repository: otas0\/buusdocst/);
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
    tool_useful: "extremely",
    improve: ""
  });
  assert.deepEqual(missingFields(record), []);
  assert.equal(record.ach_steps, "not_seen");
  assert.equal(record.after_warning, "not_seen");
  assert.equal(record.improve, "");

  const incomplete = buildRecord({
    form_lang: "en",
    surface: "extension",
    sites_checked: "few",
    warning_kind: "halt",
    find_check: "mostly",
    tool_useful: "somewhat"
  });
  assert.ok(missingFields(incomplete).includes("ach_danger"));
  assert.ok(missingFields(incomplete).includes("after_warning"));
});

test("CSV round-trips quoted improve text and tallies concrete items", () => {
  const full = buildRecord(
    {
      form_lang: "pt-PT",
      surface: "desktop",
      sites_checked: "many",
      warning_kind: "both",
      after_warning: "left",
      find_check: "yes",
      tool_useful: "extremely",
      role: "teacher",
      improve: 'Passo a passo, "ainda", e uma linha\nnova',
      ach_danger: "yes",
      ach_ignore: "yes",
      ach_steps: "partly",
      ach_why: "yes",
      ach_report: "yes",
      ach_timing: "no",
      ach_no_wipe: "yes",
      ach_no_crowd: "partly",
      ach_no_av: "yes",
      ach_official: "yes",
      ach_looks_real: "yes"
    },
    { now: new Date("2026-11-29T00:00:00.000Z"), id: "r2-test" }
  );
  assert.deepEqual(missingFields(full), []);
  const parsed = parseCsv(toCsv([full]));
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].id, "r2-test");
  assert.equal(parsed[0].warning_kind, "both");
  assert.equal(parsed[0].ach_steps, "partly");
  assert.match(parsed[0].improve, /ainda/);
  const result = tally(parsed);
  assert.equal(result.n, 1);
  assert.equal(result.achievements.steps.partly, 1);
  assert.equal(result.warning_kind.both, 1);
  assert.equal(result.sites_checked.many, 1);
  assert.equal(result.warning_kind_segments.both.n, 1);
  assert.equal(result.warning_kind_segments.both.achievements.steps.partly, 1);
  assert.equal(result.surface_segments.desktop.n, 1);
  assert.equal(result.surface_segments.desktop.warning_kind.both, 1);
});
