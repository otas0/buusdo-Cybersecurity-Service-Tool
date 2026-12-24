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
| 2026-12-24 | github-actions/51492752247 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-24T02:35Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51492752247 |
| 2026-12-23 | github-actions/51450262954 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-23T22:11Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51450262954 |
| 2026-12-23 | github-actions/51397048454 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-23T17:40Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51397048454 |
| 2026-12-23 | github-actions/51314322906 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-23T10:54Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51314322906 |
| 2026-12-23 | github-actions/51239569428 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-23T03:39Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51239569428 |
| 2026-12-22 | github-actions/51198557031 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-22T23:32Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51198557031 |
| 2026-12-22 | github-actions/51136929713 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-22T18:31Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51136929713 |
| 2026-12-22 | github-actions/51050704327 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-22T11:53Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/51050704327 |
| 2026-12-22 | github-actions/50970512335 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-22T04:16Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50970512335 |
| 2026-12-21 | github-actions/50927844996 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-21T23:43Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50927844996 |
| 2026-12-21 | github-actions/50857447571 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-21T17:24Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50857447571 |
| 2026-12-21 | github-actions/50755253492 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-21T07:54Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50755253492 |
| 2026-12-21 | github-actions/50709297410 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-21T01:43Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50709297410 |
| 2026-12-20 | github-actions/50690749324 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-20T22:48Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50690749324 |
| 2026-12-20 | github-actions/50670490099 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-20T19:36Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50670490099 |
| 2026-12-20 | github-actions/50645612937 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-20T15:44Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50645612937 |
| 2026-12-20 | github-actions/50612314041 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-20T10:17Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50612314041 |
| 2026-12-20 | github-actions/50579751069 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-20T04:15Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50579751069 |
| 2026-12-19 | github-actions/50556736653 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-19T23:59Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50556736653 |
| 2026-12-19 | github-actions/50542475066 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-19T21:33Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50542475066 |
| 2026-12-19 | github-actions/50523485746 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-19T18:26Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50523485746 |
| 2026-12-19 | github-actions/50497497036 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-19T14:13Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50497497036 |
| 2026-12-19 | github-actions/50464088819 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-19T08:14Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50464088819 |
| 2026-12-19 | github-actions/50431416703 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-19T02:24Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50431416703 |
| 2026-12-18 | github-actions/50409579820 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-18T23:21Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50409579820 |
| 2026-12-18 | github-actions/50376876728 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=1 · notarized=missing · smoke:privacy-china=2026-12-18T19:58Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50376876728 |
| 2026-12-18 | github-actions/50327075817 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-18T15:30Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50327075817 |
| 2026-12-18 | github-actions/50259612314 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-18T08:45Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50259612314 |
| 2026-12-18 | github-actions/50210185530 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-18T02:32Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50210185530 |
| 2026-12-17 | github-actions/50181946011 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-17T23:20Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50181946011 |
| 2026-12-17 | github-actions/50144162287 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-17T19:57Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50144162287 |
| 2026-12-17 | github-actions/50089101878 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-17T15:30Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50089101878 |
| 2026-12-17 | github-actions/50014367206 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-17T08:52Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/50014367206 |
| 2026-12-17 | github-actions/49960846368 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-17T02:37Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/49960846368 |
| 2026-12-16 | github-actions/49919898536 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-16T22:22Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/49919898536 |
| 2026-12-16 | github-actions/49823286326 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-16T14:44Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/49823286326 |
| 2026-12-16 | github-actions/49710261237 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-16T03:28Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/49710261237 |
| 2026-12-15 | github-actions/49492713244 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-15T07:57Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/49492713244 |
| 2026-12-14 | github-actions/49267609138 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-14T10:41Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/49267609138 |
| 2026-12-13 | github-actions/49177011086 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-13T23:10Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/49177011086 |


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