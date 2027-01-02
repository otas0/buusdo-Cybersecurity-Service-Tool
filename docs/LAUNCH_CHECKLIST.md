# Launch checklist (website-first · Cloudflare)

Use this for the first public website launch on **Cloudflare Workers**. Default: **account sync off**.

**Current live origin (workers.dev):** `https://buusdocst.mtsu.workers.dev`  
Recorded via `npm run production:origin` → README + `shared/production-site.json` + extension `DEFAULT_API_BASE`.

## A. Pre-flight (local)

- [x] Node ≥ 22.13; `npm ci`
- [x] `npm run check` (2026-11-01 — tests + typecheck + lint + threat:check + build)
- [ ] `npm run openapi:check` (run before OpenAPI-touching commits)
- [x] OpenAPI / health **1.5.3** — `localeCount` + `regionCount` + `localesByRegion` on `GET /api/health`; `health-smoke` asserts `localeCount ≥ 40`, full region keys, and `localesByRegion.europe ≥ 20` (2026-11-08). Schema: [`docs/openapi-check-timing.yaml`](./openapi-check-timing.yaml#L345)
- [ ] Manual: `/en`, `/pt-PT`, Settings, privacy, one check via `npm run dev`
- [ ] Promo mirror: `npm run build:promo-posters` then open `/promo/poster.html` (EN / pt-PT / 中文); Print A4 · 100% · Margins None fits one page; live + China QR scan OK
- [ ] After deploy: `https://buusdocst.mtsu.workers.dev/promo/poster.html` 200 + cache-bust wordmark loads
- [ ] **Hard refresh after wordmark / shield.css deploys:** Cmd/Ctrl+Shift+R on `/en` (and light theme once). Stale CSS can leave **both** wordmarks painted or a blue UA **Run** button — confirm cream-only mark on dark, Halt-orange `.primary-button`, and DevTools Network shows `/_next/static/css/*.css` **200** (not 404). Corrupt `localStorage.buusdocst-ui-theme` is cleared on boot (falls back to dark).
- [ ] After every prod deploy: `npm run assert:prod-css-asset` + `npm run assert:prod-brand-asset` (CSS 200 + Halt; wordmark PNG non-empty). Boolean `run_worker_first: true` 404s CSS; routing `/brand/*` through the Worker can return `content-length: 0` — wrap must use the vinext exclusion pattern (includes `!/brand/*`).

## B. Cloudflare hosting

- [x] `npx wrangler login` + account available
- [x] `npm run deploy:cloudflare` succeeds → `https://buusdocst.mtsu.workers.dev`
- [x] Health (remote): `ok`, **`curatedListPresent: true`**, `accountSyncEnabled: false` (2026-11-01)
- [x] **`check:prod`** against the origin — **OK** via GitHub ubuntu ([41285063357](https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/41285063357)) + CF-reachable browser. Local laptop still TCP-timeouts `*.workers.dev` ([LOCAL_CF_CONNECTIVITY.md](LOCAL_CF_CONNECTIVITY.md)). Log below.
- [x] `npm run production:origin -- https://buusdocst.mtsu.workers.dev` committed
- [x] OG / social: Facebook Sharing Debugger + Twitter Card Validator on `https://buusdocst.mtsu.workers.dev` — `og:image` → `https://buusdocst.mtsu.workers.dev/og.png` (2026-11-07)
- [ ] Custom domain attached on the Worker + TLS green ([CUSTOM_DOMAIN_REDEPLOY.md](CUSTOM_DOMAIN_REDEPLOY.md)) — **hold** until [POST_LAUNCH_48H.md](POST_LAUNCH_48H.md) hygiene (CF alerts + Metrics baselines); independent of Account sync
- [ ] One canonical host only ([CANONICAL_HOST.md](CANONICAL_HOST.md)) — when custom domain exists
- [ ] `NEXT_PUBLIC_SITE_URL=https://YOUR_DOMAIN` set for the **second** deploy build
- [ ] `npm run production:origin -- https://YOUR_DOMAIN --check-github-vars` after vars update
- [ ] Redeploy after setting the public URL
- [ ] `npm run health:prod` + `npm run check:prod` against the canonical domain exit 0

### check:prod log

| When (UTC) | Runner | Result | Notes |
|------------|--------|--------|-------|
| 2027-01-02 | github-actions/53301864176 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2027-01-02T13:09Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/53301864176 |
| 2027-01-02 | github-actions/53257176760 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2027-01-02T05:58Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/53257176760 |
| 2027-01-02 | github-actions/53220965058 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2027-01-02T00:10Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/53220965058 |
| 2027-01-01 | github-actions/53181975062 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2027-01-01T18:39Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/53181975062 |
| 2027-01-01 | github-actions/53127633828 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2027-01-01T10:47Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/53127633828 |
| 2027-01-01 | github-actions/53079189056 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2027-01-01T02:59Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/53079189056 |
| 2026-12-31 | github-actions/53048235087 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-31T22:26Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/53048235087 |
| 2026-12-31 | github-actions/53003453668 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-31T16:54Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/53003453668 |
| 2026-12-31 | github-actions/52934534214 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-31T08:51Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52934534214 |
| 2026-12-31 | github-actions/52882333812 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-31T01:55Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52882333812 |
| 2026-12-30 | github-actions/52845448082 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-30T21:40Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52845448082 |
| 2026-12-30 | github-actions/52783101213 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-30T15:40Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52783101213 |
| 2026-12-30 | github-actions/52706557850 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-30T07:52Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52706557850 |
| 2026-12-30 | github-actions/52650837520 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-30T01:01Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52650837520 |
| 2026-12-29 | github-actions/52601041860 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-29T19:53Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52601041860 |
| 2026-12-29 | github-actions/52516557242 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-29T12:04Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52516557242 |
| 2026-12-29 | github-actions/52445122863 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-29T03:59Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52445122863 |
| 2026-12-28 | github-actions/52390765544 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-28T21:37Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52390765544 |
| 2026-12-28 | github-actions/52283405405 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-28T11:15Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52283405405 |
| 2026-12-28 | github-actions/52213673242 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-28T03:01Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52213673242 |
| 2026-12-27 | github-actions/52186705453 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-27T23:15Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52186705453 |
| 2026-12-27 | github-actions/52161292492 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-27T19:41Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52161292492 |
| 2026-12-27 | github-actions/52127553952 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-27T15:07Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52127553952 |
| 2026-12-27 | github-actions/52078236326 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-27T07:58Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52078236326 |
| 2026-12-27 | github-actions/52040772624 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-27T01:53Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52040772624 |
| 2026-12-26 | github-actions/52018748999 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-26T22:33Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/52018748999 |
| 2026-12-26 | github-actions/51992423812 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-26T18:49Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51992423812 |
| 2026-12-26 | github-actions/51959121468 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-26T14:10Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51959121468 |
| 2026-12-26 | github-actions/51913926120 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-26T07:13Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51913926120 |
| 2026-12-26 | github-actions/51875122567 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-26T01:06Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51875122567 |
| 2026-12-25 | github-actions/51847243306 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-25T21:00Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51847243306 |
| 2026-12-25 | github-actions/51810158482 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-25T15:53Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51810158482 |
| 2026-12-25 | github-actions/51754480775 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-25T08:21Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51754480775 |
| 2026-12-25 | github-actions/51704368851 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-25T01:48Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51704368851 |
| 2026-12-24 | github-actions/51670597185 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-24T21:32Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51670597185 |
| 2026-12-24 | github-actions/51626921955 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-24T16:41Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51626921955 |
| 2026-12-24 | github-actions/51554384224 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-24T09:21Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51554384224 |
| 2026-12-24 | github-actions/51492752247 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-24T02:35Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51492752247 |
| 2026-12-23 | github-actions/51450262954 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-23T22:11Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51450262954 |
| 2026-12-23 | github-actions/51397048454 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-23T17:40Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51397048454 |


## C. Monitoring

- [x] Repo variable `PRODUCTION_HEALTH_URL=https://buusdocst.mtsu.workers.dev` (otas0/buusdo-Cybersecurity-Service-Tool)
- [x] Actions → **Production health** run is green — [41285063357](https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/41285063357) (`check:prod` on ubuntu). Full checklist bot write awaits next push of local `health-monitor.yml`.
- [x] Watch repo (otas0 subscribed 2026-11-01); enable Actions failure email in GitHub notification settings if not already; Slack webhook **skipped** (do not set)
- [ ] Cloudflare Workers error + CPU alert emails — enable then **send a test** ([CLOUDFLARE_ALERTS.md](CLOUDFLARE_ALERTS.md)) — needs signed-in CF dashboard (GitHub OAuth login started; complete in browser)
- [ ] Capture Workers error/CPU baseline screenshots ([WORKERS_ERROR_BASELINE.md](WORKERS_ERROR_BASELINE.md) → `ops/workers-baselines/`) — needs CF Metrics (worker **buusdocst**)
- [x] Actions → **Deploy Cloudflare** secrets: `CLOUDFLARE_ACCOUNT_ID` **set**; `CLOUDFLARE_API_TOKEN` **set** (2026-11-07) ([DEPLOY_SECRETS.md](DEPLOY_SECRETS.md)); `NEXT_PUBLIC_SITE_URL` set to `https://buusdocst.mtsu.workers.dev` — token scopes confirmed green ([42369768115](https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/42369768115))


## D. Product defaults (first launch)

- [x] **Account sync cancelled** — `ACCOUNT_SYNC_PRODUCT_CANCELLED` + UI removed; prod/staging `ACCOUNT_SYNC_ENABLED=0` ([ACCOUNT_SYNC_GATE.md](ACCOUNT_SYNC_GATE.md))
- [x] No Turso / Resend / Postmark Account-sync secrets — do not add them
- [x] Staging STRICT Account smokes retired (workflow notice only)
- [x] **Local CF timeout:** when the laptop cannot reach `*.workers.dev`, use GitHub Actions **Production health** only ([LOCAL_CF_CONNECTIVITY.md](LOCAL_CF_CONNECTIVITY.md)) — do not treat laptop curl timeout as an outage
- [x] Holds: custom domain **independent of Account sync** ([CUSTOM_DOMAIN_REDEPLOY.md](CUSTOM_DOMAIN_REDEPLOY.md) + [POST_LAUNCH_48H.md](POST_LAUNCH_48H.md)); desktop ship = **unsigned** GitHub Release ([DESKTOP_SETUP_GUIDE.md](DESKTOP_SETUP_GUIDE.md)) — notarize/promote out of scope; Slack skipped; laptop CF → Actions only. Product: **buusdo Cybersecurity Service Tool** (Buusdo **line**, separate product).
- [x] Offline list path documented: [OFFLINE_LIST_SYNC.md](OFFLINE_LIST_SYNC.md)
- [x] **Desktop CI (unblocked):** [41440440022](https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/41440440022) (`6b5ac83`) — `desktop-linux`, `desktop-macos`, `desktop-windows` all green.
- [x] Privacy pages live: `/en/privacy`, `/pt-PT/privacy` — redeploy after copy edits, then `npm run test:playwright:privacy` on a CF-reachable machine
- [x] Workers privacy China FRAME committed: [`docs/store-screenshots/FRAME-privacy-china-notice.png`](store-screenshots/FRAME-privacy-china-notice.png) + EN twin [`FRAME-privacy-china-notice-en.png`](store-screenshots/FRAME-privacy-china-notice-en.png) (`npm run capture:privacy-china-frame`). Live section smoke: `npm run smoke:privacy-china` / Actions **Production health smoke** (`#privacy-china-notice` on `/zh-Hans/privacy` · `/en/privacy`).
- [ ] China Pages `/install.html` · `/privacy.html` stubs: **keep** until path-level traffic logs exist (custom-domain Logpush or Pages analytics), then re-evaluate delete after ≥30 days near-zero hits ([CHINA_GITHUB_PAGES.md](CHINA_GITHUB_PAGES.md))
- [x] Extension / desktop defaults follow `production:origin` (`DEFAULT_API_BASE=https://buusdocst.mtsu.workers.dev`)
- [ ] Extension: load unpacked → confirm Website API base is production → one **Run** — no Chrome/Chromium on this Mac; `DEFAULT_API_BASE` + manifest host `https://buusdocst.mtsu.workers.dev/*` verified; website Run already proved same API
- [x] Desktop: unset `WEBSITE_CHECK_URL` → reads `shared/production-site.json`; startup logs `Website origin ← …`
- [x] Public links only: canonical + `/en/privacy` ([PUBLIC_PROMOTION.md](PUBLIC_PROMOTION.md)) — `https://buusdocst.mtsu.workers.dev` + `https://buusdocst.mtsu.workers.dev/en/privacy`
- [x] `npm run hooks:install` → `core.hooksPath=.githooks`


## E. Go / no-go

| Signal | Go |
|--------|-----|
| Health | `ok`, `curatedListPresent: true`, own threat intel |
| Check API | `POST /api/check` returns timing-valid analysis (**log in table above**) |
| Locales | `/en`, `/pt-PT`, privacy pages load |
| Secrets | Only in Wrangler secrets / CI — not in git |
| Canonical | Single public origin |
| Sync | Cancelled — on-device lists + offline export only |

**Website MVP verdict (2026-11-01): GO** for public check on workers.dev. Remaining CF alert/Metrics/`CLOUDFLARE_API_TOKEN` items are ops hygiene, not product blockers.

**Extension distribute (users):** Safari → **Mac App Store**; Chrome → **Chrome Web Store**. Pack: `npm run pack:chrome-store` / `npm run safari:archive`. Fill URLs in [`shared/extension-stores.json`](../shared/extension-stores.json) after approval — [EXTENSION_STORE_DISTRIBUTE.md](EXTENSION_STORE_DISTRIBUTE.md).

## F. After go-live (first 48h)

**Freeze window started:** 2026-11-01T07:30Z (first green Production health on buusdocst). Ends ~**2026-11-03T07:30Z**.

- [x] Follow [POST_LAUNCH_48H.md](POST_LAUNCH_48H.md) — health + check only; no large new features (freeze **on**)
- [ ] Watch health-monitor + Workers metrics (errors, CPU) — health green; Metrics screenshots still pending CF login
- [ ] Spot-check rate limits under light load
- [x] Account sync cancelled — do not re-enable without a new product decision

## G. Optional / later

- [ ] **Hold:** After ops hygiene (CF Metrics baselines + alert email test + Notifications cleanup): `git checkout -b chore/vinext-1-4-eval` ([VINEXT_UPGRADE_1_4.md](VINEXT_UPGRADE_1_4.md)) — do not start vinext 1.4 eval while Metrics/Notifications screenshots are still pending
- [ ] **Hold:** Custom domain cutover — [CUSTOM_DOMAIN_REDEPLOY.md](CUSTOM_DOMAIN_REDEPLOY.md) + `npm run production:origin -- https://YOUR_DOMAIN --check-github-vars` before second deploy; refresh [PUBLIC_PROMOTION.md](PUBLIC_PROMOTION.md) after
- [x] Playwright prod privacy (browser/CDP 2026-11-01): `/en/privacy` + `/pt-PT/privacy` headings + `data-testid=privacy-policy` OK on buusdocst — full `npm run test:playwright:privacy` when Chromium install works
- [x] Prod Account-sync routes Gone (2026-11-07 browser/CDP): `GET/POST` magic+session+refresh+device+logout, `GET/DELETE` account, `GET/PUT` sync/lists → **410** `account-sync-cancelled` (`npm run assert:prod-auth-gone` from a CF-reachable host)