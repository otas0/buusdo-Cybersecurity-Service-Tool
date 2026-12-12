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
| 2026-12-12 | github-actions/48924736177 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-12T03:22Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/48924736177 |
| 2026-12-11 | github-actions/48761508697 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-11T10:13Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/48761508697 |
| 2026-12-10 | github-actions/48637033588 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-10T20:11Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/48637033588 |
| 2026-12-10 | github-actions/48472968223 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-10T04:34Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/48472968223 |
| 2026-12-09 | github-actions/48314374434 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-09T13:37Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/48314374434 |
| 2026-12-09 | github-actions/48206794320 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-09T01:40Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/48206794320 |
| 2026-12-08 | github-actions/48100025519 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-08T15:58Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/48100025519 |
| 2026-12-08 | github-actions/47988783049 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-08T04:44Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47988783049 |
| 2026-12-07 | github-actions/47859835490 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-07T15:54Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47859835490 |
| 2026-12-07 | github-actions/47748908055 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-07T04:23Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47748908055 |
| 2026-12-06 | github-actions/47715383612 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-06T23:18Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47715383612 |
| 2026-12-06 | github-actions/47676910795 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-06T17:05Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47676910795 |
| 2026-12-06 | github-actions/47626579298 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-06T08:11Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47626579298 |
| 2026-12-06 | github-actions/47589055727 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-06T00:41Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47589055727 |
| 2026-12-05 | github-actions/47555588995 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-05T18:45Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47555588995 |
| 2026-12-05 | github-actions/47507716002 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-05T10:07Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47507716002 |
| 2026-12-05 | github-actions/47464531583 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-05T01:57Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47464531583 |
| 2026-12-04 | github-actions/47406834879 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-04T19:18Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47406834879 |
| 2026-12-04 | github-actions/47314222842 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-04T10:15Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47314222842 |
| 2026-12-03 | github-actions/47193702584 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-03T20:14Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/47193702584 |
| 2026-12-02 | github-actions/46949983336 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-02T19:17Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46949983336 |
| 2026-12-01 | github-actions/46772979431 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-01T23:47Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46772979431 |
| 2026-12-01 | github-actions/46580949509 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-12-01T05:10Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46580949509 |
| 2026-11-30 | github-actions/46442246941 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-30T14:44Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46442246941 |
| 2026-11-30 | github-actions/46349681946 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-30T03:52Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46349681946 |
| 2026-11-29 | github-actions/46319652527 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-29T22:46Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46319652527 |
| 2026-11-29 | github-actions/46283928560 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-29T16:25Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46283928560 |
| 2026-11-29 | github-actions/46237281764 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-29T07:17Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46237281764 |
| 2026-11-29 | github-actions/46205081944 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-29T00:10Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46205081944 |
| 2026-11-28 | github-actions/46178324827 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-28T18:54Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46178324827 |
| 2026-11-28 | github-actions/46138540642 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-28T11:09Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46138540642 |
| 2026-11-28 | github-actions/46100257040 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-28T02:53Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46100257040 |
| 2026-11-27 | github-actions/46063911144 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-27T20:29Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/46063911144 |
| 2026-11-27 | github-actions/45994105356 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-27T11:53Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/45994105356 |
| 2026-11-27 | github-actions/45931524706 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-27T02:59Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/45931524706 |
| 2026-11-26 | github-actions/45890774731 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-26T20:24Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/45890774731 |
| 2026-11-26 | github-actions/45810900650 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-26T11:28Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/45810900650 |
| 2026-11-26 | github-actions/45743202546 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-26T02:33Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/45743202546 |
| 2026-11-25 | github-actions/45689706480 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-25T19:54Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/45689706480 |
| 2026-11-25 | github-actions/45590766273 | **OK** | `https://buusdocst.mtsu.workers.dev` — health+check · softDownloadWarn=0 · notarized=missing · smoke:privacy-china=2026-11-25T10:00Z · https://github.com/otas0/buusdo-Cybersecurity-Service-Tool/actions/runs/45590766273 |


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