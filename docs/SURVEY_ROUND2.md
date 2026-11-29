# Round-2 survey (online)

**Public form (GitHub Pages):** https://otas0.github.io/buusdo-Cybersecurity-Service-Tool/

**Product site (same brand / favicon):** https://buusdocst.mtsu.workers.dev

**Ingest Worker:** https://buusdocst-survey-r2.mtsu.workers.dev  
Source: `survey-pages/` (form) + `survey-ingest/` (KV store).

## Form shape (mirrors Round-1 paper)

- One language on screen (中文 / EN / pt) — not trilingual lines.
- Parts: About You → What You Saw → Feedback.
- Tick-one radios; anonymous opening; optional free-text at the end.
- Favicon + wordmark match `public/` (same as the product Worker site).
- Role stays **optional** (operations choice; not required to submit).
- Default theme is **dark**, same as https://buusdocst.mtsu.workers.dev. Light is an opt-in toggle (`localStorage` key `buusdocst-survey-r2-theme`).

## Favicon / brand sync

- `npm run sync:brand-web` copies `public/favicon.svg` and wordmarks into `survey-pages/assets/`.
- Designer lockup plate: soft white-matte extract (keeps AA fringe) via `npm run sync:brand-web:plate` from `shared/brand/source/buusdo-wordmark-light-plate.png`.
- After a favicon or wordmark change, bump the query on the asset URL in `survey-pages/index.html` (`?v=…`) so GitHub Pages clients drop the cache.
- Do **not** invent a third mark — only the official Halt favicon + wordmark.

## What it asks

People already using the tool:

1. Role (optional) and which surface they used most.
2. About how many sites they checked.
3. Whether they saw Halt, caution, both, or none.
4. If they saw a warning: concrete yes / partly / no on Halt chrome (danger level, ignore risk, next steps, why flagged, report, timing, honest limits, official verify, looks-real).
5. What they did after the last warning.
6. Whether they could find where to start a check.
7. How useful it is for deciding trust.
8. Optional: “What else can we improve?”

No name, no email. Dark / light theme on the form.

## Collect answers

```bash
# Set or rotate the export secret (once per operator machine)
npx wrangler secret put SURVEY_EXPORT_KEY --config survey-ingest/wrangler.jsonc

# Put the same value in gitignored .env.local:
#   SURVEY_EXPORT_KEY=…
npm run survey:round2-export -- survey-round2.csv
npm run survey:round2-tally -- survey-round2.csv
```

Tally prints **Part 1 / 2 / 3** question groups (paper order), then **by `warning_kind`** and **by `surface`**.

Ingest rate limit: 8 POSTs per client IP per hour (429 + `Retry-After`).

### Timing surfaces (Round-2 `ach_timing`)

| Surface | Shows `check NNNms`? |
|---------|----------------------|
| Website Halt result | Yes (`halt-timing-chip`) |
| Desktop website-check Halt | Yes (`halt-timing-chip`) when `/api/check` returns `totalMs` |
| Extension phishing toast | Only if `SHIELD_TOAST` includes `totalMs` (pattern blocks often omit it) |

## Product copy gate

Do **not** change product Halt next-steps, home CTAs, or Halt strings until Round-2 tally shows a clear gap (e.g. `ach_steps` mostly `partly`, `find_check` mostly `no`, or a specific Halt line mostly `no`). Then change **only** the losing lines.

## Deploy

- Form: push `survey-pages/**` to `main` (workflow `Pages Survey Round 2`) or publish `gh-pages` from `survey-pages/`.
- Ingest: `npx wrangler deploy --config survey-ingest/wrangler.jsonc`

Do **not** link this form from China notice (`china-pages/` / `otas0/buusdocst`) or product `PrivacyPanel`.
