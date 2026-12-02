import { SUBMIT_URL } from "./config.mjs";
import { COPY, PRODUCT_URL } from "./copy.mjs";
import { buildRecord, missingFields, sawWarning } from "./survey-model.mjs";

const LANG_KEY = "buusdocst-survey-r2-lang";
const THEME_KEY = "buusdocst-survey-r2-theme";

const form = document.querySelector("#survey-form");
const thanks = document.querySelector("#thanks");
const achBlock = document.querySelector("#ach-block");
const afterBlock = document.querySelector("#after-block");
const errorEl = document.querySelector("#form-error");
const submitBtn = document.querySelector('[data-testid="survey-submit"]');
const themeBtn = document.querySelector("#theme-toggle");
const wordmark = document.querySelector("img[data-brand-wordmark]");

let lang = "en";
let sending = false;

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Preferences are optional; the survey must still work without storage. */
  }
}

function readTheme() {
  const v = storageGet(THEME_KEY);
  if (v === "light" || v === "dark") return v;
  return "dark";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  storageSet(THEME_KEY, theme);
  const dark = wordmark?.getAttribute("data-src-dark") || "./assets/buusdo-wordmark.svg";
  const light =
    wordmark?.getAttribute("data-src-light") || "./assets/buusdo-wordmark-on-light.svg";
  if (wordmark) wordmark.setAttribute("src", theme === "light" ? light : dark);
  const copy = COPY[lang];
  const next = theme === "dark" ? copy.themeLight : copy.themeDark;
  themeBtn.textContent = next;
  themeBtn.setAttribute("aria-label", `${copy.themeLabel}: ${next}`);
  themeBtn.setAttribute("title", `${copy.themeLabel} — ${next}`);
  themeBtn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
}

function choice(name, value, label) {
  const id = `${name}-${value}`;
  const wrap = document.createElement("label");
  wrap.htmlFor = id;
  const input = document.createElement("input");
  input.type = "radio";
  input.name = name;
  input.id = id;
  input.value = value;
  const tick = document.createElement("span");
  tick.className = "tick";
  tick.setAttribute("aria-hidden", "true");
  const text = document.createElement("span");
  text.className = "choice-text";
  text.textContent = label;
  wrap.append(input, tick, text);
  return wrap;
}

function fillChoices(container, name, entries) {
  container.replaceChildren();
  for (const [value, label] of entries) {
    container.append(choice(name, value, label));
  }
}

function paintAch(copy) {
  const host = document.querySelector("#ach-rows");
  host.replaceChildren();
  for (const [id, prompt] of Object.entries(copy.ach)) {
    const row = document.createElement("div");
    row.className = "ach-row";
    row.dataset.testid = `survey-ach-${id}`;
    const text = document.createElement("p");
    text.textContent = prompt;
    const choices = document.createElement("div");
    choices.className = "choices";
    for (const [value, label] of Object.entries(copy.achScale)) {
      choices.append(choice(`ach_${id}`, value, label));
    }
    row.append(text, choices);
    host.append(row);
  }
}

function applyCopy() {
  const copy = COPY[lang];
  document.documentElement.lang = copy.htmlLang;
  document.title = copy.pageTitle;
  document.querySelector("[data-testid='survey-lang']")?.setAttribute("aria-label", copy.langLabel);
  for (const el of document.querySelectorAll("[data-i]")) {
    const key = el.getAttribute("data-i");
    if (typeof copy[key] === "string") el.textContent = copy[key];
  }
  document.querySelector("#improve").placeholder = copy.improvePlaceholder;
  document.querySelector("#again").textContent = copy.again;
  for (const button of document.querySelectorAll(".lang-switch button")) {
    if (button.dataset.lang === lang) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
  fillChoices(document.querySelector("#role-choices"), "role", Object.entries(copy.role));
  fillChoices(document.querySelector("#surface-choices"), "surface", Object.entries(copy.surface));
  fillChoices(document.querySelector("#sites-choices"), "sites_checked", Object.entries(copy.sites));
  fillChoices(document.querySelector("#warning-choices"), "warning_kind", Object.entries(copy.warning));
  fillChoices(document.querySelector("#after-choices"), "after_warning", Object.entries(copy.after));
  fillChoices(document.querySelector("#find-choices"), "find_check", Object.entries(copy.find));
  fillChoices(document.querySelector("#trust-choices"), "trust_help", Object.entries(copy.trust));
  fillChoices(document.querySelector("#pain-choices"), "top_pain", Object.entries(copy.pain));
  fillChoices(document.querySelector("#next-choices"), "next_build", Object.entries(copy.next));
  fillChoices(document.querySelector("#useful-choices"), "tool_useful", Object.entries(copy.useful));
  paintAch(copy);
  applyTheme(readTheme());
}

function readForm() {
  const data = new FormData(form);
  const input = { form_lang: lang, improve: data.get("improve") || "" };
  for (const key of [
    "surface",
    "sites_checked",
    "warning_kind",
    "after_warning",
    "find_check",
    "trust_help",
    "top_pain",
    "next_build",
    "tool_useful",
    "role"
  ]) {
    input[key] = String(data.get(key) || "");
  }
  for (const el of form.querySelectorAll('input[name^="ach_"]')) {
    if (el.checked) input[el.name] = el.value;
  }
  return input;
}

function syncWarningBlocks() {
  const kind = form.querySelector('input[name="warning_kind"]:checked')?.value;
  const show = sawWarning(kind);
  achBlock.hidden = !show;
  afterBlock.hidden = !show;
}

function setLang(next) {
  if (!COPY[next]) return;
  lang = next;
  storageSet(LANG_KEY, next);
  const previous = readForm();
  applyCopy();
  for (const [key, value] of Object.entries(previous)) {
    if (!value || key === "form_lang" || key === "improve") continue;
    const input = form.querySelector(`input[name="${CSS.escape(key)}"][value="${CSS.escape(value)}"]`);
    if (input) input.checked = true;
  }
  document.querySelector("#improve").value = previous.improve || "";
  syncWarningBlocks();
}

function showError(message) {
  errorEl.hidden = false;
  errorEl.textContent = message;
}

function clearQuestionMiss() {
  for (const el of form.querySelectorAll(".question-miss")) {
    el.classList.remove("question-miss");
  }
}

/** Scroll to the question block (fieldset / ach-row), not an option control. */
function focusMissingQuestion(fieldName) {
  clearQuestionMiss();
  let host = null;
  if (fieldName.startsWith("ach_")) {
    const id = fieldName.slice(4);
    host = form.querySelector(`[data-testid="survey-ach-${CSS.escape(id)}"]`);
  } else {
    const map = {
      surface: "survey-surface",
      sites_checked: "survey-sites",
      warning_kind: "survey-warning",
      after_warning: "survey-after",
      find_check: "survey-find",
      trust_help: "survey-trust",
      top_pain: "survey-pain",
      next_build: "survey-next",
      tool_useful: "survey-useful",
      role: "survey-role"
    };
    const testId = map[fieldName];
    if (testId) host = form.querySelector(`[data-testid="${testId}"]`);
  }
  if (!host) {
    const input = form.querySelector(`[name="${CSS.escape(fieldName)}"]`);
    host = input?.closest("fieldset, .ach-row") || input;
  }
  if (!host) return;
  host.classList.add("question-miss");
  const legend = host.querySelector("legend, p");
  if (legend && typeof legend.focus === "function") {
    if (!legend.hasAttribute("tabindex")) legend.setAttribute("tabindex", "-1");
    legend.focus({ preventScroll: true });
  }
  host.scrollIntoView({ behavior: "smooth", block: "center" });
}

function setIntroHidden(hidden) {
  for (const sel of [".kicker", ".lede", ".privacy", ".title"]) {
    const el = document.querySelector(sel);
    if (el) el.hidden = hidden;
  }
}

form.addEventListener("change", (event) => {
  if (event.target?.name === "warning_kind") syncWarningBlocks();
  const miss = event.target?.closest?.(".question-miss");
  if (miss) miss.classList.remove("question-miss");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (sending) return;
  const record = buildRecord(readForm());
  const missing = missingFields(record);
  if (missing.length) {
    showError(COPY[lang].requiredHint);
    focusMissingQuestion(missing[0]);
    return;
  }
  clearQuestionMiss();
  errorEl.hidden = true;
  sending = true;
  submitBtn.disabled = true;
  submitBtn.textContent = COPY[lang].submitting;
  try {
    const res = await fetch(SUBMIT_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(record)
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok || !payload.ok) {
      throw new Error(payload.error || `http_${res.status}`);
    }
    form.hidden = true;
    thanks.hidden = false;
    setIntroHidden(true);
    thanks.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown_error";
    showError(`${COPY[lang].sendFail} (${reason})`);
  } finally {
    sending = false;
    submitBtn.disabled = false;
    submitBtn.textContent = COPY[lang].submit;
  }
});

document.querySelector("#again").addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  thanks.hidden = true;
  setIntroHidden(false);
  syncWarningBlocks();
  form.scrollIntoView({ behavior: "smooth", block: "start" });
});

themeBtn.addEventListener("click", () => {
  applyTheme(readTheme() === "dark" ? "light" : "dark");
});

for (const button of document.querySelectorAll(".lang-switch button")) {
  button.addEventListener("click", () => setLang(button.dataset.lang));
}

// Keep product URL constant (not localized).
for (const a of document.querySelectorAll(
  '[data-testid="survey-product-link"], [data-testid="survey-product-url"], [data-testid="survey-thanks-product-url"]'
)) {
  a.setAttribute("href", PRODUCT_URL);
  if (
    a.dataset.testid === "survey-product-url" ||
    a.dataset.testid === "survey-thanks-product-url"
  ) {
    a.textContent = PRODUCT_URL;
  }
}

const stored = storageGet(LANG_KEY);
const nav = (navigator.language || "").toLowerCase();
const initial =
  stored && COPY[stored] ? stored : nav.startsWith("zh") ? "zh" : nav.startsWith("pt") ? "pt-PT" : "en";
setLang(initial);
