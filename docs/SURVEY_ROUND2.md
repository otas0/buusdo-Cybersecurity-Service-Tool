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

Tally prints overall counts, then **by `warning_kind`** and **by `surface`**.

Ingest rate limit: 8 POSTs per client IP per hour (429 + `Retry-After`).

### Timing surfaces (Round-2 `ach_timing`)

| Surface | Shows `check NNNms`? |
|---------|----------------------|
| Website Halt result | Yes (`halt-timing-chip`) |
| Desktop website-check Halt | Yes (`halt-timing-chip`) when `/api/check` returns `totalMs` |
| Extension phishing toast | Only if `SHIELD_TOAST` includes `totalMs` (pattern blocks often omit it) |

Do **not** shorten Halt next-steps or home CTAs until tally shows `ach_steps` / `find_check` mostly `partly` / `no`.

## Deploy

- Form: push `survey-pages/**` to `main` (workflow `Pages Survey Round 2`) or publish `gh-pages` from `survey-pages/`.
- Ingest: `npx wrangler deploy --config survey-ingest/wrangler.jsonc`

Do **not** link this form from China notice (`otas0/buusdocst`) or product privacy.
