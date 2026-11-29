# Brand source plates

| File | Role |
|------|------|
| `designer/buusdo-cst-full-lockup.png` | **Canonical designer CST lockup** (wordmark + tagline on white). Soft-matte cutout for light/dark when present. |
| `designer/buusdo-cst-wordmark-reference.png` | Legacy still (prefer full lockup above) |
| `designer/buusdo-cst-wordmark-reference.webp` | Legacy upload alias |
| `buusdo-wordmark-light-plate.png` | Cropped light-plate master (from full lockup, 405×138) |
| `buusdo-logo-light-plate.png` | Same CST crop (logo = full lockup) |
| `buusdo-wordmark-paths.svg` | Optional path vectors — CST lockup wins when `designer/buusdo-cst-full-lockup.png` exists |

## u-card color (required)

See [docs/BRAND_U_CARD.md](../../docs/BRAND_U_CARD.md) (shared with Graphics product line).

| Surface | u parallelograms | Notes |
|---------|------------------|-------|
| Light plate / on-light PNG | **`#545454`** charcoal | Designer reference — **never Halt orange `#ff4d00`** |
| Dark-field PNG | **`#8d897f`** instrument muted | Sync maps charcoal → muted; do not cream-invert |

Rebuild: `npm run sync:brand-web` (auto `--from-plate` when the CST lockup exists) then `npm run assert:brand-web-alpha`.
Pass `--keep-live` only to force the previous live goldens.
