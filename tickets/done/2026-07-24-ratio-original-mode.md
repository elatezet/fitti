# Ratio mode "Original" — keep each image's aspect ratio

**Status:** done · 2026-07-24

Add a ratio mode that leaves every image's aspect ratio untouched: resize and
compress only, no forced batch ratio, no padding. Customer question: "kann ich
die aspect ratio unangetastet lassen?"

## Acceptance criteria

- [x] New `'original'` value in `RatioMode`
- [x] `resolveAspect` returns `null` for `'original'`; the worker resolves the
  aspect per image from its own dimensions (`targetAspect ?? srcW/srcH`)
- [x] Dropdown option + DE/EN hint strings
- [x] No padding when the target aspect equals the source aspect (covered by
  `fit.test.ts`)
- [x] `npm run lint`, `npm test`, `npm run build` green
- [x] Verified end-to-end in the browser: 4000×3000 source → 2048×1536 output,
  no padding

## Notes

- `computeFit` already fills the canvas without padding when `targetAspect ===
  srcW/srcH`, so no engine math changed — only the `null` short-circuit and the
  per-image aspect in `pipeline.ts`.
- `targetAspect` on the worker protocol is now `number | null`.
