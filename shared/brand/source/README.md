# Brand source plates

| File | Role |
|------|------|
| `designer/buusdo-cst-full-lockup.png` | **Canonical designer CST lockup** (wordmark + tagline on white). Soft-matte cutout for light/dark when present. |
| `designer/buusdoCST-user-source.png` | Same upload alias |
| `buusdo-wordmark-light-plate.png` | Cropped light-plate master (from full lockup, 405×138) |
| `buusdo-logo-light-plate.png` | Same CST crop (logo = full lockup) |
| `buusdo-wordmark-paths.svg` | Optional path vectors — CST lockup wins when `designer/buusdo-cst-full-lockup.png` exists |
| `live/favicon.svg` | Canonical mark: black rear + Halt `#ff4d00` front on `#0e0e0e` (website + extension toolbar) |

## u-card color (required)

See [docs/BRAND_U_CARD.md](../../docs/BRAND_U_CARD.md).

| Surface | u parallelograms | Notes |
|---------|------------------|-------|
| Light plate / on-light PNG | **`#545454`** charcoal | Never Halt orange `#ff4d00` |
| Dark-field PNG | **`#8d897f`** instrument muted | Do not cream-invert the fold |

## Favicon / extension toolbar

Same SVG as `public/favicon.svg` → `extension/icons/icon{16,48,128}.png` and `buusdo-mark*.svg`. Always black + `#ff4d00` on dark plate — never cream/muted faces.

Rebuild: `npm run sync:brand-web` (auto soft-matte when CST lockup exists) then `npm run assert:brand-web-alpha`.  
Pass `--keep-live` only to force previous Full-path-export goldens. Bump `?v=` via `shared/brand/favicon-cachebust.txt`.
