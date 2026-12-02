# Round-2 survey (online)

**Public form (GitHub Pages):** https://otas0.github.io/buusdo-Cybersecurity-Service-Tool/

**Product site (same brand / favicon):** https://buusdocst.mtsu.workers.dev

**Ingest Worker:** https://buusdocst-survey-r2.mtsu.workers.dev  
Source: `survey-cloudflare/site/` (form) + `survey-ingest/` (KV store). GitHub Pages (`survey-pages/`) is only a connectivity check and VPN/VPS fallback notice; it does not host the questionnaire.

## Form shape (mirrors Round-1 paper)

- One language on screen (中文 / EN / pt) — not trilingual lines.
- Parts: About You → What You Saw → Feedback.
- Tick-one radios; **question text is bold**; options stay regular weight.
- Anonymous opening; optional free-text at the end.
- Favicon + wordmark match `public/` (same as the product Worker site).
- Role stays **optional** (operations choice; not required to submit).
- Default theme is **dark**, same as https://buusdocst.mtsu.workers.dev. Light is an opt-in toggle (`localStorage` key `buusdocst-survey-r2-theme`).

## Brand / favicon / wordmark sync

### Priority (wordmark only)

| Order | How | Source |
|------:|-----|--------|
| 1 | `npm run extract:wordmark-plate` then `npm run sync:brand-web:plate` | Soft-matte from designer plate |
| 2 | `npm run sync:brand-web -- --force-paths` | `shared/brand/source/buusdo-wordmark-paths.svg` |
| 3 | `npm run sync:brand-web` (default) | `shared/brand/source/live/*` goldens if present + canonical |
| 4 | fallback | paths.svg, then light plate |

**`--from-plate` is opt-in only** — never the silent default. That stops the next plain `sync:brand-web` from wiping a deliberate live/ or paths ship.

### Favicon / mark / tray (never the plate)

- Favicon and mark stay **rear `#000000` + front `#ff4d00`** from the mark path in `sync-brand-web-assets.mjs`.
- `scripts/extract-wordmark-plate.mjs` **does not write** favicon, mark, or tray PNGs.
- Desktop tray icons: `desktop-app/assets/tray-icon.png` (+ template) rebuilt from the **mark SVG**, not the wordmark plate. After a mark change run full `sync:brand-web`; plate extract alone leaves tray as-is.

### Exhibit / OG (deferred)

- `public/exhibit/**` and whether `public/og.png` must track the new plate: **not decided yet** — leave booth/OG alone until product ops picks a lockup. `sync:brand-web` still rebuilds OG from the current wordmark+mark; exhibit files are never overwritten by sync.

### Survey Pages cache bump table

Bump the query on wordmark URLs in `survey-cloudflare/site/index.html` after asset changes. The survey intentionally has no favicon.

| `?v=` | When |
|-------|------|
| `plate1` | Soft-matte designer wordmark first ship (light/dark) |
| `r2-4` | Favicon aligned to `public/favicon.svg` |
| *(current)* | Survey favicon removed; the questionnaire is served only by Cloudflare Worker |

## What it asks

People already using the tool:

**Part 1 — usage:** role (optional), which surface to prioritise, how many hosts checked.

**Part 2 — Round-1 Halt goals landed?** warning kind; if they saw a warning: yes/partly/no on danger, next steps, why, report, timing, honest limits; what they did after; whether they can find “start a check”.

**Part 3 — what to build next:** did the result help leave/stay; biggest friction; single next fix (home CTA / Halt copy / shorten steps / timing / report / desktop / other); overall usefulness; optional free text.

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

## Product copy gate (Round-2 scores)

Do **not** change product Halt next-steps, home CTAs, or Halt strings until Round-2 tally shows a clear gap (recommended floor: **n ≥ 20** and e.g. `ach_steps` mostly `partly`, `find_check` mostly `no`, or a specific Halt line mostly `no`). Then change **only** the losing lines.

## Deploy

- Form: push `survey-cloudflare/**` to `main` (workflow `Deploy Survey to Cloudflare Workers`).
- GitHub Pages: push `survey-pages/**` to `main`; it checks the Worker page and submit health endpoint, redirects when both respond, and otherwise displays a VPN/VPS access notice.
- Ingest: `npx wrangler deploy --config survey-ingest/wrangler.jsonc`

Do **not** link this form from China notice (`china-pages/` / `otas0/buusdocst`) or product `PrivacyPanel`.
