# Phase 1 — Web MVP

**Status:** done · 2026-05-20

Bootstrap the Fitti web app and ship the full client-side optimization pipeline.
Solves the Coffee Elements case directly (consistent product-image ratios).

## Acceptance criteria

- [x] M1 — Scaffold: Vite + React + TS + Tailwind v4, ESLint, Prettier, Vitest
- [x] M2 — Intake: drag-drop + file picker, thumbnail grid, per-image remove,
  format/size validation
- [x] M3 — Engine core: Web Worker decodes EXIF-correctly, contain-fit padding
  onto a fixed ratio, background fill — visible result
- [x] M4 — Controls: ratio presets (1:1 / 4:5 / 4:3 / 3:2) + custom + auto-fit;
  background white / custom / edge-auto; longest-edge resize; quality slider;
  format select
- [x] M5 — Batch + progress: whole batch in the worker, live progress, cancel,
  before/after preview
- [x] M6 — Export: streaming `fflate` ZIP with templated filenames
- [x] M7 — Polish: empty/error states, responsive layout, Vercel config
- [x] Unit tests green: `fit` (no-crop invariant), `ratio` (auto-fit), `slug`
- [x] `npm run lint`, `npm test`, `npm run build` all pass

## Notes

- Engine kept DOM-free and worker-only so Phase 2 (Tauri) reuses it unchanged.
- One reused `OffscreenCanvas` + immediate `ImageBitmap.close()` keeps memory flat.
- Deferred to later phases: AVIF output, per-image overrides, Spec-Kit `.specify/`
  workspace, Lighthouse CI, Storybook.
